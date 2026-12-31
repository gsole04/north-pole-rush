/* ---------- elf and actions ---------- */
function route(a,b){
 const N=L.nav,P={};ST.forEach((s,i)=>P['s'+i]=s);Object.assign(P,N.n);const adj={},d={['s'+a]:0},prev={},q=new Set(Object.keys(P));
 const dist=(u,v)=>Math.hypot(P[u][0]-P[v][0],(P[u][1]-P[v][1])*(L.tall?1.126:.56));
 N.e.forEach(([u,v])=>{(adj[u]=adj[u]||[]).push(v);(adj[v]=adj[v]||[]).push(u)});
 while(q.size){let u=null;q.forEach(k=>{if(d[k]!==undefined&&(u===null||d[k]<d[u]))u=k});if(u===null||u==='s'+b)break;q.delete(u);
  (adj[u]||[]).forEach(v=>{const nd=d[u]+dist(u,v);if(d[v]===undefined||nd<d[v]){d[v]=nd;prev[v]=u}})}
 const r=[];for(let k='s'+b;k&&k!=='s'+a;k=prev[k])r.unshift(P[k]);return r}
async function go(i){const pts=L.nav&&i!==cur?route(cur,i):[ST[i]];cur=i;elf.style.transitionTimingFunction=L.nav?'linear':'';
 const k=L.tall?1.126:.56;
 for(const [x,y,,slow=1] of pts){const dx=x-ex,dist=Math.hypot(dx,(y-ey)*k),ms=dist<1?0:((L.nav?60:350)+dist*22)*slow;
  if(ms){elf.classList.toggle('f',dx<0);elf.style.transitionDuration=ms+'ms';elf.classList.add('walk');elf.style.left=x+'%';elf.style.top=y+'%';ex=x;ey=y;await sleep(ms);elf.classList.remove('walk')}}
 elf.classList.toggle('f',ST[i][2]<0)}
async function leave(){G.done+=G.load.length;cnt();
 if(L.sledge){const s=$('sl');
  s.style.transition='transform 2.6s cubic-bezier(.5,0,.85,.55),opacity .9s 1.7s';s.style.transform=L.sledge.out;s.style.opacity=0;await sleep(2700);
  G.load=[];show();await sleep(AWAY);
  s.style.transition='transform 2.6s cubic-bezier(.15,.45,.5,1),opacity .9s';s.style.transform='none';s.style.opacity=1;await sleep(2700)}
 else{const d=$('dim');d.style.opacity=1;await sleep(2700);G.load=[];show();await sleep(AWAY+2000);d.style.opacity=0;await sleep(700)}
 G.away=false;show()}
async function act(a){busy=true;show();const i=a.i,t=a.t;
 try{await go(i);elf.classList.add('hop');
 if(i===0||i===6){const c=$('card');place(c,i===6?L.mb2.card:L.card);c.innerHTML='<img src="'+S[fin(t)]+'" alt="">';c.className='show';await sleep(950);c.className='';G.toyQ.push(t)}
 if(i===1){await fl(t+'0',L.belts[0][0],L.belts[0][1]);nextQ(t,0).push(t)}
 if(i===2){await fl(t+'2',L.belts[1][0],L.belts[1][1]);G.ready.push(t)}
 if(i===5){const m=G.asm;
  if(a.load)await fl(t+'0',L.asm.drop[0],L.asm.drop[1]);
  else{m.p=Math.min(1,Math.round((m.p+1/CRANK)*CRANK)/CRANK);show();await sleep(260);
   if(m.p>=1){G.asm=null;show();await fl(K(t,'a'),L.asm.belt[0],L.asm.belt[1]);nextQ(t,1).push(t);a.fin=true}}}
 if(i===7){const it=a.it;
  if(a.load){await fl(K(t,'a'),L.kiln.in[0],L.kiln.in[1]);it.start=performance.now()}
  else{await fl(t+'k',L.kiln.in[1],L.kiln.in[0]);G.kiln.splice(G.kiln.indexOf(it),1);nextQ(t,(ROUTE[t]||'').length).push(t)}}
 if(i===4){leave();await sleep(300)}
 else if(i===3){G.load[a.s].shown=true;const q=$('q3');q.classList.remove('bump');void q.offsetWidth;q.classList.add('bump');await sleep(350)}
 }finally{elf.classList.remove('hop');busy=false;if(tut>=0&&a.i===tutSt()&&(!L.tutSteps[tut][5]||a[L.tutSteps[tut][5]])){tut++;tutShow()}else show()}}
function tap(i){const h=$('h'+i);if(over||busy)return;if(tut>=0&&i!==tutSt())return;let a=null;
 if(i===0&&G.mail.length)a={i,t:G.mail.shift()};
 else if(i===6&&L.mb2&&G.mail2.length)a={i,t:G.mail2.shift()};
 else if(i===1&&G.toyQ.length)a={i,t:G.toyQ.shift()};
 else if(i===2&&santaAct!==2&&G.wrapQ.length)a={i,t:G.wrapQ.shift()};
 else if(i===3&&!G.away&&G.load.length<CAP()&&G.ready.length){a={i,t:G.ready.shift(),s:G.load.length};G.load.push({shown:false})}
 else if(i===4&&!G.away&&G.load.length>0){G.away=true;a={i}}
 else if(i===7&&L.kiln){const now=performance.now(),hot=G.kiln.find(it=>it.start&&!it.claimed&&kPhase(it,now)==='zone');
  if(hot){hot.claimed=true;a={i,t:hot.t,it:hot,col:true}}
  else if(G.kilnQ.length&&G.kiln.length<L.kiln.cap){const it={t:G.kilnQ.shift(),start:0};G.kiln.push(it);a={i,t:it.t,it,load:true}}}
 else if(i===5&&L.asm&&(G.asm||G.asmQ.length)){const n=!G.asm;if(n)G.asm={t:G.asmQ.shift(),p:0};a={i,t:G.asm.t,load:n}}
 if(!a){h.classList.remove('no');void h.offsetWidth;h.classList.add('no');return}
 act(a)}
for(let i=0;i<8;i++)$('h'+i).onclick=()=>tap(i);
