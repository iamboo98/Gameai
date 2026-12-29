# Tạo dl-noi.js (nội dung) và dl-tu.js (từ điển) từ các tệp nội dung 1-5.txt, tu.txt, goc.txt, tp.json. Chạy: python nd/tao.py
import re,json,os,sys
N=os.path.dirname(os.path.abspath(__file__)); f=lambda p:open(os.path.join(N,p),encoding='utf8').read()
D={}
for p in ('goc.txt','tu.txt','sua.txt'):
    for x in re.split(r'[;\n]',f(p)):
        a=x.split('|')
        if len(a)==3: D[a[0]]=(a[1],a[2])
FP={k:v.split(':') for k,v in (l.split('=') for l in f('cau.txt').strip().split('\n'))}
TEN=dict(l.split('=') for l in f('ten.txt').strip().split('\n'))
HAN=re.compile(r'[\u4e00-\u9fff]'); SO='零一二三四五六七八九'; loi=[]
def so(z):
    if z=='几': return None
    if z=='两': return 'liǎng','hai'
    if not all(c in SO+'十百千万亿两' for c in z): return None
    py='líng yī èr sān sì wǔ liù qī bā jiǔ'.split(); P=dict(zip(SO,py)); P.update({'十':'shí','百':'bǎi','千':'qiān','万':'wàn','亿':'yì','两':'liǎng'})
    r=[]
    for i,c in enumerate(z):
        n=z[i+1:i+2]; r.append('yì' if c=='一' and n and n in '百千' else 'yí' if c=='一' and n and n in '万亿' else P[c])
    def v(s):
        for u,m in (('亿',10**8),('万',10**4)):
            if u in s: a,b=s.split(u,1); return (v(a) if a else 1)*m+(v(b) if b else 0)
        t=0;d=0
        for c in s:
            if c in SO: d=SO.index(c)
            elif c=='两': d=2
            else: t+=(d or 1)*{'十':10,'百':100,'千':1000}[c]; d=0
        return t+d
    if len(z)>1 and not re.search('[十百千万亿]',z): return ' '.join(P[c] for c in z),'mấy, '.join([]) or '-'.join(str(SO.index(c)) if c in SO else '2' for c in z)
    return ' '.join(r),format(v(z),',').replace(',','.')
def nghia(o,w,cho):
    # chữ nhiều âm: chọn cách đọc theo ngữ cảnh, ghi thành 字^
    i=o; p=w[i-1] if i else ''; n=w[i+1] if i+1<len(w) else ''; x=w[i]; k=cho
    if x=='只' and (p and (so(p) or p[-1:] in '一二两三四五六七八九十百千' ) or p in('多','每','几','那','这') or p.isdigit()): return '只^'
    if x=='还' and k in('ga13','cho23'): return '还^'
    if x=='地' and n=='下面': return '地^'
    if x=='为' and (n in('防止','驱散','大漠','它们','古城','客人','讨','驱邪','路人','一','游客') ): return '为^'
    if x=='背' and k=='tuyet35': return '背^'
    if x=='倒' and p=='塔': return '倒^'
    if x=='转' and k=='tuyet0c': return '转^'
    if x=='长' and k in('gau0b','gau03','ruong26','cha0b'): return '长^'
    if x=='行' and k=='ruong05': return '行^'
    if x=='种' and k=='ruong05': return '种^'
    if x=='点' and (k in('cung13','thanh0b','thanh04','cho05','be04','ho25')): return '点^'
    if x=='点' and k in('quan13','quan14','quan15'): return '点^^'
    if x=='点' and k in('bx3c','tra0c'): return '点^^^'
    if x=='本' and k in('thanh36','sa26','lau06','wt36','bx36'): return '本^'
    if x=='封': return '封^'
    return x
dung={}
# vật nằm ở lớp nền xa (trôi chậm hơn cảnh chính)
LF={'cung2':.55,'thanh1':.22,'yong0':.55,'cho2':.22,'tuyet1':.22,'be1':.55,'lan2':.55,'ho0':.22,'cha0':.55}
def cau(z,k):
    w=re.sub(r'([{}/])',r' \1 ',z).split(); t=[x for x in w if HAN.search(x)]; j=-1; ra=[]
    for x in w:
        if HAN.search(x):
            j+=1; y=nghia(j,t,k); b=x
            if y not in D:
                s=so(x)
                if s: D[y]=s
                else: loi.append((k,y))
            dung[y]=1; ra.append(y)
        else: ra.append(x)
    s=' '.join(ra); return re.sub(r' ?([{}/]) ?',r'\1',re.sub(r'\{ *([^}]*?) *\}',lambda m:' {'+re.sub(r' */ *','/',m[1])+'} ',s)).replace('  ',' ').strip()
R={};cur=None
for p in '12345':
    for l in f(p+'.txt').split('\n'):
        if not l: continue
        a=l.lstrip('@#').split('|')
        if l[0]=='@': key='dong' if a[0]=='hang' else a[0]; R[key]=cur={'c':a[1].split(':'),'p':FP[a[0]],'cv':a[3],'g':a[4],'d':[]}; ma=a[0]; assert len(cur['p'])==4==len(cur['c']),a[0]
        elif l[0]=='#':
            x,y,w=map(int,a[0].split(',')); i=len(cur['d']); z=cau(a[1],ma+str(i)); v=TEN.get(a[1]) or D[z][1].split(', ')[0]; d={'x':x,'y':y,'w':w,'z':z,'v':v,'m':[],'k':[]}; d.update({'f':LF[ma+str(i)]} if ma+str(i) in LF else {}); cur['d'].append(d)
        else: d['m' if a[0] in 'abc' else 'k'].append([cau(a[1],ma+str(i)+a[0]),a[2]])
T=json.loads(f('tp.json'))
for t in T:
    for d in t['di']: d.update(R[d['id']]) if not d.get('d') else 0
for x in f('them.txt').split('\n'): cau(x.split('|')[0],'them')
if loi: print('THIEU',loi[:60])
json_=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
W=lambda p,s:open(os.path.join(N,'..',p),'w',encoding='utf8',newline='\n').write(s)
W('dl-noi.js','// Tệp này do nd/tao.py tạo ra, đừng sửa tay. Nội dung Khám phá Trung Quốc: 10 thành phố, 23 nơi, mỗi nơi 4 điều bí mật, mỗi điều 3 bậc manh mối (m) và 6 câu chuyện HSK 1-6 (k).\nwindow.dlNoi = [\n'+',\n'.join(map(json_,T))+'\n];\n')
W('dl-tu.js','// Tệp này do nd/tao.py tạo ra, đừng sửa tay. Từ điển của Khám phá Trung Quốc: chữ|phiên âm|nghĩa. Dấu ^ sau chữ là cách đọc khác của chữ nhiều âm.\nwindow.dlTu = `'+';'.join(f'{k}|{D[k][0]}|{D[k][1]}' for k in dung if k in D)+'`;\n')
print(len(dung),'từ',sum(len(d['d']) for t in T for d in t['di']),'bí mật',[os.path.getsize(os.path.join(N,'..',p)) for p in('dl-noi.js','dl-tu.js')])
