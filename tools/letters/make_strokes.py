"""Make js/data/strokes.js: the path of the pen for every Thai and English letter.

  pip install fonttools brotli numpy opencv-python scikit-image freetype-py uharfbuzz
  python3 tools/letters/make_strokes.py

The Thai letters are the middle lines of IBM Plex Sans Thai Looped (SIL Open Font License, see fonts/): each letter is
drawn as a picture, thinned to a line, and turned into a graph of points and lines. R and V below say how the pen walks
through that graph, which is what a teacher would show: where to start, which way round the head goes, where to lift.
To correct a letter, change its walk. The English letters are drawn by hand in english_letters.py.
"""
import json, math, os, sys, tempfile
import numpy as np, cv2
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from skimage.morphology import skeletonize
ROOT=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')); F=ROOT+'/fonts/ibm-plex-sans-thai-looped-thai-400-normal.woff2'
font=TTFont(F); gs=font.getGlyphSet(); cmap=font.getBestCmap(); UPM=font['head'].unitsPerEm
S=1.0; PAD=60; TOP=1300; BOT=-600
def flat(name):
    pen=DecomposingRecordingPen(gs); gs[name].draw(pen); out=[];cur=[];p0=None
    for op,a in pen.value:
        if op=='moveTo': cur=[a[0]];p0=a[0]
        elif op=='lineTo': cur.append(a[0]);p0=a[0]
        elif op=='curveTo':
            p=[p0,*a]
            for i in range(1,13):
                t=i/12;b=[(1-t)**3,3*(1-t)**2*t,3*(1-t)*t*t,t**3]; cur.append((sum(b[k]*p[k][0] for k in range(4)),sum(b[k]*p[k][1] for k in range(4))))
            p0=a[-1]
        elif op=='qCurveTo':
            pts=list(a); q=p0
            for i in range(len(pts)-1):
                c=pts[i]; e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2)
                for k in range(1,9):
                    t=k/8; cur.append(((1-t)**2*q[0]+2*(1-t)*t*c[0]+t*t*e[0],(1-t)**2*q[1]+2*(1-t)*t*c[1]+t*t*e[1]))
                q=e
            p0=a[-1]
        else:
            if cur: out.append(cur); cur=[]
    return out
TTF=os.path.join(tempfile.mkdtemp(),'looped.ttf'); f2=TTFont(F); f2.flavor=None; f2.save(TTF)
import freetype
face=freetype.Face(TTF); face.set_pixel_sizes(0,UPM)
def bitmap(name):
    face.load_glyph(font.getGlyphID(name),freetype.FT_LOAD_RENDER|freetype.FT_LOAD_NO_HINTING); g=face.glyph; b=g.bitmap
    a=np.array(b.buffer,np.uint8).reshape(b.rows,b.pitch)[:,:b.width]
    im=np.zeros((TOP-BOT,b.width+2*PAD),np.uint8); y=TOP-g.bitmap_top; im[y:y+b.rows,PAD:PAD+b.width]=a>127
    return im,g.bitmap_left-PAD
N8=[(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
def graph(sk):
    k=np.ones((3,3)); cnt=cv2.filter2D(sk.astype(np.float32),-1,k,borderType=cv2.BORDER_CONSTANT)-1
    H,W=sk.shape
    def cross(y,x):
        r=[(-1,0),(-1,1),(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1)]; v=[sk[y+a,x+b]>0 for a,b in r]
        return sum(1 for i in range(8) if not v[i] and v[(i+1)%8])
    J=np.zeros_like(sk)
    for y,x in np.argwhere((sk>0)&(cnt>=3)): 
        if cross(y,x)>=3 or cnt[y,x]>=4: J[y,x]=1
    nj,jl=cv2.connectedComponents(cv2.dilate(J,k.astype(np.uint8)),connectivity=8)
    jl=jl*(sk>0); nodes=[np.argwhere((jl==t)).mean(0) for t in range(1,nj)]
    seg=((sk>0)&(jl==0)).astype(np.uint8); ns,sl=cv2.connectedComponents(seg,connectivity=8); edges=[]
    for t in range(1,ns):
        P=set(map(tuple,np.argwhere(sl==t))); nb=lambda p:[(p[0]+a,p[1]+b) for a,b in N8 if (p[0]+a,p[1]+b) in P]
        ends=[p for p in P if len(nb(p))<=1]; 
        cur=ends[0] if ends else next(iter(P)); path=[cur]; left=set(P); left.discard(cur)
        while True:
            c=[r for r in nb(cur) if r in left]
            if not c: break
            c.sort(key=lambda r:abs(r[0]-cur[0])+abs(r[1]-cur[1])); cur=c[0]; left.discard(cur); path.append(cur)
        def at(p,other):
            best=[jl[p[0]+a,p[1]+b] for a in(-2,-1,0,1,2) for b in(-2,-1,0,1,2) if jl[p[0]+a,p[1]+b]>0]
            if best: return best[0]-1
            nodes.append(np.array(p,float)); return len(nodes)-1
        if not ends: nodes.append(np.array(path[0],float)); a=b=len(nodes)-1; path.append(path[0])
        else: a=at(path[0],0); b=at(path[-1],1)
        edges.append((a,b,[tuple(nodes[a])]+path+[tuple(nodes[b])]))
    # two clusters with nothing between them but a touching line are one node already
    return nodes,edges
def prune(sk,L):
    while True:
        n,e=graph(sk); d=[0]*len(n)
        for a,b,p in e: d[a]+=1;d[b]+=1
        bad=[(len(p),i) for i,(a,b,p) in enumerate(e) if a!=b and len(p)<L and ((d[a]==1)!=(d[b]==1))]
        if not bad: return sk,n,e
        a,b,p=e[min(bad)[1]]; end=p if d[a]==1 else p[::-1]
        for q in end[1:-1]: sk[q]=0
        sk=skeletonize(sk>0).astype(np.uint8)
def glyph(name,L=45):
    im,x0=bitmap(name); im=cv2.GaussianBlur(im.astype(np.float32),(0,0),3)>.5
    sk=skeletonize(im).astype(np.uint8); sk,n,e=prune(sk,L)
    f=lambda p:(p[1]+x0,TOP-p[0])
    return [f(p) for p in n],[(a,b,[f(q) for q in p]) for a,b,p in e]

# ── how the pen walks through each letter ──
R={ # letter: strokes as node walks; a node twice in a row = the loop there; 'L' = the long way round between two nodes
'ก':'2 0 1','ข':'0 0 1','ฃ':'1 1 0 2 0 3','ค':'0 0 1 3 1 2','ฅ':'0 0 1 3 1 2','ฆ':'1 1 0 5 0 2 3 L2 3 4 6','ง':'0 0 1','จ':'0 0 1',
'ฉ':'1 1 2 0 L2 0 3','ช':'0 0 1 2','ซ':'2 2 0 4 0 1 3','ฌ':'1 1 0 2 L0 2 3 4','ญ':'0 0 2/1 1 3','ฎ':'0 0 1 1 2','ฏ':'0 0 3 12 12 4','ฐ':'1 1 0 7/0 6/4 4 5 23 23 8',
'ฑ':'2 2 0 4 0 1 5 1 3','ฒ':'1 1 0 2 L0 2 3 4','ณ':'1 1 2 0 L2 0 3','ด':'0 0 1','ต':'0 0 1','ถ':'0 0 1','ท':'01 01 3 01 2','ธ':'0 1','น':'0 0 2 1 L2 1 3',
'บ':'0 0 1 2','ป':'0 0 1 2','ผ':'0 0 1 3 1 2','ฝ':'0 0 1 3 1 2','พ':'1 1 0 2','ฟ':'1 1 0 2','ภ':'0 0 1','ม':'0 0 1 2 L1 2 3 4','ย':'0 0 1 3 1 2','ร':'0 0 1','ฤ':'0 0 1','ล':'1 1 0 3 0 2','ฦ':'0 0 1','ว':'0 0 1',
'ศ':'1 1 2 5 2 0 4/0 3','ษ':'0 0 3 1 4/2 2 1 5','ส':'2 2 1 5 1 0 4/0 3','ห':'1 1 3 5 3 0 2 L0 2 4','ฬ':'1 1 2 3 0 4','อ':'0 0 1','ฮ':'1 1 0 3/0 2'}
def rs(p,step=6):
    p=np.array(p,float); d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; n=max(2,int(d[-1]/step)+1); t=np.linspace(0,d[-1],n); return np.c_[np.interp(t,d,p[:,0]),np.interp(t,d,p[:,1])]
def smooth(p,s=3.0):
    # keep both ends where they are
    p=rs(p); k=int(s*3); q=np.r_[2*p[:1]-p[1:k+1][::-1],p,2*p[-1:]-p[-k-1:-1][::-1]] if len(p)>k+1 else p
    if len(p)<=k+1: return p
    w=np.exp(-np.arange(-k,k+1)**2/(2*s*s)); w/=w.sum(); return np.c_[np.convolve(q[:,0],w,'valid'),np.convolve(q[:,1],w,'valid')]
def rdp(p,e=2.2):
    if len(p)<3: return p
    a,b=p[0],p[-1]; v=b-a; L=np.hypot(*v)
    d=np.abs(v[0]*(p[:,1]-a[1])-v[1]*(p[:,0]-a[0]))/L if L>1e-6 else np.hypot(*(p-a).T)
    i=int(d.argmax())
    return np.vstack([rdp(p[:i+1],e)[:-1],rdp(p[i:],e)]) if d[i]>e else np.array([a,b])
def tan(p,end=False,far=45):
    p=rs(p,3); p=p[::-1] if end else p; k=min(len(p)-1,far//3); v=p[k]-p[0]; v=v/(np.hypot(*v)+1e-9); return -v if end else v
def walk(nodes,edges,rec):
    # nodes that nearly touch are written "12": the pen goes from one to the other without a line between them
    E=[(a,b,np.array(p)) for a,b,p in edges]
    out=[]
    for st in rec.split('/'):
        tk=st.split(); segs=[]
        ids=[[int(c) for c in t.lstrip('L')] for t in tk]
        for i in range(1,len(tk)):
            A,B=ids[i-1],ids[i]; far=tk[i][0]=='L'; loop=A==B
            c=[(p if a in A else p[::-1]) if not loop else p for a,b,p in E if ((a in A and b in A) if loop else ((a in A and b in B) or (b in A and a in B)))]
            c=[x for x in c if len(x)>3 or not loop]
            assert c,(rec,tk[i-1],tk[i]); c.sort(key=len); segs.append(['loop' if loop else 'far' if far else 'line',c[-1] if loop or far else c[0]])
        for i,s in enumerate(segs):
            if s[0]!='loop': continue
            p=s[1]; nxt=segs[i+1][1] if i+1<len(segs) else None; prv=segs[i-1][1] if i else None
            def cost(q): return (-np.dot(tan(q,True),tan(nxt)) if nxt is not None else 0)+(-np.dot(tan(prv,True),tan(q)) if prv is not None else 0)
            s[1]=min((p,p[::-1]),key=cost)
        out.append(np.vstack([s[1] for s in segs]))
    return out
def letters(recs,L=45):
    r={}
    for ch,rec in recs.items():
        nm=cmap[ord(ch)] if len(ch)==1 else ch
        n,e=glyph(nm,L); r[ch]=[rdp(smooth(s)) for s in walk(n,e,rec)]
    return r
V={'ะ':'0 0 2/1 1 3','ั':'0 0 1','า':'0 1','เ':'0 0 1','แ':'0 0 2/1 1 3','โ':'0 0 1','ใ':'0 0 1','ไ':'0 0 1','ๅ':'0 1','ๆ':'0 0 1','็':'0 0 1','่':'1 0','้':'0 0 1 2','๊':'0 0 1','๋':'0 1 3/2 1 4','์':'0 0 1','ุ':'0 0 1','ู':'0 0 1','ฯ':'1 1 0 2 0 3',
'๑':'0 0 1','๒':'0 0 1','๓':'1 1 0 3 0 2','๔':'0 0 1 2','๕':'2 2 3 1 0 L1 0 4','๖':'0 0 1','๗':'1 1 0 2','๘':'0 0 1 2','๙':'2 2 1 4 1 0 3','uni0E0E.short':None,'uni0E0F.short':None}
def ring(nm,start,cw):
    n,e=glyph(nm,45); p=max((np.array(q) for a,b,q in e),key=len); p=p[:-1] if np.allclose(p[0],p[-1]) else p
    i=start(p); p=np.vstack([p[i:],p[:i+1]]); area=np.sum(p[:-1,0]*p[1:,1]-p[1:,0]*p[:-1,1]); 
    if (area<0)!=cw: p=p[::-1]
    return p

# ── marks and vowels, and where they sit ──
import uharfbuzz as hb
from english_letters import G as EN
G=letters(R); G.update(letters({k:r for k,r in V.items() if r}))
G['ฎ.s']=letters({'uni0E0E.short':'0 0 1 1 2'})['uni0E0E.short']; G['ฏ.s']=letters({'uni0E0F.short':'0 0 3 12 12 4'})['uni0E0F.short']
G['ฬ.s']=letters({'uni0E2C.short':'1 1 2 0 3'})['uni0E2C.short'] if True else None; G['ญ.s']=G['ญ'][:1]; G['ฐ.s']=G['ฐ'][:2]
left=lambda p:int(np.argmin(p[:,0]*1.0+p[:,1]*.5)); top=lambda p:int(np.argmax(p[:,1]))
sm=lambda p,c=3:rdp(smooth(p,c))
arc=ring('uni0E34',left,True)
def ext(nm): im,x0=bitmap(nm); ys,xs=np.nonzero(im); return xs.min()+x0,xs.max()+x0,TOP-ys.max(),TOP-ys.min()
def bend(p):  # corners stay sharp: smooth the arc and the base apart
    i=int(np.argmax(p[:,0]-p[:,1]*.2)); return np.vstack([rdp(smooth(p[:i+1]))[:-1],rdp(p[i:])])
a34=ext('uni0E34'); G['ิ']=[bend(arc)]
def over(nm):
    e=ext(nm); n,ed=glyph(nm,18); al=np.vstack([np.array(q) for a,b,q in ed]); return e,n,ed,al
w=36
for nm,ch in (('uni0E35','ี'),('uni0E37','ื'),('uni0E36','ึ')):
    e,n,ed,al=over(nm); s=G['ิ'][0].copy(); L0=al[:,0].min(); base=al[:,1].min()
    if ch=='ึ':
        loops=[np.array(q) for a,b,q in ed if len(q)>60]; c=max(loops,key=lambda q:q[:,0].max()); right=[p for p in n][0][0]; circ=np.vstack([c,[c[-1]*.5+c[0]*.5]]); r=(c[:,0].max()-right)/2
        rr=(al[:,0].max()-right)/2+8; cx,cy=al[:,0].max()-rr,(c[:,1].max()+c[:,1].min())/2
        k=(right-L0)/np.ptp(s[:,0]); s=np.c_[(s[:,0]-s[:,0].min())*k+L0,s[:,1]-s[:,1].min()+base]; t=np.radians(np.arange(180,-181,-15)); G[ch]=[s,np.c_[cx+rr*np.cos(t),cy+rr*np.sin(t)]]
    else:
        k=np.ptp(al[:,0])/np.ptp(s[:,0]); s=np.c_[(s[:,0]-s[:,0].min())*k+L0,s[:,1]-s[:,1].min()+base]; x=al[:,0].max(); y=al[:,1].max(); G[ch]=[s]
        if ch=='ื':
            x2=[p for p in n if p[1]>base+100 and p[0]<x-40]; x2=max(x2,key=lambda p:p[1])[0]; G[ch].append(np.array([(x2,y),(x2,base+95)]))
        G[ch].append(np.array([(x,y),(x,base)]))
G['ํ']=[sm(ring('uni0E4D',left,True))]; G['๐']=[sm(ring('uni0E50',top,False))]
# smaller and narrower marks, by size
gp=font['GPOS'].table; order=font.getGlyphOrder()
for ch in 'ิีึืั็์่้๊๋ํ':
    nm=cmap[ord(ch)]
    for suf,t in (('.narrow','.n'),('.small','.m')):
        if nm+suf in order:
            a,b=ext(nm),ext(nm+suf); f=lambda s:np.c_[(s[:,0]-a[0])*(b[1]-b[0])/(a[1]-a[0])+b[0],(s[:,1]-a[2])*(b[3]-b[2])/(a[3]-a[2])+b[2]]; G[ch+t]=[f(s) for s in G[ch]]
# where marks sit
hmtx=font['hmtx']; inv={v:chr(k) for k,v in cmap.items()}
def short(nm):
    b,_,s=nm.partition('.'); return inv[b]+{'':'','narrow':'.n','small':'.m','less':'.s','short':'.s'}[s] if b in inv else None
mb=[getattr(s,'ExtSubTable',s) for s in gp.LookupList.Lookup[3].SubTable]; marks={}; bases={}
for st in mb:
    for g,r in zip(st.MarkCoverage.glyphs,st.MarkArray.MarkRecord): marks[g]=(r.Class,r.MarkAnchor.XCoordinate,r.MarkAnchor.YCoordinate)
    for g,r in zip(st.BaseCoverage.glyphs,st.BaseArray.BaseRecord): bases[g]=[(a.XCoordinate,a.YCoordinate) if a else None for a in r.BaseAnchor]
mm={}; mk1={}
for li in (4,5):
    for st in gp.LookupList.Lookup[li].SubTable:
        st=getattr(st,'ExtSubTable',st)
        for g,r in zip(st.Mark1Coverage.glyphs,st.Mark1Array.MarkRecord): mk1[(li,g)]=(r.Class,r.MarkAnchor.XCoordinate,r.MarkAnchor.YCoordinate)
        for g,r in zip(st.Mark2Coverage.glyphs,st.Mark2Array.Mark2Record): mm[(li,g)]=[(a.XCoordinate,a.YCoordinate) if a else None for a in r.Mark2Anchor]
# ── the data file ──
def num(v): return str(int(round(v)))
def enc(ss): return ';'.join(' '.join(num(v) for p in s for v in p) for s in ss)
adv=lambda ch:hmtx[cmap[ord(ch[0])]][0] if len(ch)==1 else 0
blob=hb.Blob.from_file_path(TTF); HF=hb.Font(hb.Face(blob))
def shape(t):
    b=hb.Buffer(); b.add_str(t); b.guess_segment_properties(); hb.shape(HF,b,{'kern':False}); x=0; o=[]
    for i,p in zip(b.glyph_infos,b.glyph_positions): o.append((order[i.codepoint],x+p.x_offset,p.y_offset)); x+=p.x_advance
    return o,x
glyphs={}
for ch,s in G.items():
    glyphs[ch]=(adv(ch) if ch[0] not in 'ิีึืั็์่้๊๋ํุู' else 0, enc(s))
CONS=[chr(i) for i in range(0xe01,0xe2f)]
base={}
for ch in CONS+['ฎ.s','ฏ.s','ญ.s','ฐ.s','ฬ.s']:
    nm=cmap[ord(ch[0])] if len(ch)==1 else {'ฎ.s':'uni0E0E.short','ฏ.s':'uni0E0F.short','ญ.s':'uni0E0D.less','ฐ.s':'uni0E10.less','ฬ.s':'uni0E2C.short'}[ch]
    a=bases.get(nm)
    if a: base[ch]=[a[2][0],a[0][0],a[0][1]]
    if len(ch)>1: glyphs[ch]=(hmtx[nm][0],glyphs[ch][1])
mark={short(k):v[1:] for k,v in marks.items() if short(k) and short(k)[0] in 'ิีึืั็์่้๊๋ํุู'}
on={short(k[1]):v[0] for k,v in mm.items() if k[0]==5 and short(k[1])}
tall=[c for c in CONS if shape(c+'ี')[0][-1][0].endswith('.narrow')]
less={c[0]:c for c in ('ฎ.s','ฏ.s','ญ.s','ฐ.s')}
th={'g':{k:f'{a}|{s}' for k,(a,s) in glyphs.items()},'base':{k:' '.join(map(num,v)) for k,v in base.items()},'mark':{k:' '.join(map(num,v)) for k,v in mark.items()},'on':{k:' '.join(map(num,v)) for k,v in on.items()},
 'above':'ิีึืั็ํ','tone':'่้๊๋์','below':'ุู','tall':''.join(tall),'less':less,'lessUp':{'ฬ':'ฬ.s'},'split':{'ำ':['ํ','า']},'lines':{'top':531,'base':27,'up':1000,'down':-250}}
en={'g':{k:f"{a}|{enc([rdp(x,3) if len(x)>2 else x for x in s])}" for k,(a,s) in EN.items()},'lines':{'top':1000,'mid':500,'base':0,'down':-500}}
head='''/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* How every letter is written: the path of the pen, stroke by stroke, in the order and direction it is drawn. Made by
 * tools/letters/make_strokes.py. The Thai paths are the middle lines of IBM Plex Sans Thai Looped (SIL Open Font
 * License, fonts/OFL-IBM-Plex-Sans-Thai-Looped.txt, which covers those paths too); the English print letters were drawn for this course.
 * g: letter = width | strokes, each a list of x y. The other lists say where Thai marks sit (js/hand.js). */
'''
open(ROOT+'/js/data/strokes.js','w',encoding='utf8').write(head+'(function (g) {\n  "use strict";\n  g.STROKES = '+json.dumps({'th':th,'en':en},ensure_ascii=False,separators=(',',':')).replace('"g":{','\n    "g":{').replace(',"base":{',',\n    "base":{')+';\n})(typeof window !== "undefined" ? window : globalThis);\n')
print('js/data/strokes.js', os.path.getsize(ROOT+'/js/data/strokes.js'), 'bytes')
