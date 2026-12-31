/* ---------- Santa levels: he reads letters, then wraps, then brings the big sledge ---------- */
let santaAct=0;   // 0 = no Santa in this level
function say(text){const p=document.createElement('div');p.className='toast';p.textContent=text;st.append(p);setTimeout(()=>p.remove(),3500)}
function santaStart(){const C=L.santa;if(!C)return;santaAct=1;G.away=true;   // no sledge until act 3
 const add=c=>{const i=new Image();i.alt='';i.src=c.src;i.className='santa';place(i,c.rect);world.append(i);return i};
 const desk=add(C.desk),wrap=add(C.wrap),sl=$('sl');desk.classList.add('on');
 sl.style.transition='none';sl.style.transform=L.sledge.out;sl.style.opacity=0;
 let last=0;
 const timer=setInterval(()=>{
  if(over){clearInterval(timer);return}
  $('h3').style.display=$('h4').style.display=G.away?'none':'';
  if(!T0)return;const t=(performance.now()-T0)/1000;
  if(santaAct===1&&t>=C.help){santaAct=2;desk.classList.remove('on');wrap.classList.add('on');$('r7').style.visibility='hidden';say('Santa takes over the wrapping!');show()}
  if(santaAct!==2)return;
  if(G.wrapQ.length&&t-last>=C.every){last=t;const item=G.wrapQ.shift();show();fl(item+'2',L.belts[1][0],L.belts[1][1]).then(()=>{G.ready.push(item);show()})}
  if(t>=C.leave){santaAct=3;wrap.classList.remove('on');say('Santa is bringing the big sledge!');
   setTimeout(()=>{sl.style.transition='transform 2.6s cubic-bezier(.15,.45,.5,1),opacity .9s';sl.style.transform='none';sl.style.opacity=1;
    setTimeout(()=>{G.away=false;show()},2700)},1200)}},200)}
