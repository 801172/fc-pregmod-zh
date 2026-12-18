# -*- coding: utf-8 -*-
"""Direct probe of the cloud endpoint: is it network, key, or balance?"""
import io, json, sys, urllib.request, urllib.error
sys.stdout.reconfigure(encoding='utf-8')
key = io.open(r'C:\FC_translate\key.txt', encoding='utf-8').read().strip()
print('key length', len(key), 'prefix', key[:6] + '…')
for model in ('deepseek-chat', 'deepseek-flash'):
    body = json.dumps({'model': model,
                       'messages': [{'role': 'user', 'content': 'say ok'}],
                       'max_tokens': 5, 'temperature': 0}).encode()
    req = urllib.request.Request('https://api.deepseek.com/chat/completions', data=body,
                                 headers={'Content-Type': 'application/json',
                                          'Authorization': 'Bearer ' + key})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            j = json.load(r)
            print('%-16s OK  %s' % (model, j['choices'][0]['message']['content'][:40]))
    except urllib.error.HTTPError as e:
        msg = e.read().decode('utf-8', 'ignore')[:200]
        print('%-16s HTTP %s  %s' % (model, e.code, msg))
    except Exception as e:
        print('%-16s ERR %s' % (model, e))
# balance endpoint
try:
    req = urllib.request.Request('https://api.deepseek.com/user/balance',
                                 headers={'Authorization': 'Bearer ' + key})
    with urllib.request.urlopen(req, timeout=20) as r:
        print('balance:', json.load(r))
except urllib.error.HTTPError as e:
    print('balance HTTP', e.code, e.read().decode('utf-8', 'ignore')[:160])
except Exception as e:
    print('balance ERR', e)
