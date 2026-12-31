const T=TM.lines.map(l=>l.t);
/* canid: faces right, feet at y=0. k: 0 = wolf .. 1 = small round dog */
const can=(o={})=>{o=Object.assign({k:0,c:'#7d8494',d:'#5a6070',b:'#d5dae2',mood:'flat',run:0,wag:0,t:0,look:0,flop:0,low:0,jumper:0,sit:0},o);
const k=o.k,lg=mix(74,30,k),bl=mix(92,74,k),bh=mix(38,42,k),y=-lg-18+o.low,r=o.t*16,p=q=>o.run?S(r+q)*44:0,lw=mix(17,17,k);
[[-bl+26,0,1],[bl-24,.8,-1]].forEach(([a,q,b])=>limb(a+12,y+6,a+14+p(q+2.4),-3,mix(44,20,k),b,lw,o.d));
const w=S(o.t*(o.wag?22:3))*(o.wag?20:5);
if(o.flop)L([[-bl+6,y-12],[-bl-24,y-34+w*.4],[-bl-34,y-62+w]],15,o.c);else F([-bl+16,y-22,-bl-60,y-34+w,-bl-92,y+26+w,-bl-40,y+34+w*.6,-bl+14,y+12],o.c);
E(0,y,bl,bh,o.c);E(6,y+bh*.5,bl*.72,bh*.5,o.b);
if(o.jumper){x.save();x.beginPath();x.ellipse(0,y,bl,bh,0,0,7);x.clip();x.fillStyle=RD;x.fillRect(-bl*.45,y-80,bl*1.05,160);for(let i=0;i<4;i++){x.fillStyle='#fff';x.fillRect(-bl*.33+i*bl*.27,y-80,9,160)}x.restore()}
[[-bl+24,1.5,1],[bl-26,2.3,-1]].forEach(([a,q,b])=>limb(a,y+6,a+p(q+2.4),-3,mix(44,20,k),b,lw,o.c));
const hx=bl+mix(26,14,k),hy=y-mix(54,46,k)+(o.hd||0),z=mix(1,1.12,k);
F([bl-60,y-26,hx-30,hy-34,hx+6,hy-10,hx+4,hy+40,bl-10,y+30,bl-50,y+20,bl-60,y-26],o.c);
at(hx,hy,z,()=>{const an=o.mood=='angry',f=o.flop,sn=mix(58,42,k);
if(!f){F([-26,-16,-30,-50,-20,-70,-6,-46,2,-24,-12,-14,-26,-16],o.d);F([2,-24,4,-56,18,-72,26,-46,24,-14,12,-18,2,-24],o.c);F([9,-26,11,-46,17,-56,21,-40,19,-20,14,-22,9,-26],'#e6b3a5')}
D(0,0,34,o.c);
if(an){F([18,4,40,8,sn+2,12,sn-6,30,24,34,14,24,18,4],'#7a1f1f');F([12,20,30,42,sn-4,36,sn-14,46,20,42,8,36,12,20],o.b);for(let i=0;i<3;i++){F([25+i*10,10,27+i*10,18,29+i*10,24,32+i*10,16,33+i*10,10,29+i*10,9,25+i*10,10],'#fff')}F([12,-14,40,-14,sn+6,-4,sn+6,10,30,12,10,14,12,-14],o.c);D(sn+3,-6,8,K);L([[2,-19],[20,-10]],7,o.d);D(14,-6,5.5,Y);D(15,-6,2.8,K)}
else{F([8,2,30,-8,sn,-4,sn+8,8,sn-4,16,30,26,6,24],o.b);F([10,-14,32,-12,sn,-4,sn-6,4,24,6,8,6,10,-14],o.c);D(sn+2,0,8,K);
if(o.mood=='sick'||o.mood=='sleep')L([[8,-9],[20,-9]],4,K);else if(o.mood=='love')heart(13,-9,.2,RD);else{D(13+o.look*2,-10,5.5,K);D(15+o.look*2,-12,1.8,'#fff')}
if(o.mood=='happy'||o.mood=='love'){E(sn-14,23+S(o.t*12)*2,7,12,'#ff7f93');L([[18,13],[sn-6,13]],4,K)}else L([[22,15],[sn-8,12]],4,K)}
if(f)F([-20,-26,-46,-14,-38,26+S(o.t*9)*3,-24,42,-10,16,-2,-8,-20,-26],o.d)})};
const W1={c:'#6f7686',d:'#4b505f',b:'#cfd5de'},DG={k:1,flop:1,c:'#d98f45',d:'#8f5424',b:'#ffe9c9'};
const you=(o={})=>guy({body:'hoodie',col:'#3f7fe0',hair:'short',hc:'#5a3a22',w:9,bw:.86,...o});
const bone=(a,b,s,r=0)=>at(a,b,s,()=>{L([[-26,0],[26,0]],11,C);[[-28,-7],[-28,7],[28,-7],[28,7]].forEach(q=>D(q[0],q[1],9,C))},1,r);
const pine=(a,b,s,c)=>{x.fillStyle=c;for(let i=0;i<3;i++){x.beginPath();x.moveTo(a,b-s*(3-i*.55));x.lineTo(a+s*(.45+i*.2),b-s*(1.75-i*.65));x.lineTo(a-s*(.45+i*.2),b-s*(1.75-i*.65));x.fill()}x.fillRect(a-s*.09,b-s*.5,s*.18,s*.5)};
const night=(t,a=1)=>{sky('#0b1a33','#1c4257','#3b7a73');stars(t,50);D(880,740,64,'#fff4dc');for(let i=0;i<9;i++)pine(i*140-20,1360,150+(i*53)%70,'#0f2b33');x.fillStyle='#0f2b33';x.fillRect(-200,1250,1500,120);ground(1350,'#23493f')};
setEP({dur:TM.dur,caps:TM.caps,scenes:[
{t0:0,cam:u=>({z:1+.12*ez(u/2),shake:u>1.45&&u<1.8?16:0,y:1240}),f:(u,d,t)=>{sky('#2a0d2e','#8c2340','#f0793c');for(let i=0;i<9;i++)pine(i*140-20,1440,190+(i*53)%80,'#3a1230');x.fillStyle='#3a1230';x.fillRect(-200,1330,1500,140);ground(1430,'#4a1830');
at(865,1610,3,()=>guy({mood:'scared',look:-1,lh:[-38,-140+S(t*22)*6],rh:[50,-134+S(t*24)*6],hw:S(t*20)*5,lean:6}));at(mix(190,250,ez(u/2))+S(t*30)*3,1640,2.75,()=>can({...W1,mood:'angry',t,hd:S(t*14)*3}));}},
{t0:T[1]-.05,f:(u,d,t)=>{const g=u>1.1;sky(g?'#ffd98a':'#3b4a63',g?'#ffc36b':'#5b6d87',g?'#ff9f6b':'#8b9cb0');if(g){x.save();x.translate(540,1330);x.rotate(t*.3);for(let i=0;i<16;i++){x.rotate(PI/8);F([0,0,900,-90,1700,-170,1750,0,1700,170,900,90,0,0],'#ffffff30')}x.restore()}ground(1560,g?'#d9733f':'#39455a');
if(!g)at(490,1590,2.85,()=>can({...W1,mood:'angry',t}));else{at(480,1590,3.6*pop((u-1.1)/.22),()=>can({...DG,mood:'happy',wag:1,t,jumper:1}));txt('BORK',860,900,110,'#fff',pop((u-1.35)/.2),.12)}}},
{t0:T[2]-.05,f:(u,d,t)=>{sky('#5c3a26','#8a5a34','#a87245');for(let i=0;i<26;i++)D((i*283)%W,600+(i*i*53)%860,30+i%5*14,'#4a2c1c44');glow(250,1180,520,'#ffb34799');
const P='#3d2216';al(.95,()=>{at(270,960,1.05,()=>can({c:P,d:P,b:P,t:0}));txt('?',590,900,170,Y,pop((u-.5)/.25),S(t*5)*.12);at(830,960,1.3,()=>can({...DG,c:P,d:P,b:P,t:0}))});ground(1520,'#4a2c1c');
at(420,1640,3.0,()=>guy({mood:u>1.6?'happy':'flat',look:u>1.6?0:S(t*4),lh:[-60,-104+S(t*6)*5],lb:-1,rh:u>1.6?[36,-160]:[60,-104],rb:u>1.6?-1:1}));if(u>1.6){at(560,1010+140,1,()=>{});burst(660,1190,120*pop((u-1.6)/.2),Y,12,t);txt('!',660,1190,120,K,1)}}},
{t0:T[3]-.05,f:(u,d,t)=>{night(t);glow(820,1500,520,'#ffb347aa');fire(920,1560,1.5,t);const h=u>1.85;
bone(560,1640,1.4,.3);bone(640,1665,1.2,-.4);bone(600,1610,1.1,1.1);
at(mix(-330,0,ez(u/1.2)),1480,1.95,()=>can({c:'#8f95a3',d:'#646a79',b:'#e2e6ec',mood:'flat',t,run:u<1.1?.5:0,hd:u>1.1?30+S(t*8)*6:0,look:1}));
const k=ez((u-2.5)/1);at(mix(mix(-460,190,ez(u/1.4)),-600,k),1660,2.3,()=>can({c:'#3f434f',d:'#2a2d37',b:'#8d93a0',mood:u>1.3?'angry':'flat',t,run:u<1.2||k>0?1:0}),k>0?-1:1);
at(810-(h?ez((u-1.85)/.3)*70:0),1650,2.8,()=>guy({mood:h?'angry':'scared',look:-1,lh:h?[-58,-128]:[-30,-90],rh:h?[-20,-104]:[34,-84],rb:h?1:-1,lean:h?-9:0}));if(h){at(600,1310,1.6,()=>{L([[120,20],[-90,-10]],8,BR);F([-86,-20,-112,-18,-128,-14,-112,-6,-88,-2,-84,-10,-86,-20],'#c9c4cc')});txt('OI!',770,960,150,RD,pop((u-1.9)/.15),-.08)}}},
{t0:T[4]-.05,f:(u,d,t)=>{night(t);glow(820,1500,560,'#ffb347bb');fire(1010,1570,1.4,t);const k=cl((u-.15)/.6),e=u>.75;at(270,1650,2.3,()=>can({c:'#8f95a3',d:'#646a79',b:'#e2e6ec',mood:e?'love':'flat',wag:e,t,look:1}));at(840,1650,2.75,()=>guy({mood:'happy',look:-1,lh:e?[-44,-70]:[-60,-130],rh:[42,-66]}));
if(!e)bone(mix(740,665,k),mix(1310,1355,k)-S(k*PI)*230,1.6,k*7);else{bone(665,1365,1.5,.1);for(let i=0;i<4;i++){const q=(u*.8+i/4)%1;al(1.3-q*1.3,()=>heart(530+S(i*2+q*4)*70,1160-q*260,.8*pop(q*5),RD))}}}},
{t0:T[5]-.05,f:(u,d,t)=>{const g=u>3.2;sky('#1a6f8a','#66b8a6','#f5dd9a');D(800,mix(1100,780,(u*1.6)%1),80,'#fff3b0');hill(1190,50,300+u*260,'#4f9a7b');hill(1290,30,700+u*500,'#3c7f63');ground(1460,'#2f6650');
const n=Math.min(4,Math.floor(Math.max(0,u-.45)/.62)),q=n/4,b=u-.45-n*.62,lerpc=(a,c)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(c);return '#'+A.map((v,i)=>Math.round(mix(v,B[i],q)).toString(16).padStart(2,'0')).join('')};
at(480,1600,mix(2.75,3.4,q)*(n?.8+.2*pop(b/.2):1),()=>can({k:q,flop:n>=3?1:0,c:lerpc(W1.c,DG.c),d:lerpc(W1.d,DG.d),b:lerpc(W1.b,DG.b),mood:n>=2?'happy':'flat',wag:n>=2,run:0,t}));
if(g){txt('GOOD BOY',540,960,130,Y,pop((u-3.2)/.2)*(1+.03*S(t*12)),-.05)}else if(u>.63)txt('+'+(Math.min(4,Math.floor(u/.62))*2).toString()+',000 YEARS'.replace('0,000 ','0 '),540,850,86,'#fff',1)}},
{t0:T[6]-.05,cam:(u,d)=>({z:1+.1*ez(u/d),y:1330}),f:(u,d,t)=>{sky('#0a0f26','#1b2a4d','#3a5578');stars(t,50);hill(1120,60,200,'#dfe6f2');hill(1240,30,600,'#c4d0e2');ground(1390,'#b3c1d8');for(let i=0;i<4;i++)pine(60+i*330,1330,130+i%2*50,'#22405a');
E(430,1612,210,30,'#8fa0bd');at(410,1610,2.2,()=>can({...DG,k:.95,mood:'sick',low:26,hd:26+S(t*3)*3,t:t*.3}));for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;al(1-q,()=>u<2.3&&txt('z',640+i*12+q*70,1430-q*170,60+q*30,'#cfe0ff'))}
if(u>2.3){at(mix(1200,900,ez((u-2.3)/.7)),1600,2.6,()=>guy({hair:'bun',hc:'#8a3d1c',col:'#8a5a8f',mood:'sad',look:-1,lh:[-50,-86],lf:[-20,0],rf:[20,0]}))}snow(t,90)}},
{t0:T[7]-.05,f:(u,d,t)=>{const n=u>2.0;sky('#4d2c1e','#7a4a2e','#a4683d');for(let i=0;i<20;i++)D((i*283)%W,600+(i*i*53)%800,30+i%5*14,'#3a201633');ground(1470,'#4a2a1c');glow(880,1480,560,'#ffb347aa');fire(960,1500,1.3,t);
at(500,1640,2.1,()=>{can({...DG,k:.95,mood:n&&u>3.4?'happy':'sick',low:26,hd:22+S(t*3)*3,t:t*.4,wag:u>3.4});if(n)al((u-2)*4,()=>{F([-98,2,-100,-66,-40,-76,10,-84,44,-62,58,-30,54,4,0,12,-98,2],'#5a9ad6');for(let i=0;i<4;i++)L([[-76+i*36,-58-S(i)*8],[-80+i*38,-2]],7,'#ffffff77')})});
at(150,1640,2.6,()=>guy({hair:'bun',hc:'#8a3d1c',col:'#8a5a8f',mood:n?'happy':'sad',look:1,rh:n?[56,-84+S(t*6)*5]:[34,-70],lh:[-30,-70]}));if(n){E(870,1655,74,18,'#3a2016');RR(802,1625,136,44,20,'#c58a52');E(870,1627,66,15,'#8fd3ff')}
const no=(s,a)=>{at(560,1000,1,()=>{RR(-150,-95,300,190,30,'#1d1a26cc');if(s){L([[-90,40],[80,-40]],10,'#d9a77a');F([70,-54,96,-60,112,-56,104,-34,88,-22,76,-34,70,-54],'#c9c4cc')}else{F([-60,-55,0,-62,60,-55,62,20,0,68,-62,20,-60,-55],'#8b94a8')}L([[-85,-60],[85,60]],16,RD);L([[85,-60],[-85,60]],16,RD)},1)};
if(!n){if(u<1)no(1);else no(0)}else txt('DAY '+Math.floor(1+39*cl((u-2.1)/2.3)),560,960,140,Y,pop((u-2)/.2),-.05)}},
{t0:T[8]-.05,f:(u,d,t)=>{sky('#6d8296','#94a9b8','#b9c7cc');for(let i=0;i<4;i++){RR(-40+i*300,850+(i%2)*70,250,600,10,['#b06a55','#8d7f98','#c29a5b','#6f8f86'][i]);for(let j=0;j<4;j++)RR(5+i*300+(j%2)*100,910+(i%2)*70+Math.floor(j/2)*150,60,86,6,'#fff0b8')}ground(1420,'#6d747d');ground(1500,'#8a929b');
L([[370,1370],[560,1450],[640,1470]],7,RD);at(740,1640,2.2,()=>can({...DG,mood:'happy',run:1,t:t*.7,wag:1,jumper:1}));at(300,1640,2.95,()=>you({mood:'sad',look:1,lean:12,rh:[36,-88],lh:[-46,-78],hw:0,lf:[-26+S(t*9)*12,0],rf:[24-S(t*9)*12,0]}));at(158,1420,1,()=>{L([[0,-12],[0,20]],6,K);F([-26,26,0,10,26,26,36,70,0,84,-36,70,-26,26],'#4fb06a')});
for(let i=0;i<60;i++){const q=(t*1.7+i*.137)%1;L([[(i*197)%1150-20,q*1500+500],[(i*197)%1150-34,q*1500+545]],4,'#dff1ff99')}}},
{t0:T[9]-.05,flash:1,cam:(u,d)=>({z:1.02,y:1300}),f:(u,d,t)=>{sky('#ffe3b0','#f7c98c','#f0b070');RR(110,810,250,220,14,'#8a5230');RR(130,830,210,180,8,'#bfe3ee');at(222,995,.68,()=>can({...DG,mood:'happy',t:0}));ground(1500,'#b06a48');E(540,1690,560,70,'#d98a5f');
RR(110,1180,860,330,70,'#2f8f8a');RR(70,1290,150,310,56,'#277a76');RR(860,1290,150,310,56,'#277a76');RR(190,1400,700,190,34,'#3aa9a3');
at(560,1440,3.0,()=>can({...DG,mood:u>1.2?'love':'happy',low:30,wag:1,t,jumper:1}));at(250,1730,2.2,()=>you({mood:'happy',look:1,rh:[58,-130+S(t*7)*4],lh:[-40,-66],hy:-46}));at(385,1440,1,()=>{RR(-44,0,88,26,13,'#fff');bone(0,-14,1.2,.1)})}}],
hud:t=>{const st=[[0,0],[T[1]+1.1,.1],[T[2],0],[T[4]+.8,.3],[T[5]+1.7,.55],[T[5]+3.2,.7],[T[7]+2.2,.9],[T[9],1]];let v=0,s0=0,p=0;st.forEach(([a,b])=>{if(t>=a){p=v;v=b;s0=a}});const q=mix(p,v,ez((t-s0)/.4)),end=t>T[9]+.1;RR(230,226,620,124,62,'#1d1a26e6');x.font='900 46px Poppins';x.textBaseline='middle';x.textAlign='left';x.fillStyle='#fff';x.fillText('TRUST',272,290);RR(446,266,220,46,23,'#4a4656');if(q>.02)RR(446,266,Math.max(46,220*q),46,23,q<.35?RD:q<.8?Y:GR);x.textAlign='right';x.fillStyle=end?GR:'#fff';x.fillText(Math.round(q*100)+'%',826,290)},
over:t=>{if(t>T[9]+1.35)txt('Who is the boss in YOUR home?',540,650,58,'#fff',pop((t-T[9]-1.35)/.25))}});
