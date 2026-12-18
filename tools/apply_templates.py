# -*- coding: utf-8 -*-
"""Write translated GUI literals back into the source tree.

Only literals whose sha1 matches a queue entry are touched; ${...} spans are
restored from the entry's token list, so code inside templates stays intact.

Usage: python tools/apply_templates.py [--queue queue_gui.jsonl] [--dry-run]
"""
import io, os, re, sys, json, hashlib, subprocess, tempfile, argparse
sys.stdout.reconfigure(encoding='utf-8')

ROOT = r'C:\FC_translate\pregmod_zh_full'
DONE = r'C:\FC_translate\done.jsonl'
LIT = re.compile(r'`(?:\\.|[^`\\])*`|\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*"', re.S)
TOK = re.compile(r'\u27e6(\d+)\u27e7')


def esc(s, q):
    out = []
    for ch in s:
        if ch == '\\':
            out.append('\\\\')
        elif ch == q:
            out.append('\\' + q)
        elif ch == '\n':
            out.append('\\n')
        elif ch == '\r':
            out.append('')
        elif ch == '\t':
            out.append('\\t')
        else:
            out.append(ch)
    return ''.join(out)


def build(zh, toks, q):
    parts, pos = [], 0
    for m in TOK.finditer(zh):
        idx = int(m.group(1))
        if idx >= len(toks):
            return None
        parts.append(esc(zh[pos:m.start()], q))
        parts.append(toks[idx])            # raw ${...} span, already valid inside backticks
        pos = m.end()
    parts.append(esc(zh[pos:], q))
    body = ''.join(parts)
    if q != '`' and ('${' in body or '`' in body):
        return None
    return q + body + q


def check(path_text):
    fd, p = tempfile.mkstemp(suffix='.js')
    os.close(fd)
    io.open(p, 'w', encoding='utf-8').write(path_text)
    rc = subprocess.run(['node', '--check', p], capture_output=True).returncode
    os.unlink(p)
    return rc == 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--queue', default=r'C:\FC_translate\queue_gui.jsonl')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()

    q = {}
    for l in io.open(a.queue, encoding='utf-8'):
        if l.strip():
            r = json.loads(l)
            q[r['id']] = r
    zh = {}
    for l in io.open(DONE, encoding='utf-8'):
        if l.strip():
            r = json.loads(l)
            if r.get('zh'):
                zh[r['id']] = r['zh']
    todo = [q[i] for i in q if i in zh]
    print('queue %d | with translation %d' % (len(q), len(todo)))

    by_file = {}
    for r in todo:
        by_file.setdefault(r['file'], []).append(r)

    total = kept = failed = 0
    for rel, rows in sorted(by_file.items()):
        p = os.path.join(ROOT, rel.replace('/', '\\'))
        if not os.path.exists(p):
            print('  missing file', rel)
            continue
        text = io.open(p, encoding='utf-8', errors='ignore').read()
        cands = []
        for r in rows:
            for m in LIT.finditer(text):
                raw = m.group(0)[1:-1]
                if hashlib.sha1(raw.encode('utf-8')).hexdigest()[:16] != r['id']:
                    continue
                lit = build(zh[r['id']], r['tokens'], m.group(0)[0])
                total += 1
                if lit is None:
                    failed += 1
                    continue
                cands.append((m.start(), m.end(), lit))
        if not cands:
            continue
        new = text
        for s, e, lit in sorted(cands, reverse=True):
            new = new[:s] + lit + new[e:]
        if not check(new):
            # keep only literals that stay syntactically valid, one by one
            good = []
            for c in cands:
                trial = text
                for s, e, lit in sorted(good + [c], reverse=True):
                    trial = trial[:s] + lit + trial[e:]
                if check(trial):
                    good.append(c)
                else:
                    failed += 1
            new = text
            for s, e, lit in sorted(good, reverse=True):
                new = new[:s] + lit + new[e:]
            kept += len(good)
            print('  repaired %-46s kept %d/%d' % (rel, len(good), len(cands)))
        else:
            kept += len(cands)
        if not a.dry_run:
            io.open(p, 'w', encoding='utf-8', newline='\n').write(new)
    print('literals seen %d | written %d | rejected %d' % (total, kept, failed))


if __name__ == '__main__':
    main()
