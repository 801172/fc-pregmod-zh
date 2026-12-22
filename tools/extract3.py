import os, re, json, hashlib, io

ROOT = r'C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\source'
OUT = r'C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\translation'
os.makedirs(OUT, exist_ok=True)

# string literal scanner for JS (double / single / template literals)
LIT = re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|`(?:\\.|[^`\\])*`', re.S)

# keywords that route a segment to the local Qwen instead of the cloud
KW = re.compile(
    r'\b(cock|cocks|pussy|pussies|cunt|cunts|fuck\w*|orgasm\w*|climax\w*|cum|cumming|semen|sperm|'
    r'penis\w*|vagina\w*|vulva|clit\w*|nipple\w*|breast\w*|tits?|boobs?|anal|anus|buttplug|dildo\w*|'
    r'bondage|rape\w*|whore\w*|slut\w*|bitch\w*|naked|nude|nudity|erection|erect|aroused|arousal|'
    r'masturbat\w*|blowjob|handjob|fellatio|cunnilingus|sodom\w*|whipping|flogging|milking|lactat\w*|'
    r'breeding|groin|genital\w*|leash|leashed|collared|branded|whipped|punish\w*|tortur\w*)\b', re.I)

# macro / markup protection
PROTECT = [
    (re.compile(r'\$\{[^}]*\}'), 0),       # ${foo}
    (re.compile(r'<<.*?>>', re.S), 0),     # <<set>>
    (re.compile(r'\[\s*\[.*?\]\s*\]', re.S), 0),  # [[link]]
    (re.compile(r'<[^<>]{0,80}>'), 0),     # html tag
    (re.compile(r'\$[A-Za-z_][A-Za-z0-9_.]*'), 0),  # $var
    (re.compile(r'\\(?:n|t|r|"|\'|\\|/)'), 0),  # escape sequences
]


def protect(text):
    toks = []

    def sub(m):
        toks.append(m.group(0))
        return '\u27e6%d\u27e7' % (len(toks) - 1)

    out = text
    for pat, _ in PROTECT:
        out = pat.sub(sub, out)
    return out, toks


def unprotect(text, toks):
    return re.sub(r'\u27e6(\d+)\u27e7', lambda m: toks[int(m.group(1))], text)


def is_prose(t):
    if len(t) < 20 or len(t) > 1500:
        return False
    words = re.findall(r'[A-Za-z]+', t)
    if len(words) < 4:
        return False
    if re.search(r'(?:https?://|www\.|^\s*[/\\]|\b(?:function|var|let|const)\s)', t):
        return False
    if sum(t.count(c) for c in '[]{}<>') > 8:
        return False
    # name pools / comma lists such as "Souza", "Daqqa", "Darwish", ...
    if re.search(r'",\s*"', t) or re.search(r'\',\s*\'', t):
        return False
    commas = t.count(',')
    stops = t.count('.') + t.count('!') + t.count('?')
    if commas > 3 and commas > stops * 2:
        return False
    if stops == 0 and sum(1 for w in words if w[0].isupper()) / len(words) > 0.5:
        return False
    # leftover code fragments
    if re.match(r'^[}\)\];,]', t):
        return False
    if re.search(r'=>|\bfunction\b|\breturn\b|\bvar\b|\blet\b|\bconst\b|\bconsole\.|\bdocument\b|\bwindow\.', t):
        return False
    if re.search(r'\{\s*[a-zA-Z_]+:', t) or t.count('\\') > 4:
        return False
    return True


strings = set()
filecount = 0
for dirpath, dirs, fn in os.walk(ROOT):
    if any(x in dirpath for x in ('node_modules', '.git')):
        continue
    for f in fn:
        if not f.endswith('.js'):
            continue
        filecount += 1
        try:
            s = open(os.path.join(dirpath, f), encoding='utf-8', errors='ignore').read()
        except Exception:
            continue
        for m in LIT.finditer(s):
            t = m.group(0)[1:-1]
            if is_prose(t):
                strings.add(t)

segments = []
for t in sorted(strings):
    pid = hashlib.sha1(t.encode('utf-8')).hexdigest()[:16]
    pt, toks = protect(t)
    seg = {
        'id': pid,
        'text': pt,
        'tokens': toks,
            'file': rel,
        'sensitive': 1 if KW.search(t) else 0,
        'words': len(re.findall(r'[A-Za-z]+', t)),
    }
    segments.append(seg)

segments.sort(key=lambda s: -s['words'])
with open(os.path.join(OUT, 'segments3.jsonl'), 'w', encoding='utf-8') as f:
    for s in segments:
        f.write(json.dumps(s, ensure_ascii=False) + '\n')

loc = [s for s in segments if s['sensitive']]
cld = [s for s in segments if not s['sensitive']]
for name, lst in (('queue_local.jsonl', loc), ('queue_cloud.jsonl', cld)):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        for s in lst:
            f.write(json.dumps(s, ensure_ascii=False) + '\n')

print('files scanned:', filecount)
print('segments:', len(segments), 'words:', sum(s['words'] for s in segments))
print('local(sensitive):', len(loc), 'words:', sum(s['words'] for s in loc))
print('cloud(normal):', len(cld), 'words:', sum(s['words'] for s in cld))
