/* ---------- level setup ---------- */
function place(el,g){el.style.left=g[0]+'%';el.style.top=g[1]+'%';if(g.length>2){el.style.width=g[2]+'%';el.style.height=g[3]+'%'}}
function applyLevel(n){L=LEVELS[n];lvl=n;ST=L.st;ex=ST[0][0];ey=ST[0][1];cur=0;ovm=null;
 world.style.backgroundImage='url('+L.scene+')';
 for(let i=0;i<5;i++)place($('h'+i),L.hs[i]);
 const r6=$('r6');if(L.asm){r6.src=L.asm.ring[0];place(r6,L.asm.ring[1]);r6.style.display=''}else r6.style.display='none';
 const b2=L.mb2,h6=$('h6'),r7=$('r7'),q6=$('q6');
 if(b2){place(h6,b2.hs);h6.style.display='block';r7.src=b2.ring[0];place(r7,b2.ring[1]);r7.style.display='';place(q6,b2.q);q6.style.display=''}else{h6.style.display='none';r7.style.display='none';q6.style.display='none';$('mail2').style.display='none'}
 const kl=L.kiln,h7=$('h7'),r8=$('r8');if(kl){place(h7,kl.hs);h7.style.display='block';r8.src=kl.ring[0];place(r8,kl.ring[1]);r8.style.display='';kl.bars.forEach((p,s)=>{const b=$('kb'+s);place(b,p.slice(0,2));b.style.width=p[2]+'%';b.style.height=p[3]+'%'})}else{h7.style.display='none';r8.style.display='none';$('kb0').style.display=$('kb1').style.display='none'}
 const h5=$('h5');if(L.asm){place(h5,L.asm.hs);h5.style.display='block';place($('ab'),L.asm.bar)}else h5.style.display='none';
 $('tut').classList.toggle('r2',!!L.tutR);
 for(let i=0;i<6;i++){const r=$('r'+i);r.src=L.rings[i][0];place(r,L.rings[i][1])}
 const si=$('slimg');if(L.sledge){si.style.display='';si.src=L.sledge.src;place(si,L.sledge.pos)}else si.style.display='none';
 if(L.dim){$('dimS').setAttribute('points',L.dim.s);$('dimR').setAttribute('points',L.dim.r)}
 place($('q3'),L.q3);place($('q0'),L.q0);place($('card'),L.card);
 $('front').src=L.front||PX;$('front').style.display=L.front?'':'none';
 elf.style.height=L.elfH+'%';elf.style.left=ex+'%';elf.style.top=ey+'%'}

/* ---------- helpers ---------- */
function mk(src,x,y,h){const i=new Image();i.src=src;i.className='it';i.style.height=h*L.toyScale+'%';i.style.left=x+'%';i.style.top=y+'%';world.append(i);return i}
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
const nextQ=(t,done)=>{const r=(ROUTE[t]||'').slice(done)[0];return r==='a'?G.asmQ:r==='k'?G.kilnQ:G.wrapQ};
const K=(t,f)=>S[t+f]?t+f:t+'0';
const fin=t=>S[t+'k']?t+'k':S[t+'a']?t+'a':t+'0';
const ht=k=>H[k[0]]*(R[k]||1);
const fl=(k,a,b)=>flow(S[k],a,b,ht(k));
const KB={heat:1,zone:1};
const kHeat=()=>L.kiln.heat*KB.heat,kZone=()=>L.kiln.zone*KB.zone;
let kHot=false;
function kPhase(it,now){if(!it.start)return 'load';const e=now-it.start;return e<kHeat()?'heat':(e<kHeat()+kZone()||tut>=0)?'zone':'burn'}
function mailWarn(el,n){el.classList.toggle('warn',n===7);el.classList.toggle('danger',n>=8)}
let mailPeak=0;
function show(){
 mailWarn($('q0'),G.mail.length);mailWarn($('q6'),G.mail2.length);
 const top=Math.max(G.mail.length,G.mail2.length);if(top>=8&&mailPeak<8&&!over&&navigator.vibrate)navigator.vibrate([60,60,60]);mailPeak=top;
 const full=!G.away&&G.load.length>0,ok=!over,ov=G.mail.length>=8,
 on=[G.mail.length>0,G.toyQ.length>0,G.wrapQ.length>0,!G.away&&G.load.length<CAP()&&G.ready.length>0].map((v,i)=>v&&ok&&(tut<0||i===tutSt()));
 setMail(ov);$('r0').classList.toggle('on',on[0]&&!ov);$('r5').classList.toggle('on',on[0]&&ov);
 [1,2,3].forEach(i=>$('r'+i).classList.toggle('on',on[i]));$('r4').classList.toggle('on',full&&ok&&(tut<0||tutSt()===4));
 const q=$('q0');q.textContent=G.mail.length;q.classList.toggle('z',!G.mail.length);
 $('q3').textContent=G.load.filter(x=>x.shown).length+'/'+CAP();
 if(L.mb2){setMail2(G.mail2.length>=8);$('r7').classList.toggle('on',ok&&G.mail2.length>0&&(tut<0||tutSt()===6));const q=$('q6');q.textContent=G.mail2.length;q.classList.toggle('z',!G.mail2.length)}
 if(L.asm){const w=!!G.asm;$('ab').style.display=w?'block':'none';if(w)$('abf').style.width=G.asm.p*100+'%';
  $('r6').classList.toggle('on',ok&&(w||G.asmQ.length>0)&&(tut<0||tutSt()===5))}
 if(L.kiln){const r8=$('r8');r8.classList.toggle('on',ok&&((G.kilnQ.length>0&&G.kiln.length<L.kiln.cap)||kHot)&&(tut<0||tutSt()===7));r8.classList.toggle('hot',kHot)}}
