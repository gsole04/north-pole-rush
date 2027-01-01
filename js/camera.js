/* ---------- tall levels: the camera follows the elf, markers stand in for the other floor ---------- */
const ICON=['\u2709\ufe0f','\ud83e\uddf8','\ud83c\udf81','\ud83d\udef7','\ud83e\udd8c','\u2699\ufe0f','\ud83c\udf85','\ud83d\udd25','\ud83e\udeb5'];
function camStart(){const box=$('marks');world.classList.add('tall');
 const up2=new Image();up2.src=L.frontUp;up2.id='front2';up2.alt='';world.append(up2);
 box.innerHTML=ICON.map((c,i)=>'<button type="button" class="mk" data-i="'+i+'" style="left:'+L.mx[i]+'%"><span>'+c+'</span><b></b><u><i></i><i></i></u></button>').join('');
 [...box.children].forEach(el=>el.onpointerdown=()=>{const i=+el.dataset.i;i===8?tioTap():tap(i)});
 const frame=()=>{const y=elf.offsetTop/world.offsetHeight*100,{up,down,y0,y1}=L.cam,t=Math.max(0,Math.min(1,(y-y0)/(y1-y0))),c=up+(down-up)*t;
  world.style.top=-2*c+'%';elf.style.height=L.elfH*(.9+.1*t)+'%';up2.style.display=y<66.5?'':'none';if(L.santa)$('sl').style.zIndex=y<86?10:2;   // elf walks behind the big sledge
  marks(t<.5);requestAnimationFrame(frame)};frame()}
/* [has something to do, badge text] for station i */
function need(i){switch(i){
 case 0:return [G.mail.length,G.mail.length];case 1:return [G.toyQ.length,G.toyQ.length];case 2:return [santaAct!==2&&G.wrapQ.length,G.wrapQ.length];
 case 3:return [!G.away&&G.ready.length&&G.load.length<CAP(),G.load.length+'/'+CAP()];case 4:return [!G.away&&G.load.length,G.load.length+'/'+CAP()];
 case 5:return [G.asm||G.asmQ.length,G.asm?Math.round(G.asm.p*100)+'%':G.asmQ.length];
 case 6:return [G.mail2.length,G.mail2.length];
 case 7:return [G.kilnQ.length||G.kiln.length,G.kilnQ.length||''];case 8:return [$('tio')&&tioWait<=0&&!busy,''];default:return [0,'']}}
function marks(upView){const now=performance.now();
 for(const el of $('marks').children){const i=+el.dataset.i,[on,text]=need(i),upper=(L.up||[1,5]).includes(i),show=!over&&!!on&&upper!==upView;
  el.classList.toggle('on',show);if(!show)continue;el.classList.toggle('top',upper);
  el.children[1].textContent=text;
  if(i===0||i===6)mailWarn(el,on);
  if(i===7){let hot=false,late=false;[...el.children[2].children].forEach((bar,s)=>{const it=G.kiln[s];bar.style.display=it?'block':'none';if(!it)return;
    const e=it.start?now-it.start:0,all=kHeat()+kZone();bar.style.setProperty('--p',Math.min(100,e/all*100)+'%');
    if(kPhase(it,now)==='zone'&&!it.claimed){hot=true;if(all-e<1200)late=true}});
   el.classList.toggle('hot',hot);el.classList.toggle('late',late)}}}
