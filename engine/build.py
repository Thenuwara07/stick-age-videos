"""python3 engine/build.py episodes/NNN [frames t1 t2 ...]  -> episodes/NNN/out.mp4
Episode folder holds ep.json (lines, gaps, sfx, title...) and ep.js (scenes). Voice model: VOICE_DIR with k.onnx, v.bin (kokoro)."""
import sys,json,os,re,subprocess,base64,hashlib
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
R=48000;here=os.path.dirname(os.path.abspath(__file__));ep=sys.argv[1];J=json.load(open(f'{ep}/ep.json'));VD=os.environ.get('VOICE_DIR','/home/claude/short1');W='/tmp/ep_'+os.path.basename(ep.rstrip('/'));os.makedirs(W,exist_ok=True)
k=None;voice=[];t=J.get('lead',.08);caps=[];lines=[]
for n,l in enumerate(J['lines']):
    f=f"{W}/{hashlib.md5((l['say']+J['voice']+str(J['speed'])).encode()).hexdigest()}.wav"
    if not os.path.exists(f):
        if k is None:
            from kokoro_onnx import Kokoro
            k=Kokoro(f'{VD}/k.onnx',f'{VD}/v.bin')
        a,sr=k.create(l['say'],voice=J['voice'],speed=J['speed'],lang='en-us');sf.write(f,a,sr)
    a,sr=sf.read(f);e=np.where(np.abs(a)>.012)[0];a=a[max(e[0]-300,0):e[-1]+900];d=len(a)/sr
    voice.append((t,resample_poly(a,2,1)));lines.append(dict(t=round(t,3),d=round(d,3)))
    parts=l['cap'].split('|');wt=[len(re.sub(r'[^\w]','',p))+2.5 for p in parts];q=t
    for p,w in zip(parts,wt):
        dd=d*w/sum(wt);hi=p.startswith('*');caps.append(dict(a=round(q,3),b=round(q+dd,3),s=p.lstrip('*').upper(),hi=hi));q+=dd
    caps[-1]['b']=round(caps[-1]['b']+min(l.get('gap',.18),.5),3)
    t+=d+l.get('gap',.18)
caps[0]['a']=0
dur=round(t+J.get('tail',.5),2);N=int(dur*R);rng=np.random.default_rng(7);m=np.zeros(N);v=np.zeros(N)
T=dict(dur=dur,lines=lines,caps=caps);json.dump(T,open(f'{W}/time.json','w'));print('dur',dur,[(i,l['t']) for i,l in enumerate(lines)])
def add(b,a,t,g=1):
    i=int(t*R)
    if 0<=i<N:a=a[:N-i];b[i:i+len(a)]+=a*g
def flt(a,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=R,output='sos'),a)
tt=lambda d:np.arange(int(d*R))/R
nz=lambda d:rng.normal(size=int(d*R))
def drum(f=70,d=.35):t=tt(d);return np.sin(2*np.pi*(f*t+45*(1-np.exp(-t*28))/28))*np.exp(-t*11)+flt(nz(d),300,2500)[:len(t)]*np.exp(-t*70)*.5
def growl(d,f=46):t=tt(d);p=2*np.pi*np.cumsum(f+7*np.sin(9*t)+rng.normal(size=len(t)))/R;return (np.tanh(3*np.sin(p)*(1+.6*np.sin(2*np.pi*23*t)))+flt(nz(d),120,1100)[:len(t)]*1.4)*np.sin(np.pi*t/d)**.6
def pluck(f,d=.5):t=tt(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*7)
def bark(f=330,d=.16):t=tt(d);return np.tanh(3*np.sin(2*np.pi*np.cumsum(f*(1+.9*np.exp(-((t-.04)/.03)**2)))/R))*np.exp(-t*16)*.8+flt(nz(d),500,3000)[:len(t)]*np.exp(-t*22)*.7
FX={'bark':lambda:np.concatenate([bark(),np.zeros(int(.09*R)),bark(360)]),'yip':lambda:bark(620,.12),'squeak':lambda:np.sin(2*np.pi*(1500*tt(.2)+2600*np.sin(np.pi*tt(.2)/.2)*.02))*np.hanning(int(.2*R))*.5,'whoosh':lambda:flt(nz(.35),400,4000)*np.hanning(int(.35*R))*.8,'pop':lambda:np.sin(2*np.pi*(480*tt(.12)+1900*tt(.12)**2))*np.exp(-tt(.12)*22)*.9,'boom':lambda:drum(42,.7)*1.8+flt(nz(.7),60,500)*np.exp(-tt(.7)*6)*.7,'hit':lambda:drum(90,.3)*1.4+flt(nz(.3),500,5000)*np.exp(-tt(.3)*26)*1.1,'ding':lambda:pluck(1047,.9)*.55+pluck(1568,.9)*.35,'buzz':lambda:np.sign(np.sin(2*np.pi*120*tt(.28)))*np.exp(-tt(.28)*7)*.35,'roar':lambda:growl(1.3)*.9,'heart':lambda:np.concatenate([drum(50,.22),drum(44,.3)])*1.2,'shimmer':lambda:sum(np.pad(pluck(f,.9),(int(i*.07*R),int((6-i)*.07*R)))for i,f in enumerate([523,659,784,1047,1319,1568]))*.28,'wind':lambda:flt(nz(3.4),200,700)*np.hanning(int(3.4*R))*.4,'slide':lambda:np.sin(2*np.pi*(900*tt(.45)-800*tt(.45)**2))*np.exp(-tt(.45)*4)*.4,'whistle':lambda:np.sin(2*np.pi*np.cumsum(np.interp(tt(.9),[0,.2,.35,.5,.7,.9],[1300,1700,1500,1900,1600,1300]))/R)*np.hanning(int(.9*R))*.3,'crackle':lambda:sum(np.pad(flt(nz(.012),1500,8000)*np.exp(-np.arange(int(.012*R))/90),(int(s*R),int(3.4*R)-int(s*R)-int(.012*R)))*g for s,g in zip(rng.uniform(0,3.3,45),rng.uniform(.2,.9,45)))}
for s in J['sfx']:
    L=lines[s[0]];add(m,FX[s[2]](),L['t']+s[1],(s[3] if len(s)>3 else 1)*.2)
for a,b,st in J['music']:
    s=lines[a]['t']-.1 if a else 0;e=lines[b]['t']-.1 if b<len(lines) else dur-.3;q=max(s,0);n=0
    while q<e:
        if st=='chase':add(m,drum(78 if n%2 else 66),q,.22);add(m,drum(120,.2),q+.17,.1);step=.34
        elif st=='sneak':
            add(m,pluck([165,196,220,196,165,147,165,131][n%8]),q,.075);
            if n%4==0:add(m,drum(60),q,.14)
            step=.25
        elif st=='dark':add(m,drum(46,.5),q,.24);add(m,drum(42,.4),q+.26,.15);step=.95
        elif st=='warm':
            f=[[262,330,392],[220,262,330],[175,220,262],[196,247,294]][(n//4)%4];add(m,pluck(f[n%3],.8),q,.075)
            if n%4==0:add(m,drum(62),q,.12)
            step=.27
        q+=step;n+=1
for s,a in voice:a=a/np.sqrt(np.mean(a**2))*.13;add(v,a,s)
e=np.convolve(np.abs(v),np.ones(4800)/4800,'same');o=np.tanh((v+m*(1-.45*np.clip(e/.05,0,1)))*1.3);o[-3600:]*=np.linspace(1,0,3600);sf.write(f'{W}/mix.wav',np.stack([o,o],1),R)
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();g=b.new_page();g.set_content("<style>@font-face{font-family:Poppins;font-weight:900;src:local('Poppins Bold')}</style><p style='font:900 20px Poppins'>a</p>")
    err=[];g.on('pageerror',lambda e:err.append(str(e)));g.add_script_tag(content=open(f'{here}/lib.js').read()+f'\nconst TM={json.dumps(T)};\n'+open(f'{ep}/ep.js').read());g.evaluate("document.fonts.load('900 80px Poppins')");g.wait_for_timeout(300)
    if err:sys.exit('JS '+str(err))
    fr=lambda t:base64.b64decode(g.evaluate(f"draw({t})").split(',')[1])
    if len(sys.argv)>2:
        ts=sys.argv[3:]
        for i,t in enumerate(ts):open(f'{W}/f{i:02}.jpg','wb').write(fr(t))
        subprocess.run(f"cd {W} && montage {' '.join(f'f{i:02}.jpg' for i in range(len(ts)))} -resize 360x -tile 6x -geometry +4+4 sheet.jpg",shell=True)
    else:
        q=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -i {W}/mix.wav -vf scale=out_range=tv:out_color_matrix=bt709 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart {W}/tmp.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(int(dur*30)):q.stdin.write(fr(i/30))
        q.stdin.close();assert q.wait()==0;os.replace(f'{W}/tmp.mp4',f'{ep}/out.mp4');print('rendered',dur)
