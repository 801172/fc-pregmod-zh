# Free Cities translation pipeline: DeepSeek (normal) / local Qwen3 via Ollama (sensitive)
# Resumable: results are appended to done.jsonl, keyed by segment id.
import os, sys, json, time, re, urllib.request, urllib.error, io, argparse, threading, itertools

OUT = r'C:\FC_translate'
DONE = os.path.join(OUT, 'done.jsonl')
STOP = os.path.join(OUT, 'STOP')

SYS = ('你是《Free Cities》游戏文本的本地化译者。把 JSON 数组里的每一项英文翻译成简体中文。\n'
       '要求：\n'
       '1. 只输出一个 JSON 字符串数组，长度与输入完全一致，不要任何解释或 markdown 代码块。\n'
       '2. 占位符形如 @0@ @1@ 的必须原样保留，不要翻译、不要删除、不要改数字。\n'
       '3. 叙事文本用自然的中文书面语；按钮、标签用简短的名词或动词短语。\n'
       '4. 不要省略内容，不要添加原文没有的内容。')


def to_ascii_tokens(text):
    """the model keeps ASCII @n@ tokens far more reliably than unicode ⟦n⟧ ones"""
    return re.sub(r'\u27e6(\d+)\u27e7', r'@\1@', text)


def norm_tokens(zh):
    """map any placeholder spelling the model produced back to our canonical ⟦n⟧"""
    if not zh:
        return zh
    z = re.sub(r'@\s*(\d+)\s*@', r'⟦\1⟧', zh)
    z = re.sub(r'\{\s*(\d+)\s*\}', r'⟦\1⟧', z)
    z = re.sub(r'<\s*(\d+)\s*>', r'⟦\1⟧', z)
    z = re.sub(r'[［【]\s*(\d+)\s*[］】]', r'⟦\1⟧', z)
    return z


def log(*a):
    print(time.strftime('%H:%M:%S'), *a, flush=True)


def load_done():
    """only entries with a real translation count as done; failed rows stay retryable"""
    done = {}
    if os.path.exists(DONE):
        for line in io.open(DONE, encoding='utf-8', errors='ignore'):
            line = line.strip()
            if not line:
                continue
            try:
                d = json.loads(line)
            except Exception:
                continue
            if d.get('zh'):
                done[d['id']] = d
    return done


def append(d, obj):
    line = json.dumps(obj, ensure_ascii=False) + '\n'
    d.write(line)
    d.flush()
    os.fsync(d.fileno())


def parse_array(text, n):
    text = text.strip()
    text = re.sub(r'^```(?:json)?\s*', '', text)
    text = re.sub(r'\s*```$', '', text)
    try:
        v = json.loads(text)
        if isinstance(v, list) and len(v) == n and all(isinstance(x, str) for x in v):
            return v
    except Exception:
        pass
    m = re.search(r'\[[\s\S]*\]', text)
    if m:
        try:
            v = json.loads(m.group(0))
            if isinstance(v, list) and len(v) == n and all(isinstance(x, str) for x in v):
                return v
        except Exception:
            pass
    return None


def call_ollama(model, prompt, timeout=1800):
    # NOTE: must use /api/chat with think:false -- /api/generate ignores think on ollama 0.40 and
    # qwen3 then spends tens of thousands of tokens in the reasoning channel.
    body = json.dumps({
        'model': model,
        'messages': [{'role': 'system', 'content': SYS},
                     {'role': 'user', 'content': prompt}],
        'think': False,
        'stream': False,
        'keep_alive': '30m',
        'options': {'num_ctx': 8192, 'temperature': 0.15, 'top_p': 0.9, 'num_predict': 4096},
    }).encode('utf-8')
    req = urllib.request.Request('http://127.0.0.1:11434/api/chat', data=body,
                                 headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        j = json.loads(resp.read().decode('utf-8'))
    return j.get('message', {}).get('content', ''), j


def call_deepseek(api_key, base, model, prompt, timeout=600):
    body = json.dumps({
        'model': model,
        'messages': [{'role': 'system', 'content': SYS},
                     {'role': 'user', 'content': prompt}],
        'temperature': 0.15,
        'stream': False,
    }).encode('utf-8')
    req = urllib.request.Request(base.rstrip('/') + '/chat/completions', data=body,
                                 headers={'Content-Type': 'application/json',
                                          'Authorization': 'Bearer ' + api_key})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        j = json.loads(resp.read().decode('utf-8'))
    return j['choices'][0]['message']['content'], j


def looks_refused(t):
    return bool(re.search(r'抱歉|无法|不能|拒绝|I[\'’ ]?m sorry|I can[\'’ ]?t|refuse', t)) and len(t) < 200


def valid_item(src_text, zh):
    """accept only real Chinese output that keeps every placeholder token"""
    if not zh or not re.search(r'[\u4e00-\u9fff]', zh):
        return False
    need = set(re.findall(r'\u27e6\d+\u27e7', src_text))
    have = set(re.findall(r'\u27e6\d+\u27e7', zh))
    return need <= have


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--queue', choices=['local', 'cloud'], required=True)
    ap.add_argument('--batch', type=int, default=24)
    ap.add_argument('--chars', type=int, default=4500, help='max source characters per request')
    ap.add_argument('--limit', type=int, default=0, help='max segments this run (0 = all)')
    ap.add_argument('--model', default=None, help='defaults: cloud=deepseek-flash, local=qwen3:14b')
    ap.add_argument('--workers', type=int, default=1, help='parallel requests (cloud only useful)')
    ap.add_argument('--api-key-file', default=os.path.join(OUT, 'key.txt'))
    ap.add_argument('--queue-file', default=None, help='override queue path, e.g. queue_rest.jsonl')
    ap.add_argument('--skip-file', default=None, help='ids listed here are never translated')
    ap.add_argument('--base', default='https://api.deepseek.com')
    args = ap.parse_args()
    if not args.model:
        args.model = 'deepseek-flash' if args.queue == 'cloud' else 'qwen3:14b'

    queue_file = args.queue_file or os.path.join(OUT, 'queue_local.jsonl' if args.queue == 'local' else 'queue_cloud.jsonl')
    queue = [json.loads(l) for l in io.open(queue_file, encoding='utf-8') if l.strip()]
    done = load_done()
    skipped_ids = set()
    if args.skip_file and os.path.exists(args.skip_file):
        for l in io.open(args.skip_file, encoding='utf-8'):
            if l.strip():
                skipped_ids.add(json.loads(l)['id'])
    todo = [s for s in queue if s['id'] not in done and s['id'] not in skipped_ids]
    log('queue', args.queue, 'total', len(queue), 'done', len(queue) - len(todo), 'todo', len(todo))
    if args.limit:
        todo = todo[:args.limit]
    if not todo:
        log('nothing to do')
        return

    api_key = None
    if args.queue == 'cloud':
        api_key = os.environ.get('DEEPSEEK_API_KEY')
        if not api_key and os.path.exists(args.api_key_file):
            api_key = io.open(args.api_key_file, encoding='utf-8').read().strip()
        if not api_key:
            log('NO_API_KEY: put your DeepSeek key in %s or set DEEPSEEK_API_KEY' % args.api_key_file)
            return

    # pre-split the todo list into char-bounded batches
    batches = []
    i = 0
    while i < len(todo):
        b = []
        chars = 0
        while i < len(todo) and len(b) < args.batch:
            s = todo[i]
            if b and chars + len(s['text']) > args.chars:
                break
            b.append(s)
            chars += len(s['text'])
            i += 1
        batches.append(b)

    d = io.open(DONE, 'a', encoding='utf-8')
    lock = threading.Lock()
    ok_total = [0]
    done_items = [0]
    t0 = time.time()
    total_items = len(todo)
    counter = itertools.count()

    def run_batch(batch):
        texts = [to_ascii_tokens(s['text']) for s in batch]
        prompt = json.dumps(texts, ensure_ascii=False)
        if args.queue == 'local':
            raw, _meta = call_ollama(args.model, prompt)
        else:
            raw, _meta = call_deepseek(api_key, args.base, args.model, prompt)
            if looks_refused(raw):
                return [None] * len(batch)
        got = parse_array(raw, len(texts))
        if got is None:
            return [None] * len(batch)
        return [norm_tokens(g) for g in got]

    def worker():
        while True:
            if os.path.exists(STOP):
                return
            try:
                bi = next(counter)
            except StopIteration:
                return
            if bi >= len(batches):
                return
            batch = batches[bi]
            try:
                got = run_batch(batch)
            except Exception as e:
                got = [None] * len(batch)
                log('batch exception:', e)
            final = []
            for s, zh in zip(batch, got):
                if valid_item(s['text'], zh):
                    final.append((s, zh))
                    continue
                r = None
                try:
                    r = run_batch([s])[0]
                except Exception:
                    r = None
                final.append((s, r if valid_item(s['text'], r) else None))
            okn = sum(1 for _s, zh in final if zh)
            with lock:
                for s, zh in final:
                    if zh:
                        append(d, {'id': s['id'], 'zh': zh, 'engine': args.queue, 'ts': time.time()})
                    else:
                        append(d, {'id': s['id'], 'zh': None, 'engine': args.queue, 'ts': time.time(),
                                   'err': 'parse/refusal/invalid'})
                ok_total[0] += okn
                done_items[0] += len(batch)
                el = time.time() - t0
                log('batch', done_items[0], '/', total_items, 'ok', okn, 'total_ok', ok_total[0], 'elapsed %.0fs' % el,
                    ('eta %.0fmin' % ((el / max(1, ok_total[0])) * (total_items - done_items[0]) / 60.0)) if ok_total[0] else '')

    threads = [threading.Thread(target=worker, daemon=True) for _ in range(max(1, args.workers))]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    d.close()
    log('DONE run: ok', ok_total[0], 'of', total_items)


if __name__ == '__main__':
    main()
