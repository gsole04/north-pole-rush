/* ---------- boot ---------- */
applyLevel(1);show();
const stars=n=>{try{return +localStorage.getItem(LEVELS[n].key)||0}catch(e){return 0}};
const unlocked=n=>n===1||/[?&]unlock/.test(location.search)||stars(n-1)>=1;
let toastT;function lockedHint(n){const t=$('mtoast');t.textContent='Complete Level '+(n-1)+' to unlock Level '+n;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200);
 const h=$('lv'+n);h.classList.remove('no');void h.offsetWidth;h.classList.add('no')}
const MENU={"2":{"locked":[63.616,64.683,9.226,20.37],"stars":[65.699,81.349,5.06,3.042]},"3":{"locked":[25.521,57.804,9.375,22.222],"stars":[27.753,76.323,5.134,3.042]},"4":{"locked":[28.795,21.032,9.077,19.577],"stars":[30.804,36.905,5.134,3.042]},"5":{"locked":[65.402,20.767,9.077,19.577],"stars":[67.336,36.64,5.134,3.042]},"6":{"locked":[42.932,25.0,14.583,32.011],"stars":[47.396,53.571,5.134,3.042]},"1":{"stars":[92.262,60.053,5.134,3.042]}};
const menu=$('menu');
for(const n in MENU){const m=MENU[n];
 if(m.locked)menu.insertAdjacentHTML('afterbegin','<img class="mo" id="lo'+n+'" alt="" src="assets/menu/locked'+n+'.png" style="left:'+m.locked[0]+'%;top:'+m.locked[1]+'%;width:'+m.locked[2]+'%">');
 menu.insertAdjacentHTML('afterbegin','<img class="mo" id="so'+n+'" alt="" src="assets/menu/stars'+n+'.png" style="display:none;left:'+m.stars[0]+'%;top:'+m.stars[1]+'%;width:'+m.stars[2]+'%">')}
[1,2,3,4,5,6].forEach(n=>{const lv=LEVELS[n],u=lv?unlocked(n):false,lo=$('lo'+n),so=$('so'+n);
 if(lo)lo.style.display=u?'none':'block';
 const k=lv?stars(n):0;if(so){so.style.display=u&&k<3?'block':'none';so.style.clipPath='inset(0 0 0 '+(k/3*100)+'%)'}
 const h=$('lv'+n);if(h){h.classList.toggle('lk',!u);h.onclick=()=>u?startGame(n):lockedHint(n)}});
/* The locked houses and earned stars are painted into the map, so it all scales as one picture and nothing can drift. */
(async()=>{const map=new Image();map.src='assets/menu/map.jpg';
 const over=[...menu.querySelectorAll('img.mo')].filter(i=>i.style.display!=='none');
 try{
  await Promise.all([map,...over].map(i=>i.decode()));
  const c=document.createElement('canvas'),W=c.width=map.naturalWidth,H=c.height=map.naturalHeight,g=c.getContext('2d');
  g.drawImage(map,0,0);
  for(const i of over){const n=i.id.slice(2),star=i.id.startsWith('so'),[x,y]=MENU[n][star?'stars':'locked'];
   const cut=star?Math.round(stars(+n)/3*i.naturalWidth):0,dx=Math.round(x/100*W),dy=Math.round(y/100*H),w=i.naturalWidth-cut;
   const k=star?MENU[n].stars[2]/100*W/i.naturalWidth:1;   // locked art is already at the map's scale
   g.drawImage(i,cut,0,w,i.naturalHeight,dx+cut*k,dy,w*k,i.naturalHeight*k)}
  menu.style.backgroundImage='url('+c.toDataURL('image/jpeg',.94)+')';
  over.forEach(i=>i.style.display='none');
 }catch(e){}   // if the browser refuses, the separate images stay as they are
})();
