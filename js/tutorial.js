/* ---------- tutorial engine (the steps live in js/levels/) ---------- */
const tutSt=()=>tut<0?-1:L.tutSteps[tut][2];
function tutShow(){const [h,p,s,btn,pl]=L.tutSteps[tut],b=$('tb');$('tut').style.display='block';$('tt').innerHTML='<b>'+h+'</b>'+p.replace('%GOAL%',L.stars[0]);
 b.style.display=btn?'inline-block':'none';b.textContent=btn;
 $('tm').classList.toggle('tp',pl==='tm');$('sc').classList.toggle('tp',pl==='sc');show()}
$('tb').onclick=()=>{if(tut<L.tutSteps.length-1){tut++;tutShow()}else begin()};$('ts').onclick=()=>begin();
function begin(){tut=-1;$('tut').style.display='none';$('tm').classList.remove('tp');$('sc').classList.remove('tp');try{localStorage.setItem('nadalTut'+lvl,'1')}catch(e){}
 T0=performance.now();L.letters.slice(1).forEach(s=>setTimeout(letter,s*1000));setInterval(tick,250);tick();show()}
