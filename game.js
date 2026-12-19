const S={
 "b0": "assets/toys/ball.png",
 "b2": "assets/toys/ball-wrapped.png",
 "n0": "assets/toys/nutcracker.png",
 "n2": "assets/toys/nutcracker-wrapped.png",
 "k0": "assets/toys/teddy.png",
 "k2": "assets/toys/teddy-wrapped.png",
 "mail": "assets/mailbox.png",
 "mail2": "assets/mailbox-full.png"
},TM={"fx0": 0.06804281345565749, "fx1": 0.9533639143730887},MB={"sp": [[1.6, 62, 11.38, 33], [0.93, 62.04, 14.47, 36.3]], "hs": [[1.6, 62, 12, 33], [0.93, 62, 13.8, 36.34]]};
const H={b:10,n:17,k:13},R={"b0": 0.89, "b2": 1.0, "k0": 0.997, "k2": 1.0, "n0": 1.0, "n2": 0.97},ST=[[17.5,94,-1],[43,80,-1],[56.5,72,1],[56,90,1],[80,80,1]],B1=[[34.5,56],[38,63]],B2=[[65.5,56],[62,62]],DUR=180000,GOAL=10,STARS=[10,14,18],AWAY=8000,OUT='translate(41.7%,-35.7%) scale(.7)';
const $=id=>document.getElementById(id),st=$('stage'),elf=$('elf'),sleep=ms=>new Promise(r=>setTimeout(r,ms)),rnd=()=>'bnk'[Math.random()*3|0];
const G={mail:[rnd()],toyQ:[],wrapQ:[],ready:[],load:[],away:false,done:0};
let ex=ST[0][0],ey=ST[0][1],busy=false,over=false,ovm=null,T0=0;
function mk(src,x,y,h){const i=new Image();i.src=src;i.className='it';i.style.height=h+'%';i.style.left=x+'%';i.style.top=y+'%';st.append(i);return i}
function fade(i){i.style.opacity=0;setTimeout(()=>i.remove(),600)}
async function flow(src,a,b,h){const x=mk(src,a[0],a[1],h);x.style.animation='none';x.style.opacity=0;x.style.transform='translate(-50%,-50%) scale(.4)';void x.offsetWidth;
 x.style.transition='left 1.1s linear,top 1.1s linear,transform .7s,opacity .3s';x.style.opacity=1;x.style.transform='translate(-50%,-50%) scale(1)';x.style.left=b[0]+'%';x.style.top=b[1]+'%';
 await sleep(1150);fade(x)}
function cnt(){const s=$('sn');s.textContent=G.done+' / '+GOAL;s.classList.toggle('ok',G.done>=GOAL);s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')}
function finish(win,why){if(over)return;over=true;show();const n=G.done,s=win?(n>=STARS[2]?3:n>=STARS[1]?2:1):0;
 $('et').textContent=win?'Merry Christmas!':why==='spill'?'The mailbox overflowed!':'Sunrise!';
 $('es').innerHTML=win?[1,2,3].map(i=>'<span style="color:'+(i<=s?'#ffd54a':'rgba(255,255,255,.28)')+'">\u2605</span>').join(''):'';
 $('en').textContent=win?n+' presents delivered':n+' of '+GOAL+' delivered';$('end').classList.add('on');
 if(s){try{if(s>(+localStorage.getItem('nadalL1')||0))localStorage.setItem('nadalL1',s)}catch(e){}}}
function menuStars(){let n=0;try{n=+localStorage.getItem('nadalL1')||0}catch(e){}
 [93.15,95,96.8].forEach((x,i)=>{if(i<n)$('menu').insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" style="position:absolute;left:'+x+'%;top:61.2%;width:1.55%;aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none"><path d="M12 1.5l3.1 6.9 7.4.8-5.6 5 1.6 7.4L12 17.8 5.5 21.6l1.6-7.4-5.6-5 7.4-.8z" fill="#ffcf3d" stroke="#8a5a00" stroke-width="1.6" stroke-linejoin="round"/></svg>')})}
function setMail(o){if(o===ovm)return;ovm=o;const m=$('mail'),g=MB.sp[+o],h=MB.hs[+o],hs=$('h0');
 m.src=o?S.mail2:S.mail;m.style.left=g[0]+'%';m.style.top=g[1]+'%';m.style.width=g[2]+'%';m.style.height=g[3]+'%';
 hs.style.left=h[0]+'%';hs.style.top=h[1]+'%';hs.style.width=h[2]+'%';hs.style.height=h[3]+'%'}
function show(){
 const full=!G.away&&G.load.length>0,ok=!over,ov=G.mail.length>=8,
 on=[G.mail.length>0,G.toyQ.length>0,G.wrapQ.length>0,!G.away&&G.load.length<4&&G.ready.length>0].map(v=>v&&ok);
 setMail(ov);$('r0').classList.toggle('on',on[0]&&!ov);$('r5').classList.toggle('on',on[0]&&ov);
 [1,2,3].forEach(i=>$('r'+i).classList.toggle('on',on[i]));$('r4').classList.toggle('on',full&&ok);
 const q=$('q0');q.textContent=G.mail.length;q.classList.toggle('z',!G.mail.length);
 $('q3').textContent=G.load.filter(x=>x.shown).length+'/4'}
async function go(i){const [x,y,f]=ST[i],dx=x-ex,dist=Math.hypot(dx,(y-ey)*.56),ms=dist<1?0:350+dist*22;
 if(ms){elf.classList.toggle('f',dx<0);elf.style.transitionDuration=ms+'ms';elf.classList.add('walk');elf.style.left=x+'%';elf.style.top=y+'%';ex=x;ey=y;await sleep(ms);elf.classList.remove('walk')}
 elf.classList.toggle('f',f<0)}
async function leave(){const s=$('sl');
 G.done+=G.load.length;cnt();
 s.style.transition='transform 2.6s cubic-bezier(.5,0,.85,.55),opacity .9s 1.7s';s.style.transform=OUT;s.style.opacity=0;await sleep(2700);
 G.load=[];show();await sleep(AWAY);
 s.style.transition='transform 2.6s cubic-bezier(.15,.45,.5,1),opacity .9s';s.style.transform='none';s.style.opacity=1;await sleep(2700);
 G.away=false;show()}
async function act(a){busy=true;show();const i=a.i,t=a.t;
 try{await go(i);elf.classList.add('hop');
 if(i===0){const c=$('card');c.innerHTML='<img src="'+S[t+'0']+'" alt="">';c.className='show';await sleep(950);c.className='';G.toyQ.push(t)}
 if(i===1){await flow(S[t+'0'],B1[0],B1[1],H[t]*R[t+'0']);G.wrapQ.push(t)}
 if(i===2){await flow(S[t+'2'],B2[0],B2[1],H[t]*R[t+'2']);G.ready.push(t)}
 if(i===4){leave();await sleep(300)}
 else if(i===3){G.load[a.s].shown=true;const q=$('q3');q.classList.remove('bump');void q.offsetWidth;q.classList.add('bump');await sleep(350)}
 }finally{elf.classList.remove('hop');busy=false;show()}}
function tap(i){const h=$('h'+i);if(over||busy)return;let a=null;
 if(i===0&&G.mail.length)a={i,t:G.mail.shift()};
 else if(i===1&&G.toyQ.length)a={i,t:G.toyQ.shift()};
 else if(i===2&&G.wrapQ.length)a={i,t:G.wrapQ.shift()};
 else if(i===3&&!G.away&&G.load.length<4&&G.ready.length){a={i,t:G.ready.shift(),s:G.load.length};G.load.push({shown:false})}
 else if(i===4&&!G.away&&G.load.length>0){G.away=true;a={i}}
 if(!a){h.classList.remove('no');void h.offsetWidth;h.classList.add('no');return}
 act(a)}
for(let i=0;i<5;i++)$('h'+i).onclick=()=>tap(i);
function spawn(){if(over)return;if(G.mail.length<9){G.mail.push(rnd());show()}else{finish(false,'spill');return}setTimeout(spawn,Math.max(5500,10000-G.done*300))}
function tick(){const p=Math.min(1,(performance.now()-T0)/DUR);
 $('tf').style.clipPath='inset(0 '+((1-(TM.fx0+p*(TM.fx1-TM.fx0)))*100).toFixed(2)+'% 0 0)';
 if(p>=1)finish(G.done>=GOAL)}
elf.style.left=ex+'%';elf.style.top=ey+'%';show();function startGame(){T0=performance.now();setTimeout(spawn,5000);setInterval(tick,250);tick();$('menu').classList.add('off')}
$('lv1').onclick=startGame;menuStars();
