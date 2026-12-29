/* North Pole Factory Rush - game logic.
   All positions are percentages of the 1344x756 scene unless noted. */
const S={b0:'assets/toys/ball.png',b2:'assets/toys/ball-wrapped.png',n0:'assets/toys/nutcracker.png',n2:'assets/toys/nutcracker-wrapped.png',k0:'assets/toys/teddy.png',k2:'assets/toys/teddy-wrapped.png',t0:'assets/toys/train-kit.png',ta:'assets/toys/train.png',t2:'assets/toys/train-wrapped.png',j0:'assets/toys/jack-kit.png',ja:'assets/toys/jack.png',j2:'assets/toys/jack-wrapped.png',h0:'assets/toys/horse.png',hk:'assets/toys/horse-done.png',h2:'assets/toys/horse-wrapped.png',y0:'assets/toys/bike-kit.png',ya:'assets/toys/bike.png',yk:'assets/toys/bike-done.png',y2:'assets/toys/bike-wrapped.png',c0:'assets/toys/car-kit.png',ca:'assets/toys/car.png',ck:'assets/toys/car-done.png',c2:'assets/toys/car-wrapped.png'};
const TM={fx0:0.06804281345565749,fx1:0.9533639143730887};   // where the night bar track starts/ends inside its image
const H={b:10,n:17,k:13,t:8,j:15,h:15,y:15,c:11.5},R={y0:.65,c0:.62,c2:1.05,b0:0.89,b2:1.0,k0:0.997,k2:1.0,n0:1.0,n2:0.97,t0:1.27,t2:1.45,j0:.83,j2:0.75};   // toy heights (% of scene) and per-sprite scale
const DUR=180000,AWAY=8000,TUT=true,TUTONCE=false,CRANK=6;   // CRANK = taps needed to finish one assembly
/* One entry per level. letters = arrival time (s) of every letter (its length is the most presents you can send, i.e. the 3-star target); stars = presents for 1, 2, 3 stars. st = elf standing spots [x,y,facing] for mailbox, toy machine, wrapping machine, sledge, reindeer.
   belts = [start,end] of each machine's conveyor. hs = tap areas. rings = outline glows (mailbox, toy, wrap, sledge, reindeer, full mailbox). */
const LEVELS={
 1:{scene:'assets/scene.jpg',key:'nadalL1',types:'bnk',letters:[0, 6, 15.0, 23.6, 31.7, 39.4, 46.6, 53.4, 59.7, 65.5, 70.9, 75.9, 80.4, 84.6, 88.8, 93.0, 97.2, 101.4, 105.6, 109.8, 114.0, 118.2, 122.4, 126.6],stars:[12,16,24],tutorial:true,elfH:21,toyScale:1,
  st:[[17.5,94,-1],[43,80,-1],[56.5,72,1],[56,90,1],[56,90,1]],
  belts:[[[34.5,56],[38,63]],[[65.5,56],[62,62]]],
  hs:[[1.6,62,12,33],[19.7,13,20.8,52],[59.9,16,17.2,48],[59.5,65.5,22,28],[81.5,51.5,15.5,28]],
  rings:[["assets/rings/ring-0.png", [0.3, 59.66, 13.99, 37.7]],
   ["assets/rings/ring-1.png", [17.63, 11.9, 24.55, 56.22]],
   ["assets/rings/ring-2.png", [58.56, 14.42, 20.24, 51.98]],
   ["assets/rings/ring-3.png", [58.26, 62.7, 25.15, 33.73]],
   ["assets/rings/ring-4.png", [78.12, 50.0, 19.35, 31.88]],
   ["assets/rings/ring-5.png", [0.0, 59.66, 16.67, 40.34]]],
  sledge:{src:'assets/sledge.webp',pos:[59.301,51.72,37.277,44.312],out:'translate(41.7%,-35.7%) scale(.7)'},
  q3:[66.8,78.5],q0:[10.5,60],card:[3,50],
  mail:[{src:'assets/mailbox.png',sp:[1.6,62,11.38,33],hs:[1.6,62,12,33]},{src:'assets/mailbox-full.png',sp:[0.93,62.04,14.47,36.3],hs:[0.93,62,13.8,36.34]}]},
 2:{scene:'assets/level2/scene-empty.jpg',key:'nadalL2',types:'bnktj',first:'t',letters:[0,5,13.0,20.6,27.8,34.6,41.0,47.0,52.6,57.8,62.6,67.0,71.0,75.0,79.0,83.0,87.0,91.0,95.0,99.0],stars:[12,16,20],tutorial:true,tutR:true,elfH:18,toyScale:0.8,
  st:[[88.5,85,1],[62,64,1],[52.5,91,-1],[61,94,1],[61,94,1],[18,86,1]],
  asm:{hs:[7,31,21,48],ring:['assets/level2/ring-6.png',[7.29,30.69,21.35,49.21]],belt:[[19.5,66.5],[25,75.5]],drop:[[17,40],[17,56]],bar:[9.5,27.5,14,2.4]},   // assembler: tap area, output chute belt, where the toy drops in, progress bar
  nav:{n:{a:[24.55,87.3],b:[29,97.2],c:[48.4,98.1],d:[67,98.1],e:[81.1,98.1],f:[81.8,89.9]},   // walkable waypoints so the elf goes around the machines (s0..s5 = the stations)
   e:[['s5','a'],['a','b'],['b','c'],['c','s2'],['c','s3'],['s2','s1'],['s2','s3'],['s1','s3'],['s3','s4'],['s3','d'],['d','e'],['e','f'],['f','s0']]},
  belts:[[[59.0,48.5],[64.3,54.5]],[[40.5,83.3],[45.8,90.6]]],
  hs:[[91,59.5,7.2,22.8],[51.2,19.8,14.3,35.7],[30.1,47.6,16.4,47.9],[63.3,69.4,17,26.1],[78.9,52.2,12.1,29.5]],
  rings:[["assets/level2/ring-0.png", [89.51, 56.75, 10.49, 28.31]],
   ["assets/level2/ring-1.png", [50.0, 19.97, 15.33, 36.51]],
   ["assets/level2/ring-2.png", [28.72, 45.37, 18.6, 50.13]],
   ["assets/level2/ring-3.png", [61.98, 68.25, 19.72, 29.23]],
   ["assets/level2/ring-4.png", [73.29, 50.53, 19.57, 33.33]],
   ["assets/level2/ring-5.png", [89.21, 56.75, 10.79, 30.03]]],
  sledge:{src:'assets/level2/sledge.webp',pos:[63.1,52.38,28.65,43.12],out:'translate(15%,-19%) scale(.55)'},   // no sliding sprite yet: the sledge dims while it is away
  q3:[69.5,83],q0:[88.2,57],card:[91.5,47],
  mail:[{src:null,sp:null,hs:[91,59.5,7.2,22.8]},{src:'assets/level2/pile.png',sp:[90.4, 74.74, 8.78, 9.92],hs:[91,59.5,8,25.2]}]},
 3:{scene:'assets/level3/scene.jpg',key:'nadalL3',types:'bnktj',first:'k',first2:'j',letters:[0,5,11,17,23,28.6,34,39,44,48.5,53,57,61,65,69,73,77,81,85,89,93,97,101,105,109,113],stars:[14,20,26],tutorial:true,tutR:true,elfH:18,toyScale:0.8,
  st:[[21.6,86.6,-1],[26,77.4,-1],[61.8,78,-1],[60.6,93.3,1],[60.6,93.3,1],[53.2,68.8,-1],[87.1,86.6,1]],
  asm:{hs:[40.2,26.5,15.6,37],ring:['assets/level3/ring-asm.png',[38.84,25.26,17.41,40.21]],belt:[[49.5,55.3],[53.9,61.9]],drop:[[45.4,39.7],[45.4,50.3]],bar:[41.7,21.5,13.5,2.4]},
  mb2:{hs:[91.5,62.2,5.8,19.8],ring:['assets/level3/ring-mailB.png',[90.4,61.11,7.29,12.96]],q:[96,62],card:[90.5,46],mail:[{src:null,sp:null},{src:'assets/level3/pile.png',sp:[93.2,76,6.5,7.3]}]},
  nav:{n:{p1:[25.7,87.6],p2:[27.5,98.1],p3:[52.1,98.1],q1:[67,98.1],q2:[80,98.1],q3:[81.1,91.3],n1:[32.7,68.8],n2:[41.7,66.1]},   // waypoints so the elf walks around the table, machines and sledge
   e:[['s0','p1'],['s1','p1'],['p1','p2'],['p2','p3'],['p3','s3'],['s3','s4'],['s3','q1'],['q1','q2'],['q2','q3'],['q3','s6'],['s1','n1'],['n1','n2'],['n2','s5'],['s5','s2'],['s2','s3'],['s5','s3']]},
  belts:[[[25.3,64.5],[30.1,72.7]],[[63.2,64.8],[59.5,70.1]]],
  hs:[[1.9,64.8,11.5,27.8],[14.1,31.7,17.9,42.3],[58.8,33.7,13.4,37.7],[63.2,71.4,16,23.1],[74.8,52.9,16.7,27.8]],
  rings:[["assets/level3/ring-mailA.png",[1.64,64.15,12.13,28.44]],["assets/level3/ring-toy.png",[13.02,31.22,18.23,42.2]],["assets/level3/ring-wrap.png",[57.96,32.14,15.25,39.55]],["assets/level3/ring-sledge.png",[62.57, 69.44, 17.86, 26.06]],["assets/level3/ring-deer.png",[74.18,54.37,17.71,30.03]],["assets/level3/ring-mailA.png",[1.64,64.15,12.13,28.44]]],
  sledge:{src:'assets/level3/sledge.webp',pos:[62.8, 52.51, 28.35, 43.39],out:'translate(15%,-19%) scale(.55)'},
  q3:[65.5,84.5],q0:[12.3,66.2],card:[3,50],
  mail:[{src:null,sp:null,hs:[1.9,64.8,11.5,27.8]},{src:'assets/level3/pile.png',sp:[2.2,84,6.5,7.3],hs:[1.9,64.8,11.5,27.8]}]},
 4:{scene:'assets/level4/scene.jpg',key:'nadalL4',types:'bnktjhyc',first:'h',letters:[0.0, 7.2, 15.6, 23.5, 31.0, 37.9, 44.4, 50.4, 56.0, 61.3, 66.2, 70.9, 75.4, 79.6, 83.6, 87.6, 91.4, 95.2, 98.8, 102.2, 105.6, 108.8, 112.0, 115.0],stars:[12,17,22],tutorial:true,tutR:true,elfH:17,toyScale:0.65,
  st:[[31.6,91.3,-1],[32.7,80.7,-1],[64,88.6,-1],[69.6,97.2,1],[69.6,97.2,1],[41.7,77.4,-1],[31.6,91.3,-1],[49.5,79.4,1]],
  asm:{hs:[37,37.4,13.9,31.6],ring:['assets/level4/ring-asm.png',[36.98,37.43,13.91,31.61]],belt:[[42,63.2],[38.5,68.1]],drop:[[41.3,45.6],[41.3,55.6]],bar:[36.5,34.4,14,2.4]},
  kiln:{hs:[49.3,42,18.2,34.9],ring:['assets/level4/ring-kiln.png',[49.33,42.06,18.23,34.92]],in:[[51.3,69.4],[59.5,65.5]],bars:[[52.3,41.2,6.2,2.1],[59.3,41.2,6.2,2.1]],cap:2,heat:5000,zone:3500},   // 2 toys at once; each one heats for `heat` ms (cannot be taken out), then sits `zone` ms in the perfect zone (take it out now), then it burns
  belts:[[[25.7,64.8],[30.1,72.5]],[[71.3,77.4],[67.9,81.7]]],
  hs:[[22.1,74.5,6.9,25],[15.9,39.5,15.8,34.3],[66.6,46.6,13.8,36.9],[70.8,76.1,17.4,23.8],[83.6,67.9,13.7,22.6]],
  rings:[["assets/level4/ring-mail.png",[22.1,74.47,6.92,25.0]],["assets/level4/ring-toy.png",[15.92,39.55,15.77,34.26]],["assets/level4/ring-wrap.png",[66.59,46.56,13.76,36.9]],["assets/level4/ring-sledge.png",[70.76,76.06,17.41,23.81]],["assets/level4/ring-deer.png",[83.56,67.86,13.69,22.62]],["assets/level4/ring-mail.png",[22.1,74.47,6.92,25.0]]],
  sledge:{src:'assets/sledge.webp',pos:[72,70,24,28.53],out:'translate(6%,-22%) scale(.6)'},
  q3:[74.5,88],q0:[28.8,78],card:[24.5,66.5],
  mail:[{src:null,sp:null,hs:[21.6,74,8,25.5]},{src:'assets/level3/pile.png',sp:[27.2,91.3,6.5,7.3],hs:[21.6,74,8,25.5]}]}
};
const $=id=>document.getElementById(id),st=$('stage'),elf=$('elf'),sleep=ms=>new Promise(r=>setTimeout(r,ms)),rnd=()=>'bnk'[Math.random()*3|0];
const G={mail:[rnd()],toyQ:[],wrapQ:[],mail2:[],asmQ:[],asm:null,kilnQ:[],kiln:[],ready:[],load:[],away:false,done:0};
let L,lvl,ST,ex,ey,cur=0,busy=false,over=false,ovm=null,T0=0,tut=-1;

/* ---------- level setup ---------- */
function place(el,g){el.style.left=g[0]+'%';el.style.top=g[1]+'%';if(g.length>2){el.style.width=g[2]+'%';el.style.height=g[3]+'%'}}
function applyLevel(n){L=LEVELS[n];lvl=n;ST=L.st;ex=ST[0][0];ey=ST[0][1];cur=0;ovm=null;
 st.style.backgroundImage='url('+L.scene+')';
 for(let i=0;i<5;i++)place($('h'+i),L.hs[i]);
 const r6=$('r6');if(L.asm){r6.src=L.asm.ring[0];place(r6,L.asm.ring[1]);r6.style.display=''}else r6.style.display='none';
 const b2=L.mb2,h6=$('h6'),r7=$('r7'),q6=$('q6');   // optional second mailbox (level 3)
 if(b2){place(h6,b2.hs);h6.style.display='block';r7.src=b2.ring[0];place(r7,b2.ring[1]);r7.style.display='';place(q6,b2.q);q6.style.display=''}else{h6.style.display='none';r7.style.display='none';q6.style.display='none';$('mail2').style.display='none'}
 const kl=L.kiln,h7=$('h7'),r8=$('r8');if(kl){place(h7,kl.hs);h7.style.display='block';r8.src=kl.ring[0];place(r8,kl.ring[1]);r8.style.display='';kl.bars.forEach((p,s)=>{const b=$('kb'+s);place(b,p.slice(0,2));b.style.width=p[2]+'%';b.style.height=p[3]+'%'})}else{h7.style.display='none';r8.style.display='none';$('kb0').style.display=$('kb1').style.display='none'}
 const h5=$('h5');if(L.asm){place(h5,L.asm.hs);h5.style.display='block';place($('ab'),L.asm.bar)}else h5.style.display='none';
 $('tut').classList.toggle('r2',!!L.tutR);
 for(let i=0;i<6;i++){const r=$('r'+i);r.src=L.rings[i][0];place(r,L.rings[i][1])}
 const si=$('slimg');if(L.sledge){si.style.display='';si.src=L.sledge.src;place(si,L.sledge.pos)}else si.style.display='none';
 if(L.dim){$('dimS').setAttribute('points',L.dim.s);$('dimR').setAttribute('points',L.dim.r)}
 place($('q3'),L.q3);place($('q0'),L.q0);place($('card'),L.card);
 elf.style.height=L.elfH+'%';elf.style.left=ex+'%';elf.style.top=ey+'%'}

/* ---------- helpers ---------- */
function mk(src,x,y,h){const i=new Image();i.src=src;i.className='it';i.style.height=h*L.toyScale+'%';i.style.left=x+'%';i.style.top=y+'%';st.append(i);return i}
function fade(i){i.style.opacity=0;setTimeout(()=>i.remove(),600)}
async function flow(src,a,b,h){const x=mk(src,a[0],a[1],h);x.style.animation='none';x.style.opacity=0;x.style.transform='translate(-50%,-50%) scale(.4)';void x.offsetWidth;
 x.style.transition='left 1.1s linear,top 1.1s linear,transform .7s,opacity .3s';x.style.opacity=1;x.style.transform='translate(-50%,-50%) scale(1)';x.style.left=b[0]+'%';x.style.top=b[1]+'%';
 await sleep(1150);fade(x)}
function cnt(){const s=$('sn'),d=G.done,tg=L.stars.find(x=>d<x)||L.stars[2];s.textContent=d+' / '+tg;s.classList.toggle('ok',d>=L.stars[0]);s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump');
 [...$('cs').children].forEach((e,i)=>{if(d>=L.stars[i]&&!e.classList.contains('on'))e.classList.add('on','pop')})}
function finish(win,why){if(over)return;over=true;show();const n=G.done,s=win?(n>=L.stars[2]?3:n>=L.stars[1]?2:1):0;
 $('et').textContent=win?'Merry Christmas!':why==='spill'?'The mailbox overflowed!':'Sunrise!';
 $('es').innerHTML=win?[1,2,3].map(i=>i<=s?'<span class="sp" style="animation-delay:'+(.3+i*.28)+'s">\u2605</span>':'<span style="color:rgba(255,255,255,.28)">\u2605</span>').join(''):'';
 $('en').textContent=win?n+' presents delivered':n+' of '+L.stars[0]+' delivered';$('end').classList.add('on');
 if(s){try{if(s>(+localStorage.getItem(L.key)||0))localStorage.setItem(L.key,s)}catch(e){}}}
function setMail(o){if(o===ovm)return;ovm=o;const m=$('mail'),v=L.mail[+o],hs=$('h0');
 if(v.sp){m.style.display='';m.src=v.src;place(m,v.sp)}else m.style.display='none';place(hs,v.hs)}
function setMail2(o){const v=L.mb2.mail[+o],m=$('mail2');if(v.sp){m.style.display='';m.src=v.src;place(m,v.sp)}else m.style.display='none'}
/* what each toy needs after the toy machine: a = assembler, k = kiln (finished coat). No entry = straight to the wrapper. */
const ROUTE={t:'a',j:'a',h:'k',y:'ak',c:'ak'};
const nextQ=(t,done)=>{const r=(ROUTE[t]||'').slice(done)[0];return r==='a'?G.asmQ:r==='k'?G.kilnQ:G.wrapQ};
const K=(t,f)=>S[t+f]?t+f:t+'0';                 // sprite key for a toy form, falling back to its base sprite
const fin=t=>S[t+'k']?t+'k':S[t+'a']?t+'a':t+'0';   // the finished toy, shown on the wish card
const ht=k=>H[k[0]]*(R[k]||1);
const fl=(k,a,b)=>flow(S[k],a,b,ht(k));
const KB={heat:1,zone:1};   // kiln multipliers (the Olentzero bonus will change them: faster heating, wider perfect zone)
const kHeat=()=>L.kiln.heat*KB.heat,kZone=()=>L.kiln.zone*KB.zone;
let kHot=false;   // some toy is in the perfect zone right now
function kPhase(it,now){if(!it.start)return 'load';const e=now-it.start;return e<kHeat()?'heat':(e<kHeat()+kZone()||tut>=0)?'zone':'burn'}   // no burning during the tutorial
function show(){
 const full=!G.away&&G.load.length>0,ok=!over,ov=G.mail.length>=8,
 on=[G.mail.length>0,G.toyQ.length>0,G.wrapQ.length>0,!G.away&&G.load.length<4&&G.ready.length>0].map((v,i)=>v&&ok&&(tut<0||i===tutSt()));
 setMail(ov);$('r0').classList.toggle('on',on[0]&&!ov);$('r5').classList.toggle('on',on[0]&&ov);
 [1,2,3].forEach(i=>$('r'+i).classList.toggle('on',on[i]));$('r4').classList.toggle('on',full&&ok&&(tut<0||tutSt()===4));
 const q=$('q0');q.textContent=G.mail.length;q.classList.toggle('z',!G.mail.length);
 $('q3').textContent=G.load.filter(x=>x.shown).length+'/4';
 if(L.mb2){setMail2(G.mail2.length>=8);$('r7').classList.toggle('on',ok&&G.mail2.length>0&&(tut<0||tutSt()===6));const q=$('q6');q.textContent=G.mail2.length;q.classList.toggle('z',!G.mail2.length)}
 if(L.asm){const w=!!G.asm;$('ab').style.display=w?'block':'none';if(w)$('abf').style.width=G.asm.p*100+'%';
  $('r6').classList.toggle('on',ok&&(w||G.asmQ.length>0)&&(tut<0||tutSt()===5))}
 if(L.kiln){const r8=$('r8');r8.classList.toggle('on',ok&&((G.kilnQ.length>0&&G.kiln.length<L.kiln.cap)||kHot)&&(tut<0||tutSt()===7));r8.classList.toggle('hot',kHot)}}

/* ---------- elf and actions ---------- */
function route(a,b){   // shortest way between two stations over the level's waypoints (Dijkstra); returns the points to walk to
 const N=L.nav,P={};ST.forEach((s,i)=>P['s'+i]=s);Object.assign(P,N.n);const adj={},d={['s'+a]:0},prev={},q=new Set(Object.keys(P));
 const dist=(u,v)=>Math.hypot(P[u][0]-P[v][0],(P[u][1]-P[v][1])*.56);
 N.e.forEach(([u,v])=>{(adj[u]=adj[u]||[]).push(v);(adj[v]=adj[v]||[]).push(u)});
 while(q.size){let u=null;q.forEach(k=>{if(d[k]!==undefined&&(u===null||d[k]<d[u]))u=k});if(u===null||u==='s'+b)break;q.delete(u);
  (adj[u]||[]).forEach(v=>{const nd=d[u]+dist(u,v);if(d[v]===undefined||nd<d[v]){d[v]=nd;prev[v]=u}})}
 const r=[];for(let k='s'+b;k&&k!=='s'+a;k=prev[k])r.unshift(P[k]);return r}
async function go(i){const pts=L.nav&&i!==cur?route(cur,i):[ST[i]];cur=i;elf.style.transitionTimingFunction=L.nav?'linear':'';
 for(const [x,y] of pts){const dx=x-ex,dist=Math.hypot(dx,(y-ey)*.56),ms=dist<1?0:(L.nav?60:350)+dist*22;
  if(ms){elf.classList.toggle('f',dx<0);elf.style.transitionDuration=ms+'ms';elf.classList.add('walk');elf.style.left=x+'%';elf.style.top=y+'%';ex=x;ey=y;await sleep(ms);elf.classList.remove('walk')}}
 elf.classList.toggle('f',ST[i][2]<0)}
async function leave(){G.done+=G.load.length;cnt();
 if(L.sledge){const s=$('sl');   // slide out through the door, wait, come back the same way
  s.style.transition='transform 2.6s cubic-bezier(.5,0,.85,.55),opacity .9s 1.7s';s.style.transform=L.sledge.out;s.style.opacity=0;await sleep(2700);
  G.load=[];show();await sleep(AWAY);
  s.style.transition='transform 2.6s cubic-bezier(.15,.45,.5,1),opacity .9s';s.style.transform='none';s.style.opacity=1;await sleep(2700)}
 else{const d=$('dim');d.style.opacity=1;await sleep(2700);G.load=[];show();await sleep(AWAY+2000);d.style.opacity=0;await sleep(700)}
 G.away=false;show()}
async function act(a){busy=true;show();const i=a.i,t=a.t;
 try{await go(i);elf.classList.add('hop');
 if(i===0||i===6){const c=$('card');place(c,i===6?L.mb2.card:L.card);c.innerHTML='<img src="'+S[fin(t)]+'" alt="">';c.className='show';await sleep(950);c.className='';G.toyQ.push(t)}
 if(i===1){await fl(t+'0',L.belts[0][0],L.belts[0][1]);nextQ(t,0).push(t)}   // Tier 2 toys detour via the assembler, finished-coat toys via the kiln
 if(i===2){await fl(t+'2',L.belts[1][0],L.belts[1][1]);G.ready.push(t)}
 if(i===5){const m=G.asm;   // assembler: first tap drops the toy in, every further tap cranks; progress is kept if the elf leaves
  if(a.load)await fl(t+'0',L.asm.drop[0],L.asm.drop[1]);
  else{m.p=Math.min(1,Math.round((m.p+1/CRANK)*CRANK)/CRANK);show();await sleep(260);   // rounded so that CRANK taps land exactly on 1
   if(m.p>=1){G.asm=null;show();await fl(K(t,'a'),L.asm.belt[0],L.asm.belt[1]);nextQ(t,1).push(t);a.fin=true}}}
 if(i===7){const it=a.it;   // kiln: load = the toy rides into the fire and starts heating; collect = it slides out of the perfect zone and moves on
  if(a.load){await fl(K(t,'a'),L.kiln.in[0],L.kiln.in[1]);it.start=performance.now()}
  else{await fl(t+'k',L.kiln.in[1],L.kiln.in[0]);G.kiln.splice(G.kiln.indexOf(it),1);nextQ(t,(ROUTE[t]||'').length).push(t)}}
 if(i===4){leave();await sleep(300)}
 else if(i===3){G.load[a.s].shown=true;const q=$('q3');q.classList.remove('bump');void q.offsetWidth;q.classList.add('bump');await sleep(350)}
 }finally{elf.classList.remove('hop');busy=false;if(tut>=0&&a.i===tutSt()&&(!L.tutSteps[tut][5]||a[L.tutSteps[tut][5]])){tut++;tutShow()}else show()}}
function tap(i){const h=$('h'+i);if(over||busy)return;if(tut>=0&&i!==tutSt())return;let a=null;
 if(i===0&&G.mail.length)a={i,t:G.mail.shift()};
 else if(i===6&&L.mb2&&G.mail2.length)a={i,t:G.mail2.shift()};
 else if(i===1&&G.toyQ.length)a={i,t:G.toyQ.shift()};
 else if(i===2&&G.wrapQ.length)a={i,t:G.wrapQ.shift()};
 else if(i===3&&!G.away&&G.load.length<4&&G.ready.length){a={i,t:G.ready.shift(),s:G.load.length};G.load.push({shown:false})}
 else if(i===4&&!G.away&&G.load.length>0){G.away=true;a={i}}
 else if(i===7&&L.kiln){const now=performance.now(),hot=G.kiln.find(it=>it.start&&!it.claimed&&kPhase(it,now)==='zone');   // tap = take out a toy that is in the perfect zone, otherwise load the next one
  if(hot){hot.claimed=true;a={i,t:hot.t,it:hot,col:true}}
  else if(G.kilnQ.length&&G.kiln.length<L.kiln.cap){const it={t:G.kilnQ.shift(),start:0};G.kiln.push(it);a={i,t:it.t,it,load:true}}}
 else if(i===5&&L.asm&&(G.asm||G.asmQ.length)){const n=!G.asm;if(n)G.asm={t:G.asmQ.shift(),p:0};a={i,t:G.asm.t,load:n}}
 if(!a){h.classList.remove('no');void h.offsetWidth;h.classList.add('no');return}
 act(a)}
for(let i=0;i<8;i++)$('h'+i).onclick=()=>tap(i);

/* ---------- letters, clock ---------- */
function letter(){if(over)return;const box=L.mb2&&Math.random()<.5?G.mail2:G.mail;   // with two mailboxes each letter lands in either one
 if(box.length<9){box.push(L.types[Math.random()*L.types.length|0]);show()}else finish(false,'spill')}
function burnFx(){const st=$('stage'),[x,y]=L.kiln.in[1];
 [0,1,2].forEach(k=>{const d=document.createElement('div');d.className='sm';d.style.left=(x-3+k*3)+'%';d.style.top=y+'%';d.style.animationDelay=k*.15+'s';st.appendChild(d);setTimeout(()=>d.remove(),1800)});
 const p=document.createElement('div');p.className='pop';p.textContent='Burnt!';p.style.left=x+'%';p.style.top=(y-9)+'%';st.appendChild(p);setTimeout(()=>p.remove(),1500)}
function kilnTick(){if(!L.kiln)return;const now=performance.now(),total=kHeat()+kZone();   // the kiln has its own clock: it keeps running while the elf is busy and during the tutorial
 G.kiln.slice().forEach(it=>{const s=G.kiln.indexOf(it),b=$('kb'+s),ph=kPhase(it,now);
  if(b){b.style.display='block';b.style.setProperty('--z',kHeat()/total*100+'%');b.firstChild.style.clipPath='inset(0 '+(100-(it.start?Math.min(1,(now-it.start)/total):0)*100)+'% 0 0)';b.classList.toggle('zone',ph==='zone'&&!it.claimed)}
  if(ph==='burn'&&!it.claimed&&!it.burnt){it.burnt=true;burnFx();setTimeout(()=>{G.kiln.splice(G.kiln.indexOf(it),1);G.toyQ.push(it.t);show()},700)}});   // ruined: the letter goes back to the toy machine
 for(let s=G.kiln.length;s<L.kiln.cap;s++){const b=$('kb'+s);if(b){b.style.display='none';b.classList.remove('zone')}}
 const hot=G.kiln.some(it=>it.start&&!it.claimed&&!it.burnt&&kPhase(it,now)==='zone');if(hot!==kHot){kHot=hot;show()}}
function tick(){const p=Math.min(1,(performance.now()-T0)/DUR);
 $('tf').style.clipPath='inset(0 '+((1-(TM.fx0+p*(TM.fx1-TM.fx0)))*100).toFixed(2)+'% 0 0)';
 if(p>=1)finish(G.done>=L.stars[0])}

/* ---------- tutorials ----------
   step = [title, text, station to tap (0 mailbox, 1 toy machine, 2 wrapper, 3 sledge, 4 reindeer, 5 assembler, 6 second mailbox, 7 kiln; -1 = just a button), button label, element to pulse] */
const TS1=[
 ['Welcome to Santa\u2019s Workshop!','Ho ho ho! The letters are piling up and Christmas won\u2019t wait. Let\u2019s make our very first present together!',-1,'Let\u2019s go!'],
 ['Mailbox','Ho ho! A letter just arrived. Tap the Mailbox and the elf will fetch it to see which toy is wished for.',0,''],
 ['Toy Machine','Whirr, clank, pop! Tap the Toy Machine to make the toy from the letter.',1,''],
 ['Wrapping Machine','Time to make it sparkle! Tap the Wrapping Machine to dress the toy in paper and a bow.',2,''],
 ['Sledge','Tap the Sledge to tuck the gift in. There is room for up to 4 presents!',3,''],
 ['Reindeer','Tap the Reindeer and off they fly with every present on board. It doesn\u2019t need to be full!',4,''],
 ['Night Bar','This bar is the night. Watch it fill up: when the sun rises, the level is over!',-1,'Next','tm'],
 ['Present Counter','Deliver at least %GOAL% presents to save Christmas, but the more the merrier. Extra presents earn extra stars! The letters start arriving now!',-1,'Let\u2019s play!','sc']];
const TS2=[
 ['Welcome to the Big Workshop!','Ho ho! Two new toys are on the wish lists: Wooden Trains and Jack-in-the-Boxes. They need a brand new machine, so let\u2019s build one together!',-1,'Let\u2019s go!'],
 ['Mailbox','A letter just arrived and it wishes for a Wooden Train! Tap the Mailbox to fetch it.',0,''],
 ['Toy Machine','Tap the Toy Machine to dispense the train kit. Trains and Jack-in-the-Boxes are Tier 2 toys: they come as a parts kit and must be built at the Assembler before wrapping!',1,''],
 ['Assembler','This machine needs YOU! Tap it to drop the kit in, then keep tapping to crank until the bar fills. Walk away and it pauses!',5,'','','fin'],
 ['Wrapping Machine','Ta-da, it\u2019s built! The finished train slides out of the chute. Now tap the Wrapping Machine to wrap it.',2,''],
 ['Two Routes','Balls, Teddy Bears and Nutcrackers go Toy Machine \u2192 Wrapping Machine \u2192 Sledge. Trains and Jack-in-the-Boxes take the Assembler detour before wrapping. Deliver at least %GOAL% presents!',-1,'Let\u2019s play!']];
const TS3=[
 ['Welcome to the Workshop Floor!','Ho ho! From now on letters arrive in TWO mailboxes, and either one can fill up. Let\u2019s fetch one from each!',-1,'Let\u2019s go!'],
 ['Left Mailbox','A wish is waiting in the left Mailbox. Tap it to fetch the letter.',0,''],
 ['Right Mailbox','The Mailbox by the door gets letters too! Tap it to fetch its wish.',6,''],
 ['Keep Both Clear','Each Mailbox counts its waiting letters. If either one overflows, the night is lost! The machines work just like in level 2. Deliver at least %GOAL% presents!',-1,'Let\u2019s play!']];
const TS4=[
 ['Welcome to the Great Hall!','Ho ho! A new machine joins the line: the Kiln gives toys a lovely finished coat. Let\u2019s make a Rocking Horse!',-1,'Let\u2019s go!'],
 ['Mailbox','A letter just arrived and it wishes for a Rocking Horse! Tap the Mailbox to fetch it.',0,''],
 ['Toy Machine','Tap the Toy Machine to make the horse. Rocking Horses, Bikes and Pedal Cars can\u2019t be wrapped yet: they need the Kiln first!',1,''],
 ['Kiln','Tap the Kiln to slide the toy in. While it heats you can\u2019t take it out, so keep working! It holds two toys at once.',7,'','','load'],
 ['Kiln','Watch the bar above the Kiln: when it turns green, tap the Kiln to take the toy out. Wait too long and it burns!',7,'','','col'],
 ['Wrapping Machine','Perfect! Now tap the Wrapping Machine to wrap it.',2,''],
 ['Two Routes','Rocking Horse: Toy Machine \u2192 Kiln \u2192 Wrapping Machine. Bikes and Pedal Cars: Toy Machine \u2192 Assembler \u2192 Kiln \u2192 Wrapping Machine. Deliver at least %GOAL% presents!',-1,'Let\u2019s play!']];
LEVELS[4].tutSteps=TS4;
LEVELS[1].tutSteps=TS1;LEVELS[2].tutSteps=TS2;LEVELS[3].tutSteps=TS3;
const tutSt=()=>tut<0?-1:L.tutSteps[tut][2];
function tutShow(){const [h,p,s,btn,pl]=L.tutSteps[tut],b=$('tb');$('tut').style.display='block';$('tt').innerHTML='<b>'+h+'</b>'+p.replace('%GOAL%',L.stars[0]);
 b.style.display=btn?'inline-block':'none';b.textContent=btn;
 $('tm').classList.toggle('tp',pl==='tm');$('sc').classList.toggle('tp',pl==='sc');show()}
$('tb').onclick=()=>{if(tut<L.tutSteps.length-1){tut++;tutShow()}else begin()};$('ts').onclick=()=>begin();
function begin(){tut=-1;$('tut').style.display='none';$('tm').classList.remove('tp');$('sc').classList.remove('tp');try{localStorage.setItem('nadalTut'+lvl,'1')}catch(e){}
 T0=performance.now();L.letters.slice(1).forEach(s=>setTimeout(letter,s*1000));setInterval(tick,250);tick();show()}
function startGame(n){$('menu').classList.add('off');applyLevel(n);if(L.kiln)setInterval(kilnTick,100);chipUpdate();   // the kiln runs on its own clock, also during the tutorial
 let seen=false;try{seen=!!localStorage.getItem('nadalTut'+n)}catch(e){}
 const tu=L.tutorial&&TUT&&!(TUTONCE&&seen);G.mail=[tu&&L.first?L.first:L.types[Math.random()*L.types.length|0]];G.mail2=tu&&L.first2?[L.first2]:[];cnt();show();   // tutorials start with fixed letters
 if(tu){tut=0;tutShow()}else begin()}

/* ---------- boot: level 1 is shown behind the menu until a level is picked ---------- */
applyLevel(1);show();
/* level unlocking: a level opens once the previous one has been won (at least 1 star). Add ?unlock to the URL to open everything for testing. */
const stars=n=>{try{return +localStorage.getItem(LEVELS[n].key)||0}catch(e){return 0}};
const unlocked=n=>n===1||/[?&]unlock/.test(location.search)||stars(n-1)>=1;
let toastT;function lockedHint(n){const t=$('mtoast');t.textContent='Complete Level '+(n-1)+' to unlock Level '+n;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200);
 const h=$('lv'+n);h.classList.remove('no');void h.offsetWidth;h.classList.add('no')}
/* menu.jpg shows every level open with 3 gold stars. Locked levels get a grey house + padlock overlay on top (assets/menu/lockedN.png),
   and unearned stars get a grey star overlay (assets/menu/starsN.png, clipped so only the unearned ones show). Positions are % of the menu. */
const MENU={"2":{"locked":[63.616,64.683,9.226,20.37],"stars":[65.699,81.349,5.06,3.042]},"3":{"locked":[25.521,57.804,9.375,22.222],"stars":[27.753,76.323,5.134,3.042]},"4":{"locked":[28.795,21.032,9.077,19.577],"stars":[30.804,36.905,5.134,3.042]},"5":{"locked":[65.402,20.767,9.077,19.577],"stars":[67.336,36.64,5.134,3.042]},"6":{"locked":[42.932,25.0,14.583,32.011],"stars":[47.396,53.571,5.134,3.042]},"1":{"stars":[92.262,60.053,5.134,3.042]}};
const menu=$('menu');
for(const n in MENU){const m=MENU[n];
 if(m.locked)menu.insertAdjacentHTML('afterbegin','<img class="mo" id="lo'+n+'" alt="" src="assets/menu/locked'+n+'.png" style="left:'+m.locked[0]+'%;top:'+m.locked[1]+'%;width:'+m.locked[2]+'%">');
 menu.insertAdjacentHTML('afterbegin','<img class="mo" id="so'+n+'" alt="" src="assets/menu/stars'+n+'.png" style="display:none;left:'+m.stars[0]+'%;top:'+m.stars[1]+'%;width:'+m.stars[2]+'%">')}
[1,2,3,4,5,6].forEach(n=>{const lv=LEVELS[n],u=lv?unlocked(n):false,lo=$('lo'+n),so=$('so'+n);
 if(lo)lo.style.display=u?'none':'block';
 const k=lv?stars(n):0;if(so){so.style.display=u&&k<3?'block':'none';so.style.clipPath='inset(0 0 0 '+(k/3*100)+'%)'}
 const h=$('lv'+n);if(h){h.classList.toggle('lk',!u);h.onclick=()=>u?startGame(n):lockedHint(n)}});


/* ---------- Recruiting: assistants ----------
   An assistant is unlocked EITHER by reaching its number of total stars (sum of the best result of each level; nothing is spent)
   OR by paying jingle bells, the in-game currency, which is obtained by paying (simulated for now, see PACKS).
   Name, story and bonus stay hidden until the assistant is unlocked. One assistant at a time can be active and goes with the player
   to every level (its bonus is not wired yet). All numbers are placeholders. */
const ASSIST=[
 {id:'tio',name:'Tió de Nadal',origin:'Catalonia',stars:3,bells:50},
 {id:'befana',name:'La Befana',origin:'Italy',stars:6,bells:80},
 {id:'tomte',name:'El Tomte',origin:'Sweden',stars:9,bells:120},
 {id:'olentzero',name:'Olentzero',origin:'Basque Country',stars:12,bells:160},
 {id:'moroz',name:'Ded Moroz',origin:'Russia',stars:15,bells:220},
 {id:'reis',name:'The Three Kings',origin:'Spain',stars:18,bells:300}];
const FOLK={   // short folklore text of each assistant (the bonus line is still a placeholder)
 tio:'A smiling log with a red barretina who lives in Catalan homes from December 8th. Kids feed him and cover him with a blanket, then tap him with sticks, singing, until he drops the gifts.',
 befana:'A kindly old witch who flies on her broom on the night of January 5th. She fills the stockings of good children with sweets (and the naughty ones with coal) and sweeps the house before leaving.',
 tomte:'A small bearded gnome who guards the farm at night. At Christmas he expects a bowl of porridge with butter: forget it and he plays tricks, but treat him well and the farm prospers.',
 olentzero:'A jolly charcoal burner who comes down from the mountains on Christmas Eve, pipe in mouth, carrying a sack of toys and, they say, a bit of coal too.',
 moroz:'Grandfather Frost, with his long blue coat and ice staff, brings the New Year gifts together with his granddaughter Snegurochka. Whatever his staff touches freezes in place.',
 reis:'Melchior, Gaspar and Balthazar follow the star to Bethlehem and bring gifts on the night of January 5th. Kids leave their shoes by the window, with a treat for the kings and their camels.'};
const BONUS={tio:'Drops a free wrapped present every so often. Tap him to make it happen.',befana:'Sweeps the waiting letters straight into the toy machine.',tomte:'Keeps cranking the assembler while you are busy elsewhere.',olentzero:'Makes the kiln heat faster and widens its perfect zone.',moroz:'Tap him to freeze the night for a few seconds.',reis:'Unlocks a secret level.'};
ASSIST.forEach(a=>{a.folk=FOLK[a.id];a.bonus=BONUS[a.id]});
const RC={"cards":[[128,137,332,133],[507,137,330,133],[883,138,333,132],[127,309,333,132],[508,309,326,133],[884,310,333,131]],"alcove":[182,509,267,138]};   // card interiors + alcove, in px of the 1344x756 screen
const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
if(/[?&]rich/.test(location.search)){ls.set('nadalBells',999);Object.keys(LEVELS).forEach(n=>{try{localStorage.setItem(LEVELS[n].key,3)}catch(e){}})}   // testing: plenty of bells and all stars
const bellsOf=()=>ls.get('nadalBells',0);
const starsTotal=()=>Object.keys(LEVELS).reduce((s,n)=>s+stars(+n),0);
const PACKS=[[100,'0.99'],[300,'2.49'],[700,'4.99'],[1500,'9.99']];   // [bells, price in EUR]: simulated, no real payment
const ownedL=()=>ls.get('nadalOwned',[]),seenL=()=>ls.get('nadalSeen',[]);
const isOwned=a=>starsTotal()>=a.stars||ownedL().includes(a.id);   // by stars or bought with bells
const isNew=a=>isOwned(a)&&!seenL().includes(a.id);
const selId=()=>{const a=ASSIST.find(x=>x.id===ls.get('nadalAssist',null));return a&&isOwned(a)?a.id:null};
const BELL='<img src="assets/recruit/bell.png" alt="">';
const P=(x,y,w,h)=>'left:'+x/13.44+'%;top:'+y/7.56+'%;width:'+w/13.44+'%;height:'+h/7.56+'%';
function chipUpdate(){const c=$('chip'),s=selId();if(s){c.src='assets/recruit/portrait-'+s+'.webp';c.style.display='block'}else c.style.display='none'}
function menuCoins(){$('mcoins').innerHTML='<span>'+BELL+' '+bellsOf()+'</span><span>\u2605 '+starsTotal()+'</span>';$('rcb').classList.toggle('can',ASSIST.some(isNew))}   // dot on the button = something new to look at
const FR=RC.cards.map(([x,y,w,h])=>[x-10,y-10,w+20,h+20]);   // gold frames around the card interiors
const PLQ=[266,438];   // measured vertical centre of the name plaques (row 1, row 2)
const rec=document.createElement('div');rec.id='rec';
rec.innerHTML='<img class="bg" src="assets/recruit/screen.jpg" alt="">'
 +RC.cards.map((c,i)=>'<img class="lkc" id="rl'+i+'" alt="" src="assets/recruit/locked'+i+'.png" style="'+P(...c)+'">').join('')
 +'<img class="lkc" id="ral" alt="" src="assets/recruit/alcove-lock.png" style="'+P(...RC.alcove)+'"><img id="rp" alt="" style="'+P(150,506,332,176)+'">'
 +FR.map((f,i)=>'<div class="rc" id="rc'+i+'" style="'+P(...f)+'"><b class="act">\u2713</b><b class="new">NEW</b></div>').join('')
 +FR.map((f,i)=>'<div class="rt" id="rq'+i+'" style="'+P(f[0]+f[2]/2-82,PLQ[i<3?0:1]-14,164,28)+'"></div>').join('')
 +'<div class="rt" id="rn" style="'+P(748,502,282,42)+';font-size:1.85cqw"></div><div id="rb" style="'+P(592,560,572,84)+'"></div><div class="rt" id="rpr" style="'+P(592,648,330,44)+'"></div>'
 +'<div class="rt" id="rst" style="'+P(1052,507,122,30)+'">Story \u25B8</div>'
 +'<div class="rt" id="rbt" style="'+P(936,641,244,46)+'"></div><div class="rt" id="rs" style="'+P(180,713,150,30)+'"></div><div class="rt" id="rbl" style="'+P(366,712,176,32)+'"></div><div class="rt" id="rback" style="'+P(22,16,128,36)+'">\u25C0 Menu</div>'
 +'<div class="rt" id="rtoast" style="'+P(372,318,600,64)+'"></div>'
 +'<div class="mdl" id="shop"><div id="shp"><div class="sh">Jingle bells</div><div class="ss">Simulated purchases: no real payment yet</div><div id="spk">'+PACKS.map((p,i)=>'<div class="pk" data-i="'+i+'">'+BELL+'<b>'+p[0]+'</b><span>'+p[1]+' \u20AC</span></div>').join('')+'</div><div class="mbtn" id="scl">Close</div></div></div>'
 +'<div class="mdl" id="story"><div id="stp"><img id="sti" alt=""><div id="stt"><h2 id="sth"></h2><i id="sto"></i><p id="stf"></p><p id="stb"></p></div></div><div class="mbtn" id="stc">Close</div></div>'
 +'<div class="mdl" id="conf"><div id="cfp"><div id="cfm"></div><div id="cfb"><div class="mbtn" id="cfn">Cancel</div><div class="mbtn yes" id="cfy">Recruit</div></div></div></div>';
$('menu').insertAdjacentElement('afterend',rec);
$('menu').insertAdjacentHTML('beforeend','<div id="mcoins" style="'+P(100,34,126,54)+'"></div><div id="rcb" style="'+P(480,706,380,46)+'"><span>RECRUITING</span></div>');
let rview=0,rtT,pend=null;
function toast(t){const e=$('rtoast');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(rtT);rtT=setTimeout(()=>e.classList.remove('on'),2400)}
function recRender(){const sel=selId(),sf=starsTotal(),bl=bellsOf(),a=ASSIST[rview],o=isOwned(a);
 ASSIST.forEach((x,i)=>{const ow=isOwned(x),c=$('rc'+i);$('rl'+i).style.display=ow?'none':'block';
  c.classList.toggle('sel',i===rview);c.querySelector('.act').style.display=x.id===sel?'flex':'none';c.querySelector('.new').style.display=isNew(x)&&i!==rview?'flex':'none';
  $('rq'+i).innerHTML=ow?x.name:'\u2605 '+x.stars+' <em>or</em> '+BELL+' <span class="'+(bl>=x.bells?'ok':'no')+'">'+x.bells+'</span>'});
 if(o&&!seenL().includes(a.id))ls.set('nadalSeen',seenL().concat(a.id));   // looking at a new assistant clears its NEW tag
 const rp=$('rp');$('ral').style.display=o?'none':'block';rp.style.display=o?'block':'none';if(o)rp.src='assets/recruit/portrait-'+a.id+'.webp';
 $('rn').textContent=o?a.name:'???';
 $('rb').innerHTML=o?'<div class="fk"><i>'+a.origin+'</i> '+a.folk+'</div><b>'+a.bonus+'</b>':'<div class="fk"><i>Locked</i> A mysterious helper from far away. Unlock them to discover their story and what they can do for you.</div>';
 $('rst').style.display=o?'flex':'none';
 $('rpr').innerHTML='<div>'+(o?(a.id===sel?'Active in your levels':'Ready to join you'):'Reach <span class="no">\u2605 '+a.stars+'</span> (you have '+sf+')<br>or pay <span class="'+(bl>=a.bells?'ok':'no')+'">'+BELL+' '+a.bells+'</span>')+'</div>';
 const bt=$('rbt');bt.innerHTML=o?(a.id===sel?'DISMISS':'SELECT'):bl>=a.bells?'BUY '+BELL+' '+a.bells:'GET BELLS';
 $('rs').textContent=sf+' earned';$('rbl').innerHTML=BELL+' '+bl+' <u>+</u>'}
ASSIST.forEach((a,i)=>$('rc'+i).onclick=()=>{rview=i;recRender();menuCoins()});
function openShop(){$('shop').classList.add('on')}
$('rbt').onclick=()=>{const a=ASSIST[rview];
 if(!isOwned(a)){if(bellsOf()<a.bells){openShop();return}pend=a;$('cfm').innerHTML='Recruit this assistant for<br>'+BELL+' <b>'+a.bells+'</b> jingle bells?';$('conf').classList.add('on');return}
 ls.set('nadalAssist',selId()===a.id?null:a.id);recRender();menuCoins()};
$('cfn').onclick=()=>{$('conf').classList.remove('on');pend=null};
$('cfy').onclick=()=>{const a=pend;$('conf').classList.remove('on');pend=null;if(!a||bellsOf()<a.bells)return;
 ls.set('nadalBells',bellsOf()-a.bells);ls.set('nadalOwned',ownedL().concat(a.id));ls.set('nadalAssist',a.id);ls.set('nadalSeen',seenL().concat(a.id));
 recRender();menuCoins();toast(a.name+' joined your team!');if(navigator.vibrate)navigator.vibrate(20)};
$('rst').onclick=()=>{const a=ASSIST[rview];$('sti').src='assets/recruit/portrait-'+a.id+'.webp';$('sth').textContent=a.name;$('sto').textContent=a.origin;$('stf').textContent=a.folk;$('stb').textContent='Bonus: '+a.bonus;$('story').classList.add('on')};
$('stc').onclick=()=>$('story').classList.remove('on');
$('rbl').onclick=openShop;$('scl').onclick=()=>$('shop').classList.remove('on');
document.querySelectorAll('#rec .mdl').forEach(m=>m.addEventListener('click',e=>{if(e.target===m){m.classList.remove('on');if(m.id==='conf')pend=null}}));   // tap outside to close
$('spk').onclick=e=>{const k=e.target.closest('.pk');if(!k)return;ls.set('nadalBells',bellsOf()+PACKS[+k.dataset.i][0]);recRender();menuCoins()};   // simulated purchase
$('rback').onclick=()=>{rec.style.display='none';menuCoins()};
$('rcb').onclick=()=>{const n=ASSIST.findIndex(isNew),s=ASSIST.findIndex(a=>a.id===selId());rview=n>=0?n:Math.max(0,s);recRender();rec.style.display='block'};
menuCoins();
