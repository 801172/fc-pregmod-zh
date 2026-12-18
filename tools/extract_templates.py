# -*- coding: utf-8 -*-
"""Build a translation queue from translation/untranslated.jsonl.

For every listed literal we re-locate the exact source string by its sha1 id,
tokenise ${...} spans, and emit one queue row per unique literal.

Output: C:\\FC_translate\\queue_bulk.jsonl
"""
import io, os, re, sys, json, hashlib
sys.stdout.reconfigure(encoding='utf-8')

ROOT = r'C:\FC_translate\pregmod_zh_full'
LIST = r'C:\FC_translate\fc-pregmod-zh\translation\untranslated.jsonl'
OUT = sys.argv[1] if len(sys.argv) > 1 else r'C:\FC_translate\queue_bulk.jsonl'
LIT = re.compile(r'`(?:\\.|[^`\\])*`|\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*"', re.S)
HAN = re.compile(r'[\u4e00-\u9fff]')


def tokenize(raw):
    """Replace ${...} code spans and HTML tags with ⟦k⟧ placeholders."""
    out, toks = [], []
    i, n = 0, len(raw)
    while i < n:
        if raw.startswith('${', i):
            depth, j = 1, i + 2
            while j < n and depth:
                c = raw[j]
                if c == '{':
                    depth += 1
                elif c == '}':
                    depth -= 1
                elif c in '`\'"':
                    q = c
                    j += 1
                    while j < n and raw[j] != q:
                        j += 2 if raw[j] == '\\' else 1
                j += 1
            toks.append(raw[i:j])
            out.append('\u27e6%d\u27e7' % (len(toks) - 1))
            i = j
            continue
        if raw[i] == '<':
            m = re.match(r'<[^<>]{1,200}>', raw[i:])
            if m and not re.search(r'\${', m.group(0)):
                toks.append(m.group(0))
                out.append('\u27e6%d\u27e7' % (len(toks) - 1))
                i += m.end()
                continue
        out.append(raw[i])
        i += 1
    return ''.join(out), toks


def main():
    rows = [json.loads(l) for l in io.open(LIST, encoding='utf-8')]
    want = [r for r in rows if r['kind'] in ('散文', '模板碎片')]
    byfile = {}
    for r in want:
        byfile.setdefault(r['file'], set()).add(r['id'])
    done = {}
    for l in io.open(r'C:\FC_translate\done.jsonl', encoding='utf-8'):
        if l.strip():
            r = json.loads(l)
            if r.get('zh'):
                done[r['id']] = r['zh']

    out = {}
    missing = 0
    for rel, ids in sorted(byfile.items()):
        p = os.path.join(ROOT, rel.replace('/', '\\'))
        if not os.path.exists(p):
            missing += len(ids)
            continue
        t = io.open(p, encoding='utf-8', errors='ignore').read()
        for m in LIT.finditer(t):
            raw = m.group(0)[1:-1]
            sid = hashlib.sha1(raw.encode('utf-8')).hexdigest()[:16]
            if sid not in ids or sid in out or sid in done:
                continue
            if HAN.search(raw):
                continue
            text, toks = tokenize(raw)
            out[sid] = {'id': sid, 'text': text, 'tokens': toks,
                        'file': rel, 'line': t.count('\n', 0, m.start()) + 1,
                        'raw_len': len(raw)}
    print('queue rows: %d | chars %d | missing files %d'
          % (len(out), sum(r['raw_len'] for r in out.values()), missing))
    with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        for r in out.values():
            f.write(json.dumps(r, ensure_ascii=False) + '\n')
    print('->', OUT)


if __name__ == '__main__':
    main()
