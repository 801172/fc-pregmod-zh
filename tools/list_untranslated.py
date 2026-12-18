# -*- coding: utf-8 -*-
"""List every literal that is still English in the Chinese tree, with file:line,
so it can be translated later. Produces two files:

  translation/UNTRANSLATED.md     human index, grouped by file
  translation/untranslated.jsonl  machine list (one JSON per literal)

Usage: python tools/list_untranslated.py [--tree C:\\FC_translate\\pregmod_zh_full]
"""
import io, os, re, sys, json, hashlib, argparse, bisect
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import keypos

HAN = re.compile(r'[\u4e00-\u9fff]')
LIT = re.compile(r'`(?:\\.|[^`\\])*`|\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*"', re.S)
WORDS = re.compile(r'[A-Za-z]{2,}')
TOK = re.compile(r'\u27e6\d+\u27e7')
CODE = re.compile(r'\$\{|&&|\|\||=>|\bfunction\b|\bcharAt\b|===|!==|\.length\b|\breturn\b|\bnull\b|\bundefined\b')
COMMENT = re.compile(r'^\s*(?:\*|//|/\*)')


def strip_code_spans(raw):
    """remove ${...} expressions (with nesting) and ⟦n⟧ placeholders, keep the plain text"""
    out = []
    i, n, depth = 0, len(raw), 0
    while i < n:
        if raw.startswith('${', i):
            depth = 1
            i += 2
            while i < n and depth:
                if raw[i] == '{':
                    depth += 1
                elif raw[i] == '}':
                    depth -= 1
                elif raw[i] in '`\'"':
                    q = raw[i]
                    i += 1
                    while i < n and raw[i] != q:
                        i += 2 if raw[i] == '\\' else 1
                i += 1
            out.append(' ')
            continue
        out.append(raw[i])
        i += 1
    return TOK.sub(' ', ''.join(out))


def kind_of(raw, line_prefix):
    if COMMENT.match(line_prefix or ''):
        return '注释'
    plain = strip_code_spans(raw)
    w = WORDS.findall(plain)
    letters = sum(len(x) for x in w)
    if letters < 30 or len(w) < 5:
        return '代码'
    if '${' in raw or CODE.search(plain):
        return '模板碎片'
    return '散文'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--tree', default=r'C:\FC_translate\pregmod_zh_full')
    ap.add_argument('--out', default=r'C:\FC_translate\fc-pregmod-zh\translation')
    a = ap.parse_args()

    segs = {}
    for fn in ('segments.jsonl',):
        p = os.path.join(r'C:\FC_translate', fn)
        if os.path.exists(p):
            for l in io.open(p, encoding='utf-8'):
                if l.strip():
                    s = json.loads(l)
                    segs[s['id']] = s
    done = set()
    p = os.path.join(r'C:\FC_translate', 'done.jsonl')
    for l in io.open(p, encoding='utf-8'):
        if l.strip():
            r = json.loads(l)
            if r.get('zh'):
                done.add(r['id'])

    rows = []
    files = {}
    for dp, dn, fn in os.walk(os.path.join(a.tree, 'src')):
        for f in fn:
            if not f.endswith('.js'):
                continue
            fp = os.path.join(dp, f)
            rel = os.path.relpath(fp, a.tree)
            if rel.startswith(os.path.join('src', 'art')) and 'genAI' in rel:
                pass
            t = io.open(fp, encoding='utf-8', errors='ignore').read()
            if '001-lib' in rel or rel.endswith('.min.js'):
                continue
            lines = t.split('\n')
            offs = [0]
            for ln in lines:
                offs.append(offs[-1] + len(ln) + 1)
            kspans = keypos.key_spans(t)
            cnt = 0
            for m in LIT.finditer(t):
                raw = m.group(0)[1:-1]
                if not raw or HAN.search(raw):
                    continue
                if keypos.hits(kspans, m.start()):
                    continue
                w = WORDS.findall(TOK.sub(' ', raw))
                letters = sum(len(x) for x in w)
                if len(w) < 5 or letters < 30:
                    continue
                # skip base64 / data-URI blobs, asset names and other non-prose payloads
                if 'base64' in raw[:40] or (len(raw) > 200 and raw.count(' ') / len(raw) < 0.08):
                    continue
                if raw.count(' ') < 3 or re.search(r'\.(?:svg|png|jpg|jpeg|gif|webp|css|json)\b', raw):
                    continue
                if re.match(r'(?:Art_Vector|Art_|data:|http)', raw):
                    continue
                lidx = bisect.bisect_right(offs, m.start()) - 1
                prefix = lines[lidx][:max(0, m.start() - offs[lidx])]
                sid = hashlib.sha1(raw.encode('utf-8')).hexdigest()[:16]
                kind = kind_of(raw, prefix)
                rows.append({
                    'file': rel.replace('\\', '/'),
                    'line': lidx + 1,
                    'col': m.start() - offs[lidx] + 1,
                    'kind': kind,
                    'words': len(w),
                    'chars': len(raw),
                    'id': sid,
                    'in_corpus': sid in segs,
                    'translated': sid in done,
                    'text': re.sub(r'\s+', ' ', raw)[:220],
                })
                cnt += 1
            if cnt:
                files[rel] = cnt

    # drop entries that already have a translation recorded (hash match)
    keep = [r for r in rows if not r['translated']]
    outdir = a.out
    os.makedirs(outdir, exist_ok=True)
    jl = os.path.join(outdir, 'untranslated.jsonl')
    with io.open(jl, 'w', encoding='utf-8', newline='\n') as f:
        for r in keep:
            f.write(json.dumps(r, ensure_ascii=False) + '\n')

    import collections
    bykind = collections.Counter(r['kind'] for r in keep)
    bydir = collections.Counter(r['file'].rsplit('/', 1)[0] for r in keep)
    byfilechars = collections.Counter()
    for r in keep:
        byfilechars[r['file']] += r['chars']
    md = os.path.join(outdir, 'UNTRANSLATED.md')
    with io.open(md, 'w', encoding='utf-8', newline='\n') as f:
        f.write('# 仍为英文的文本清单\n\n')
        f.write('自动生成，请勿手改；重新生成：`python tools/list_untranslated.py`\n\n')
        f.write('- 源码树：`%s`\n' % a.tree)
        f.write('- 条目：**%d** 条，共 **%d 字符**（约 %d 万英文词）\n'
                % (len(keep), sum(r['chars'] for r in keep),
                   sum(r['words'] for r in keep) // 10000))
        f.write('- 机器可读版：`translation/untranslated.jsonl`'
                '（字段 file / line / col / kind / words / chars / id / in_corpus / text）\n')
        f.write('- `kind` 含义：`散文` = 干净英文段可直接送翻译；`模板碎片` = 散文与 `${…}`/`&&`/`===` 等代码混在同一字符串，'
                '需先拆段再译；`注释` = JSDoc/行注释；`代码` = 根本没有散文（纯代码/变量拼接）\n')
        f.write('- 已排除：服装/物品等代码 key（那些必须保持英文）、`js/001-lib/` 第三方库、已译条目\n')
        f.write('- 与旧口径的关系：按「语料段」算是剩 2,177 段（`translation/skipped_junk.jsonl` 1,607 段'
                ' + `queue_rest.jsonl` 里未译的 570 段），那是按行切片统计的；本清单按**源码字面量**重算，'
                '范围更大（需要翻译的 16,880 条），因为多行模板段落从来没进过语料。\n')
        f.write('- 为什么还剩这么多：`extract.py` 原先对「多行模板字符串」整段跳过，这些段落从来没进过语料，'
                '`done.jsonl` 里也没有对应条目。要翻它们得先给 extract 加「按 `${…}` 拆代码段、只抽纯文本段」的模式。\n\n')
        f.write('## 分类统计\n\n| 类型 | 条目 | 字符 |\n| --- | --- | --- |\n')
        for k, c in bykind.most_common():
            ch = sum(r['chars'] for r in keep if r['kind'] == k)
            f.write('| %s | %d | %d |\n' % (k, c, ch))
        f.write('\n## 英文量最大的 40 个文件（翻译优先级）\n\n| 文件 | 字符 | 条目 |\n| --- | --- | --- |\n')
        for k, c in byfilechars.most_common(40):
            f.write('| `%s` | %d | %d |\n' % (k, c, sum(1 for r in keep if r['file'] == k)))
        f.write('\n## 目录分布\n\n| 目录 | 条目 |\n| --- | --- |\n')
        for d, c in bydir.most_common(30):
            f.write('| `%s` | %d |\n' % (d, c))
        f.write('\n## 逐条清单\n\n')
        f.write('分两部分：**A = 需要翻译的（散文 / 模板碎片）**，**B = 不建议翻译的'
                '（注释 / 代码残余），只作记录，避免之后误判**。\n')
        f.write('条目格式：``- `:行号` [类型, 词数, 字符数] 原文``\n')

        def emit(part_title, kinds, note):
            f.write('\n# %s\n' % part_title)
            if note:
                f.write('\n%s\n' % note)
            files = sorted({r['file'] for r in keep if r['kind'] in kinds})
            for fp in files:
                rs = [r for r in keep if r['file'] == fp and r['kind'] in kinds]
                f.write('\n## `%s` （%d 条，%d 字符）\n\n'
                        % (fp, len(rs), sum(r['chars'] for r in rs)))
                for r in sorted(rs, key=lambda x: x['line']):
                    f.write('- `:%d` [%s, %d 词, %d 字符] %s\n'
                            % (r['line'], r['kind'], r['words'], r['chars'], r['text']))

        emit('A. 需要翻译（散文 + 模板碎片）', ('散文', '模板碎片'),
             '`散文` 可直接送翻译；`模板碎片` 是散文与 `${…}` 代码混在一起，需先按代码段/文本段拆开再译。')
        emit('B. 不建议翻译（注释 + 纯代码）', ('注释', '代码'),
             '开发者注释与纯代码/变量拼接，保留英文即可。')
        f.write('\n# 附录：按文件汇总（全部条目）\n\n| 文件 | 条数 | 字符 |\n| --- | --- | --- |\n')
        for fp, ch in sorted(byfilechars.items(), key=lambda kv: -kv[1]):
            f.write('| `%s` | %d | %d |\n'
                    % (fp, sum(1 for r in keep if r['file'] == fp), ch))
    print('rows kept:', len(keep), '| jsonl', jl, '| md', md)
    print('kinds:', dict(bykind))
    print('files:', len(files))


if __name__ == '__main__':
    main()
