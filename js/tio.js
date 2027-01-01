/* ---------- assistant: Tio de Nadal ---------- */
/* Every so often he is ready: tap him, the elf hits him with a stick and a wrapped present drops out. */
const TIO={first:20000,every:30000,hits:3,spot:8};
let tioWait=TIO.first,tioOwed=0;   // tioOwed = presents waiting for room in a sledge
/* loads them by itself: at once, or when the sledge is back or has space */
function tioDeliver(){let n=0;
 while(!over&&tioOwed&&!G.away&&G.load.length<CAP()){tioOwed--;G.load.push({shown:true});n++}
 if(!n)return;const q=$('q3');q.classList.remove('bump');void q.offsetWidth;q.classList.add('bump');show()}
function tioSetup(){if(selId()!=='tio')return;
 const {x,y,nav}=L.tio,n=TIO.spot;
 L.st[n]=[x-9,y,1];   // where the elf stands, just left of him
 if(nav)nav.forEach(k=>L.nav.e.push(['s'+n,k]));
 world.insertAdjacentHTML('beforeend','<div id="tio" role="button" aria-label="Tio de Nadal" style="left:'+x+'%;top:'+y+'%"><img src="assets/recruit/portrait-tio.webp" alt=""><b>\u266a</b></div>'
  +'<div id="swing" style="left:'+(x-9)+'%;top:'+y+'%;height:'+L.elfH*1.02+'%">'+['ready','raise','hit'].map(f=>'<img class="'+f+'" src="assets/tio/elf-'+f+'.webp" alt="">').join('')+'</div>');
 $('tio').onclick=tioTap;
 setInterval(()=>{tioDeliver();if(!T0||over||tut>=0||tioWait<=0)return;tioWait-=250;if(tioWait<=0)$('tio').classList.add('ready')},250)}
function tioRestart(el){el.classList.remove('bonk');void el.offsetWidth;el.classList.add('bonk')}
async function tioTap(){const el=$('tio');if(over||busy||tut>=0)return;
 if(tioWait>0){tioRestart(el);return}
 busy=true;el.classList.remove('ready');show();
 const sw=$('swing'),pose=(f,ms)=>{sw.dataset.f=f;return sleep(ms)};
 try{await go(TIO.spot);
  elf.style.visibility='hidden';await pose('ready',300);
  for(let h=0;h<TIO.hits;h++){await pose('raise',360);sw.dataset.f='hit';tioRestart(el);tioPop('Toc!');await sleep(260)}
  await pose('ready',300);
  const t=L.types[Math.random()*L.types.length|0],{x,y}=L.tio,[sx,sy,sww,sh]=L.hs[3];
  await fl(t+'2',[x-4,y-9],[sx+sww/2,sy+sh/2]);
  tioOwed++;tioDeliver();
  tioWait=TIO.every}
 finally{delete sw.dataset.f;elf.style.visibility='';busy=false;show()}}
function tioPop(t){const p=document.createElement('div');p.className='pop';p.textContent=t;p.style.left=L.tio.x+'%';p.style.top=(L.tio.y-(L.tall?10:19))+'%';world.append(p);setTimeout(()=>p.remove(),900)}
