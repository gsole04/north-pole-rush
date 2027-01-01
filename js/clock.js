/* ---------- letters, clock ---------- */
/* Every level has a fixed number of letters per complexity tier (L.mix), in random order but spread over the night. */
const TIERS=['bnk','tj','h','yc'];   // toy machine only, + assembler, + kiln, + both
let deck=[];
function deal(){const cards=[];L.mix.forEach((n,i)=>{const kinds=[...TIERS[i]].sort(()=>Math.random()-.5);
 for(let k=0;k<n;k++)cards.push([(k+Math.random())/n,kinds[k%kinds.length]])});
 deck=cards.sort((a,b)=>a[0]-b[0]).map(c=>c[1])}
/* next letter; a tutorial can ask for a given toy, which takes a card of the same tier */
function nextToy(want){if(!deck.length)return want||L.types[Math.random()*L.types.length|0];
 let i=0;if(want){i=deck.indexOf(want);if(i<0)i=Math.max(0,deck.findIndex(t=>TIERS.find(g=>g.includes(want)).includes(t)))}
 const [t]=deck.splice(i,1);return want||t}
function letter(){if(over)return;const box=L.mb2&&santaAct<2&&Math.random()<.5?G.mail2:G.mail;
 if(box.length<9){box.push(nextToy());show()}else finish(false,'spill')}
function burnFx(){const st=world,[x,y]=L.kiln.in[1];
 [0,1,2].forEach(k=>{const d=document.createElement('div');d.className='sm';d.style.left=(x-3+k*3)+'%';d.style.top=y+'%';d.style.animationDelay=k*.15+'s';st.appendChild(d);setTimeout(()=>d.remove(),1800)});
 const p=document.createElement('div');p.className='pop';p.textContent='Burnt!';p.style.left=x+'%';p.style.top=(y-9)+'%';st.appendChild(p);setTimeout(()=>p.remove(),1500)}
function kilnTick(){if(!L.kiln)return;const now=performance.now(),total=kHeat()+kZone();
 G.kiln.slice().forEach(it=>{const s=G.kiln.indexOf(it),b=$('kb'+s),ph=kPhase(it,now);
  if(b){b.style.display='block';b.style.setProperty('--z',kHeat()/total*100+'%');b.firstChild.style.clipPath='inset(0 '+(100-(it.start?Math.min(1,(now-it.start)/total):0)*100)+'% 0 0)';b.classList.toggle('zone',ph==='zone'&&!it.claimed)}
  if(ph==='burn'&&!it.claimed&&!it.burnt){it.burnt=true;burnFx();setTimeout(()=>{G.kiln.splice(G.kiln.indexOf(it),1);G.toyQ.push(it.t);show()},700)}});
 for(let s=G.kiln.length;s<L.kiln.cap;s++){const b=$('kb'+s);if(b){b.style.display='none';b.classList.remove('zone')}}
 const hot=G.kiln.some(it=>it.start&&!it.claimed&&!it.burnt&&kPhase(it,now)==='zone');if(hot!==kHot){kHot=hot;show()}}
function tick(){const p=Math.min(1,(performance.now()-T0)/DUR);
 $('tf').style.clipPath='inset(0 '+((1-(TM.fx0+p*(TM.fx1-TM.fx0)))*100).toFixed(2)+'% 0 0)';
 if(p>=1)finish(G.done>=L.stars[0])}

function startGame(n){$('menu').classList.add('off');applyLevel(n);if(L.kiln)setInterval(kilnTick,100);chipUpdate();tioSetup();if(L.tall)camStart();santaStart();countsStart();
 let seen=false;try{seen=!!localStorage.getItem('nadalTut'+n)}catch(e){}
 const tu=L.tutorial&&TUT&&!tutOff()&&!(TUTONCE&&seen);deal();G.mail=[nextToy(tu&&L.first)];G.mail2=tu&&L.first2?[L.first2]:[];cnt();show();
 if(tu){tut=0;tutShow()}else begin()}
