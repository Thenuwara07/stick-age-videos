const W=1080,H=1920,K='#1d1a26',O='#ff8a1f',Y='#ffd23f',C='#fff4dc',BR='#5c3219',HD='#b5652b',RD='#ff5a4a',GR='#7be08a',BL='#4aa8ff';
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
const S=Math.sin,PI=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=v=>{v=cl(v);return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t,pop=v=>v<=0?0:v>=1?1:1+2.7*Math.pow(v-1,3)+1.7*Math.pow(v-1,2);
const L=(p,w,s)=>{x.lineWidth=w;x.strokeStyle=s;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const D=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,Math.max(r,0),0,7);x.fill()};
const E=(a,b,r,q,f,t=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,Math.max(r,0),Math.max(q,0),t,0,7);x.fill()};
const F=(p,f)=>{x.fillStyle=f;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)x.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);x.fill()};
const RR=(a,b,w,h,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const ARC=(a,b,r,s,e,w,c)=>{x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.beginPath();x.arc(a,b,Math.max(r,0),s,e);x.stroke()};
const at=(a,b,s,f,fx=1,r=0)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s*fx,s);f();x.restore()};
const al=(a,f)=>{const o=x.globalAlpha;x.globalAlpha=o*cl(a);f();x.globalAlpha=o};
const limb=(ax,ay,bx,by,l,bend,w,c)=>{let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1,m=2*l-.5;if(d>m){dx*=m/d;dy*=m/d;d=m;bx=ax+dx;by=ay+dy}const h=Math.sqrt(l*l-d*d/4)*bend;L([[ax,ay],[ax+dx/2-dy/d*h,ay+dy/2+dx/d*h],[bx,by]],w,c)};
const sky=(a,b,c)=>{const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,a);g.addColorStop(.7,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(-200,-200,W+400,H+400)};
const hill=(y,amp,off,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(-100,H+100);for(let i=-100;i<=W+100;i+=20)x.lineTo(i,y+amp*S((i+off)/210)+amp*.5*S((i+off)/97));x.lineTo(W+100,H+100);x.fill()};
const ground=(y,c)=>{x.fillStyle=c;x.fillRect(-200,y,W+400,H)};
const stars=(t,n=70,m=1000)=>{for(let i=0;i<n;i++)D((i*379)%W,(i*i*37)%m,1.5+i%3+S(t*3+i)*.6,'#fff4dcaa')};
const glow=(a,b,r,c)=>{const g=x.createRadialGradient(a,b,10,a,b,r);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const flame=(t)=>{const w=S(t*11)*7;F([0,0,-60,-20,-38,-75,-28,-55,-20,-60,-25,-110,12+w,-150+S(t*17)*9,12,-105,32,-85,38,-70,38+w*.5,-90,62,-25,0,0],O);F([2,-2,-32,-15,-16,-52,-6,-45,w*.5,-90,14,-55,22,-45,34,-14,2,-2],Y)};
const fire=(a,b,s,t)=>{L([[a-38*s,b+9*s],[a+38*s,b-4*s]],12*s,BR);L([[a-38*s,b-4*s],[a+38*s,b+9*s]],12*s,BR);at(a,b,s,()=>flame(t));for(let i=0;i<8;i++){const q=(t*.7+i/8)%1;al(1-q,()=>D(a+S(i*3+q*6)*30*s,b-60*s-q*190*s,(7*(1-q)+2)*s*.5,Y))}};
const snow=(t,n=70)=>{for(let i=0;i<n;i++){const q=(t*(.12+i%5*.03)+i*.137)%1;D(((i*197+t*60)%1200)-60+S(t+i)*20,q*2000-40,3+i%4,'#ffffffcc')}};
const burst=(a,b,r,c,n=12,rot=0)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<n*2;i++){const q=rot+i*PI/n,R=i%2?r*.55:r;x.lineTo(a+Math.cos(q)*R,b+S(q)*R)}x.fill()};
const heart=(a,b,s,c)=>at(a,b,s,()=>{x.fillStyle=c;x.beginPath();x.moveTo(0,32);x.bezierCurveTo(-60,-8,-32,-48,0,-18);x.bezierCurveTo(32,-48,60,-8,0,32);x.fill()});
const txt=(s,a,b,z,f=C,sc=1,rot=0)=>{x.save();x.translate(a,b);x.rotate(rot);x.scale(sc,sc);x.font=`900 ${z}px Poppins`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=z*.24;x.strokeStyle=K;x.strokeText(s,0,0);x.fillStyle=f;x.fillText(s,0,0);x.restore()};
/* guy: one rig, many characters. hair: spike|short|long|bun ; body: hide|hoodie ; bw = torso width factor ; w = limb width */
const guy=(o={})=>{o=Object.assign({hy:-62,lf:[-24,0],rf:[24,0],lh:[-40,-70],rh:[40,-70],mood:'flat',lean:0,look:0,skin:C,lb:1,rb:-1,kb:-1,hw:0,w:11,bw:1,col:HD,body:'hide',hair:'spike',hc:K,brow:0,nose:0,beard:0,patch:0,stump:0,hr:1,blink:0,al:33},o);
if(o.stump){o.rh=[-o.lh[0],o.lh[1]];o.rb=-o.lb}
const w=o.w,sx=o.lean,sy=o.hy-52,B=o.bw,leg=o.body=='hoodie'?'#3a4a6b':K,arm=o.body=='hoodie'?o.col:K;
limb(-4*B,o.hy,...o.lf,34,o.kb,w,leg);limb(4*B,o.hy,...o.rf,34,o.kb,w,leg);
if(o.body=='hoodie'){L([[o.lf[0]-3,o.lf[1]],[o.lf[0]+8,o.lf[1]]],w+3,'#fff');L([[o.rf[0]-3,o.rf[1]],[o.rf[0]+8,o.rf[1]]],w+3,'#fff')}
if(!o.stump){limb(sx-32*(B-1),sy,...o.lh,o.al,o.lb,w,arm);if(o.body=='hoodie')D(...hand(sx-32*(B-1),sy,o.lh,o.al),w*.55,o.skin)}
x.save();x.translate(0,o.hy+62);
if(o.body=='hoodie'){x.fillStyle=o.col;x.beginPath();x.moveTo(-20*B+sx,-118);x.quadraticCurveTo(sx,-128,20*B+sx,-118);x.lineTo(24*B,-54);x.quadraticCurveTo(0,-46,-24*B,-54);x.fill();L([[sx-5,-114],[sx-6,-98]],3,'#fff');L([[sx+5,-114],[sx+6,-98]],3,'#fff')}
else F([-22*B+sx,-116,sx,-124,22*B+sx,-116,28*B,-80,32*B,-52,14*B,-62,8*B,-46,-2,-60,-12*B,-46,-24*B,-62,-32*B,-50,-28*B,-80,-22*B+sx,-116],o.col);x.restore();
if(o.stump){const q=sx-32*(B-1);L([[q,sy],[q-18,sy+20]],w,K);D(q-19,sy+22,w*.8,'#f3e6cf');L([[q-26,sy+24],[q-12,sy+20]],2.5,'#b9a88a')}
{limb(sx+32*(B-1),sy,...o.rh,o.al,o.rb,w,arm);if(o.body=='hoodie')D(...hand(sx+32*(B-1),sy,o.rh,o.al),w*.55,o.skin)}
const X=sx*1.35,V=sy-38*(.5+.5*o.hr),q=o.hr;x.save();x.translate(X,V);x.scale(q,q);
const l=o.look*6;
if(o.hair=='long'){F([-34,-8,-44,30,-34,52,-10,44,0,20,10,44,34,52,44,30,34,-8,0,-60,-34,-8],o.hc)}
if(o.hair=='bun')D(-4,-40,14,o.hc);
if(o.hair=='wild'){x.fillStyle=o.hc;x.beginPath();for(let i=0;i<=22;i++){const a=PI*.86+i*PI*1.28/22,R=i%2?37:49+(i*7)%5;x.lineTo(Math.cos(a)*R,S(a)*R)}x.fill()}
if(o.hair=='spike')for(let i=-3;i<4;i++)L([[i*8,-26],[i*13+o.hw,-46+Math.abs(i)*5]],7,o.hc);
D(0,0,31,K);D(0,0,24,o.skin);
if(o.hair=='wild'){x.save();x.beginPath();x.arc(0,0,31,PI*1.1,PI*1.9);x.lineTo(16,-15);x.lineTo(8,-19);x.lineTo(0,-14);x.lineTo(-8,-19);x.lineTo(-16,-15);x.fillStyle=o.hc;x.fill();x.restore()}
if(o.hair=='short'||o.hair=='bun'||o.hair=='long'){x.save();x.beginPath();x.arc(0,0,31,PI*1.02,PI*1.98);x.quadraticCurveTo(10,-20,0,-13);x.quadraticCurveTo(-14,-16,-31,-2);x.fillStyle=o.hc;x.fill();x.restore()}
if(o.beard){F([-23,10,-22,26,-12,30,-8,38,-3,33,2,42,6,33,12,37,14,29,22,26,23,10,12,19,0,17,-12,19,-23,10],o.hc)}
const ey=o.brow?1:-3;
if(o.blink||o.mood=='sleep'){L([[-13+l,ey],[-5+l,ey]],3.5,K);if(!o.patch)L([[5+l,ey],[13+l,ey]],3.5,K)}
else if(o.mood=='love'){heart(-9+l,ey,.17,RD);heart(10+l,ey,.17,RD)}
else if(o.mood=='dead'){[[-9],[9]].forEach(([a])=>{L([[a-4,ey-4],[a+4,ey+4]],3,K);L([[a+4,ey-4],[a-4,ey+4]],3,K)})}
else{const big=o.mood=='scared';if(big){D(-9+l,ey,7.5,'#fff');if(!o.patch)D(9+l,ey,7.5,'#fff')}D(-9+l*1.3,ey,3.6,K);if(!o.patch)D(9+l*1.3,ey,3.6,K)}
if(o.patch){L([[-28,-14],[28,-2]],4,'#7a4526');E(10+l*.5,ey,9,8,'#7a4526')}
if(o.brow){L([[-19+l*.6,-9],[-3+l*.6,-7]],7,o.hc=='#ddd'?'#bbb':'#8a4a1e');L([[19+l*.6,-9],[3+l*.6,-7]],7,o.hc=='#ddd'?'#bbb':'#8a4a1e')}
if(o.nose)E(l,7,6,5,'#e8c79a');
const my=o.nose?15:11,mc=o.beard?C:K;
if(o.mood=='scared')E(l,12,6,7,K);else if(o.mood=='happy'||o.mood=='love')ARC(l,my-6,9,.2,2.94,4,mc);else if(o.mood=='laugh'){x.fillStyle='#7a1f1f';x.beginPath();x.arc(l,my-5,11,0,PI);x.fill()}else if(o.mood=='sad')ARC(l,my+7,8,PI+.4,PI*2-.4,3.5,mc);else if(o.mood=='angry'){if(!o.brow){L([[-17+l,-13],[-5+l,-9]],4,K);L([[17+l,-13],[5+l,-9]],4,K)}L([[-8+l,my],[8+l,my]],3.5,mc)}else if(o.mood=='whistle')D(l+4,my,4,K);else L([[-7+l,my],[8+l,my]],3.5,mc);
x.restore()};
const hand=(ax,ay,[bx,by],l)=>{let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1,m=2*l-.5;return d>m?[ax+dx*m/d,ay+dy*m/d]:[bx,by]};
const lion=(t,roar=0,run=0)=>{const A='#d9a24a',B='#a8702b',r=t*15;const p=q=>run?S(r+q)*48:0;
[[-78,0],[60,.7]].forEach(([a,q])=>limb(a+12,-68,a+12+p(q+2.2),-4,40,a<0?1:-1,20,B));L([[-95,-88],[-135,-70+S(t*4)*14],[-160,-100+S(t*4+1)*20]],12,A);D(-162,-102+S(t*4+1)*20,11,B);E(-10,-88,102,40,A);[[-80,1.4],[60,2.1]].forEach(([a,q])=>limb(a,-68,a+p(q+2.2),-4,40,a<0?1:-1,22,A));
at(110,-126,1,()=>{burst(0,0,72,B,11,S(t*3)*.05);D(4,2,44,A);D(-22,-36,13,A);D(26,-38,13,A);E(26,14,24,18,'#f0cf98');D(36,4,7,K);if(roar){L([[-6,-16],[12,-8]],6,K);D(6,-6,5,K);E(24,32,20,12+roar*14,'#7a1f1f');F([12,22,14,38,18,42,22,30,22,22,16,22,12,22],'#fff');F([32,22,33,38,37,40,40,30,40,20,36,22,32,22],'#fff')}else{D(4,-8,5,K);L([[16,26],[36,24]],4,K)}})};
/* HUD + captions + camera are driven by EP (episode) */
let EP=null;const setEP=e=>{EP=e};
const capY=505;
window.draw=t=>{const sc=EP.scenes;let i=0;while(i<sc.length-1&&t>=sc[i+1].t0)i++;const s=sc[i],u=t-s.t0,d=(i<sc.length-1?sc[i+1].t0:EP.dur)-s.t0;
x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;const cam=s.cam?s.cam(u,d):{};let z=(cam.z||1)*(1+.045*u/d)+.07*(1-ez(u/.16)),sh=cam.shake||0;x.translate(540+S(t*91)*sh,1200+S(t*77)*sh);x.scale(z,z);x.translate(-(cam.x||540),-(cam.y||1200));s.f(u,d,t);x.setTransform(1,0,0,1,0,0);
if(s.flash&&u<.14){x.fillStyle='#ffffff'+Math.round(200*(1-u/.14)).toString(16).padStart(2,'0');x.fillRect(0,0,W,H)}
if(EP.hud)EP.hud(t);
const c=EP.caps.find(c=>t>=c.a&&t<c.b);if(c&&!(s.nocap)){const n=c.s.length,zz=n>19?74:n>16?86:n>13?100:n>10?114:136;txt(c.s,540,capY,zz,c.hi?Y:'#fff',.82+.18*pop((t-c.a)/.13))}
if(EP.over)EP.over(t);
return cv.toDataURL('image/jpeg',.93)};
