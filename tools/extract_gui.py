# -*- coding: utf-8 -*-
"""Extract translatable literals from src/gui/** (skipping the Encyclopedia),
tokenising ${...} code spans so the model never sees them.

Output: C:\\FC_translate\\queue_gui.jsonl  (id / text / tokens / file / line / raw_len)
"""
import io, os, re, sys, json, hashlib, bisect
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import keypos

ROOT = r'C:\FC_translate\pregmod_zh_full'
OUT = r'C:\FC_translate\queue_gui.jsonl'
HAN = re.compile(r'[\u4e00-\u9fff]')
LIT = re.compile(r'`(?:\\.|[^`\\])*`|\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*"', re.S)
CSSKW = set('''none auto hidden block inline flex grid center left right top bottom
yellow red green blue orange darkgray gray white black gold pink purple brown cyan magenta
yellowgreen mediumaquamarine lightgreen lightblue lightgray transparent absolute relative
button div span p h1 h2 h3 h4 li ul td tr th a i b u em strong small big pre br hr
true false null undefined darkred darkgoldenrod mediumblue mediumorchid lightseagreen
'''.split())


def tokenize(raw):
    """replace ${....} (nesting aware) with ⟦k⟧; returns (text, tokens)"""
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
        out.append(raw[i])
        i += 1
    return ''.join(out), toks


def main():
    skip_encyclopedia = '--all' not in sys.argv
    rows = []
    for dp, dn, fn in os.walk(os.path.join(ROOT, 'src', 'gui')):
        if skip_encyclopedia and 'Encyclopedia' in dp:
            continue
        for f in fn:
            if not f.endswith('.js'):
                continue
            fp = os.path.join(dp, f)
            rel = os.path.relpath(fp, ROOT).replace('\\', '/')
            t = io.open(fp, encoding='utf-8', errors='ignore').read()
            lines = t.split('\n')
            offs = [0]
            for ln in lines:
                offs.append(offs[-1] + len(ln) + 1)
            ks = keypos.key_spans(t)
            for m in LIT.finditer(t):
                raw = m.group(0)[1:-1]
                if not raw or HAN.search(raw):
                    continue
                if keypos.hits(ks, m.start()):
                    continue
                words = re.findall(r'[A-Za-z]{2,}', raw)
                if sum(len(w) for w in words) < 6:
                    continue
                if raw.strip().lower() in CSSKW:
                    continue
                if re.match(r'^(?:#|rgb|hsl|url\(|calc\(|\.|/)', raw.strip()):
                    continue
                text, toks = tokenize(raw)
                plain = re.sub(r'\u27e6\d+\u27e7', ' ', text).strip()
                pwords = re.findall(r'[A-Za-z]+', plain)
                if not pwords:
                    continue
                # code-shaped literals: arrow functions, object tails, statement glue
                if re.search(r'=>|===|&&|\|\||\};|\),|\{\n|\n\t\t*[{}]', plain):
                    continue
                if plain.count('\n') >= 2 and ('{' in plain or '}' in plain or ';' in plain):
                    continue
                letters = sum(len(w) for w in pwords)
                if letters < 8:
                    continue
                # identifiers: kebab/snake tokens, css classes, element ids
                if re.fullmatch(r'[a-z0-9][a-z0-9_-]*', plain) and ' ' not in plain:
                    continue
                if re.fullmatch(r'[A-Za-z]+', plain) and not plain[0].isupper():
                    continue
                if len(pwords) == 1 and len(pwords[0]) < 4:
                    continue
                lidx = bisect.bisect_right(offs, m.start()) - 1
                prefix = lines[lidx][:max(0, m.start() - offs[lidx])]
                if re.search(r'(class|className|classList|setAttribute|querySelector|getElementBy|style|data-|id\s*:)',
                             prefix[-70:] + raw[:0]):
                    if ' ' not in plain:
                        continue
                rows.append({'id': hashlib.sha1(raw.encode('utf-8')).hexdigest()[:16],
                             'text': text, 'tokens': toks,
                             'file': rel, 'line': lidx + 1, 'raw_len': len(raw)})
    uniq = {}
    for r in rows:
        uniq.setdefault(r['id'], r)
    with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        for r in uniq.values():
            f.write(json.dumps(r, ensure_ascii=False) + '\n')
    print('extracted literals: %d (%d unique) -> %s' % (len(rows), len(uniq), OUT))
    print('chars:', sum(r['raw_len'] for r in uniq.values()))


if __name__ == '__main__':
    main()
