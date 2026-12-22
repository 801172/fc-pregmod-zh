import io,json,sys
from collections import Counter
sys.stdout.reconfigure(encoding="utf-8")
q=[json.loads(l) for l in io.open(r'translation\macro_queue.jsonl',encoding='utf-8') if l.strip()]
c=Counter(r['file'].split('/')[-1] for r in q)
print('条目 %d，涉及文件 %d' % (len(q), len(c)))
for f,n in c.most_common(12): print('   %-42s %3d' % (f,n))
prompt=sum(n for f,n in c.items() if 'rompt' in f.lower())
print('prompt 类文件条目：%d' % prompt)
