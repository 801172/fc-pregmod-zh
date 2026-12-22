# -*- coding: utf-8 -*-
# 把 done.jsonl 里的中文译文回填进 Free Cities 源码。
# 用法:
#   python apply.py --src <pregmod源码目录> --dst <输出目录>            # 实际回填
#   python apply.py --src <pregmod源码目录> --dry-run                    # 只统计
#
# 关键点:
#   - 用 sha1(原始字面量内容) 匹配，和 extract.py 一致
#   - 占位符 ⟦n⟧ 还原成原始宏字符串（tokens 数组）
#   - 中文文本按原引号类型转义，模板字符串里 ${ 也要转义
import os, re, sys, json, io, hashlib, argparse, shutil
import keypos

OUT = r'C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\translation'
DONE = os.path.join(OUT, 'done2.jsonl')
SEG = os.path.join(OUT, 'segments2.jsonl')

LIT = re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|`(?:\\.|[^`\\])*`', re.S)


def load():
    zh = {}
    for l in io.open(DONE, encoding='utf-8'):
        if not l.strip():
            continue
        r = json.loads(l)
        if r.get('zh'):
            zh[r['id']] = r['zh']
    toks = {}
    for l in io.open(SEG, encoding='utf-8'):
        if not l.strip():
            continue
        s = json.loads(l)
        toks[s['id']] = s.get('tokens', [])
    return zh, toks


def esc_chunk(s, quote):
    out = []
    i = 0
    while i < len(s):
        ch = s[i]
        if ch == '\\':
            out.append('\\\\')
        elif ch == quote:
            out.append('\\' + quote)
        elif ch == '\n':
            out.append('\\n')
        elif ch == '\r':
            out.append('\\r')
        elif ch == '\t':
            out.append('\\t')
        else:
            out.append(ch)
        i += 1
    return ''.join(out)


def build(zh, toks, quote):
    """returns None if the translation references a placeholder that does not exist
    (the model sometimes hallucinates ⟦0⟧ on segments with no tokens)"""
    out = []
    pos = 0
    for m in re.finditer(r'\u27e6(\d+)\u27e7', zh):
        idx = int(m.group(1))
        if idx >= len(toks):
            return None
        out.append(esc_chunk(zh[pos:m.start()], quote))
        out.append(toks[idx])
        pos = m.end()
    out.append(esc_chunk(zh[pos:], quote))
    return ''.join(out)


def check_syntax(text):
    import tempfile, subprocess
    tmp = os.path.join(tempfile.gettempdir(), 'fc_apply_check.js')
    io.open(tmp, 'w', encoding='utf-8').write(text)
    r = subprocess.run(['node', '--check', tmp], capture_output=True)
    return r.returncode == 0


def apply_cands(s, cands):
    out = []
    pos = 0
    for a, b, rep in cands:
        out.append(s[pos:a])
        out.append(rep)
        pos = b
    out.append(s[pos:])
    return ''.join(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', required=True, help='pregmod source tree (contains src/, js/, simple-compiler.bat ...)')
    ap.add_argument('--dst', default=None, help='output tree (copy of src with translations applied)')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()

    zh, toks = load()
    print('translations:', len(zh))

    root = a.src
    if a.dst is None:
        a.dst = a.src
    js_files = []
    for dp, dn, fn in os.walk(root):
        if any(x in dp for x in ('node_modules', '.git', os.sep + 'art' + os.sep)):
            continue
        for f in fn:
            if f.endswith('.js'):
                js_files.append(os.path.join(dp, f))
    print('js files:', len(js_files))

    total_lits = 0
    hit_lits = 0
    hit_files = 0
    skipped = 0
    skipped_code = 0
    skipped_key = 0
    reverted = 0
    repaired_files = 0
    repaired_lits = 0

    if a.dst and not a.dry_run and os.path.normpath(a.dst) != os.path.normpath(root):
        if os.path.exists(a.dst):
            print('dst exists, remove first:', a.dst)
            sys.exit(2)
        shutil.copytree(root, a.dst)

    for p in js_files:
        s = io.open(p, encoding='utf-8', errors='ignore').read()
        kspans = keypos.key_spans(s)
        cands = []
        for m in LIT.finditer(s):
            lit = m.group(0)
            q = lit[0]
            raw = lit[1:-1]
            pid = hashlib.sha1(raw.encode('utf-8')).hexdigest()[:16]
            if pid not in zh:
                continue
            # code keys (clothes / item / case label) must stay English or lookups break
            if keypos.hits(kspans, m.start()):
                skipped_key += 1
                continue
            # fragments of template literals / spread over code lines: leave in English
            if '`' in raw or ('\n' in raw and re.search(r'[;{}]', raw)):
                skipped_code += 1
                continue
            body = build(zh[pid], toks.get(pid, []), q)
            if body is None:
                skipped += 1
                continue
            cands.append((m.start(), m.end(), q + body + q))

        total_lits += len(LIT.findall(s))
        if not cands:
            continue
        if a.dry_run:
            hit_lits += len(cands)
            hit_files += 1
            continue

        new_s = apply_cands(s, cands)
        rel = os.path.relpath(p, root)
        dp = os.path.join(a.dst, rel)
        if check_syntax(new_s):
            os.makedirs(os.path.dirname(dp), exist_ok=True)
            io.open(dp, 'w', encoding='utf-8').write(new_s)
            hit_lits += len(cands)
            hit_files += 1
            continue

        # whole-file application breaks the parser: add translations greedily, one at a time,
        # keeping only those that leave the file parseable.
        reverted += 1
        applied = []
        for c in cands:
            trial = apply_cands(s, applied + [c])
            if check_syntax(trial):
                applied.append(c)
        if applied:
            repaired_files += 1
            repaired_lits += len(applied)
            hit_lits += len(applied)
            hit_files += 1
            os.makedirs(os.path.dirname(dp), exist_ok=True)
            io.open(dp, 'w', encoding='utf-8').write(apply_cands(s, applied))
            print('  repaired %s: kept %d/%d literals' % (rel, len(applied), len(cands)))

    print('literals:', total_lits, 'matched+replaced:', hit_lits, 'files touched:', hit_files,
          'skipped(bad tokens):', skipped, 'skipped(code fragments):', skipped_code, 'skipped(code keys):', skipped_key,
          'whole-file fallback files:', reverted, 'repaired files:', repaired_files,
          'repaired literals:', repaired_lits)


if __name__ == '__main__':
    main()
