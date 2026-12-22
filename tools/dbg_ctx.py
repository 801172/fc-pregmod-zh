import io,sys
sys.stdout.reconfigure(encoding='utf-8')
def show(rel,a,b):
    t=io.open('source/'+rel,encoding='utf-8',errors='ignore').read().split('\n')
    print('== %s:%d' % (rel.split('/')[-1],a))
    for i in range(a-1,min(b,len(t))): print('%5d %s' % (i+1,t[i].strip()[:104]))
show('src/events/nonRandom/pAidResult.js',206,214)
show('src/data/newGamePlus.js',26,36)
show('src/events/nonRandom/pAbducted.js',180,190)
