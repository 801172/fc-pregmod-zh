# -*- coding: utf-8 -*-
"""Rows the local model failed on: retry them with a smaller request size."""
import io, json, sys
sys.stdout.reconfigure(encoding='utf-8')

Q = r'C:\FC_translate\queue_prose.jsonl'
DONE = r'C:\FC_translate\done.jsonl'
OUT = r'C:\FC_translate\queue_retry.jsonl'

translated = set()
for line in io.open(DONE, encoding='utf-8'):
    if line.strip():
        r = json.loads(line)
        if r.get('zh'):
            translated.add(r['id'])

rows = [json.loads(l) for l in io.open(Q, encoding='utf-8') if l.strip()]
left = [r for r in rows if r['id'] not in translated]
with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    for r in left:
        f.write(json.dumps(r, ensure_ascii=False) + '\n')
print('prose rows %d | translated %d | retry queue %d rows / %d chars'
      % (len(rows), len(rows) - len(left), len(left), sum(r.get('raw_len', len(r.get('text', ''))) for r in left)))
