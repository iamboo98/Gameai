import re,io,sys,json,os
R='..'
sc=[];cur=None
for f in '12345':
    for n,l in enumerate(open(f+'.txt',encoding='utf8'),1):
        l=l.rstrip('\n')
        if not l: continue
        if l[0]=='@':
            a=l[1:].split('|'); assert len(a)==5,(f,n); cur={'k':a[0],'t':a[1].split(':'),'py':a[2],'vi':a[3],'g':a[4],'d':[]}; sc.append(cur)
            if len(cur['t'])!=4: print('CAU',f,n,cur['t'])
        elif l[0]=='#':
            a=l[1:].split('|'); x,y,w=map(int,a[0].split(',')); d={'x':x,'y':y,'w':w,'zh':a[1],'c':{},'s':{}}; cur['d'].append(d)
        else:
            a=l.split('|'); 
            if len(a)!=3: print('COT',f,n,l[:50]); continue
            if a[0] in 'abc': d['c'][a[0]]=a[1:]
            else:
                b=re.findall(r'\{([^}]*)\}',a[1])
                if len(b)!=1: print('NGOAC',f,n,b)
                for q in b:
                    o=q.split('/')
                    if len(o)!=3 or len(set(o))!=3: print('LUACHON',f,n,o)
                d['s'][a[0]]=a[1:]
for s in sc:
    if len(s['d'])!=4: print('SO',s['k'],len(s['d']))
    for d in s['d']:
        if len(d['c'])!=3 or len(d['s'])!=6: print('THIEU',s['k'],d['zh'])
# tu dien
D={}
for fn in sorted(os.listdir(R)):
    if fn.endswith('.js'):
        t=open(R+'/'+fn,encoding='utf8').read()
        for m in re.finditer(r"([\u4e00-\u9fff]+)\|([^|;'\u4e00-\u9fff]+)\|([^|;']+)",t): D.setdefault(m[1],(m[2],m[3]))
if os.path.exists('tu.txt'):
    for l in open('tu.txt',encoding='utf8'):
        for x in l.strip().split(';'):
            a=x.split('|')
            if len(a)==3: D[a[0]]=(a[1],a[2])
            elif x.strip(): print('TU',x)
SO='零一二两三四五六七八九十百千万亿'
W={}
def tok(z):
    z=re.sub(r'\{([^}]*)\}',lambda m:' '+m[1].replace('/',' ')+' ',z)
    return [w for w in z.split() if re.search(r'[\u4e00-\u9fff]',w)]
for s in sc:
    for d in s['d']:
        for w in d['zh'].split(): W.setdefault(w,s['k'])
        for v in list(d['c'].values())+list(d['s'].values()):
            for w in tok(v[0]): W.setdefault(w,s['k'])
    for w in s['t']: pass
mi=[w for w in W if w not in D and not all(c in SO for c in w)]
print('noi',len(sc),'tu',len(W),'co san',len(W)-len(mi),'thieu',len(mi), 'dict',len(D))
open('thieu.txt','w',encoding='utf8').write(' '.join(mi))
