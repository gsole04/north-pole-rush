/* ---------- Recruiting: assistants ---------- */
const ASSIST=[
 {id:'tio',name:'Tió de Nadal',origin:'Catalonia',stars:3,bells:50},
 {id:'befana',name:'La Befana',origin:'Italy',stars:6,bells:80},
 {id:'tomte',name:'El Tomte',origin:'Sweden',stars:9,bells:120},
 {id:'olentzero',name:'Olentzero',origin:'Basque Country',stars:12,bells:160},
 {id:'moroz',name:'Ded Moroz',origin:'Russia',stars:15,bells:220},
 {id:'reis',name:'The Three Kings',origin:'Spain',stars:18,bells:300}];
const FOLK={
 tio:'A smiling log with a red barretina who lives in Catalan homes from December 8th. Kids feed him and cover him with a blanket, then tap him with sticks, singing, until he drops the gifts.',
 befana:'A kindly old witch who flies on her broom on the night of January 5th. She fills the stockings of good children with sweets (and the naughty ones with coal) and sweeps the house before leaving.',
 tomte:'A small bearded gnome who guards the farm at night. At Christmas he expects a bowl of porridge with butter: forget it and he plays tricks, but treat him well and the farm prospers.',
 olentzero:'A jolly charcoal burner who comes down from the mountains on Christmas Eve, pipe in mouth, carrying a sack of toys and, they say, a bit of coal too.',
 moroz:'Grandfather Frost, with his long blue coat and ice staff, brings the New Year gifts together with his granddaughter Snegurochka. Whatever his staff touches freezes in place.',
 reis:'Melchior, Gaspar and Balthazar follow the star to Bethlehem and bring gifts on the night of January 5th. Kids leave their shoes by the window, with a treat for the kings and their camels.'};
const BONUS={tio:'Drops a free wrapped present every so often. Tap him to make it happen.',befana:'Sweeps the waiting letters straight into the toy machine.',tomte:'Keeps cranking the assembler while you are busy elsewhere.',olentzero:'Makes the kiln heat faster and widens its perfect zone.',moroz:'Tap him to freeze the night for a few seconds.',reis:'Unlocks a secret level.'};
ASSIST.forEach(a=>{a.folk=FOLK[a.id];a.bonus=BONUS[a.id]});
const RC={"cards":[[128,137,332,133],[507,137,330,133],[883,138,333,132],[127,309,333,132],[508,309,326,133],[884,310,333,131]],"alcove":[182,509,267,138]};
const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
if(/[?&]rich/.test(location.search)){ls.set('nadalBells',999)}
const bellsOf=()=>ls.get('nadalBells',0);
const starsTotal=()=>Object.keys(LEVELS).reduce((s,n)=>s+stars(+n),0);
const PACKS=[[100,'0.99'],[300,'2.49'],[700,'4.99'],[1500,'9.99']];
const ownedL=()=>ls.get('nadalOwned',[]),seenL=()=>ls.get('nadalSeen',[]);
const isOwned=a=>starsTotal()>=a.stars||ownedL().includes(a.id);
const isNew=a=>isOwned(a)&&!seenL().includes(a.id);
const selId=()=>{const a=ASSIST.find(x=>x.id===ls.get('nadalAssist',null));return a&&isOwned(a)?a.id:null};
const BELL='<img src="assets/recruit/bell.png" alt="">';
const P=(x,y,w,h)=>'left:'+x/13.44+'%;top:'+y/7.56+'%;width:'+w/13.44+'%;height:'+h/7.56+'%';
function chipUpdate(){const c=$('chip'),s=selId();if(s){c.src='assets/recruit/portrait-'+s+'.webp';c.style.display='block'}else c.style.display='none'}
function menuCoins(){$('mcoins').innerHTML='<span>'+BELL+' '+bellsOf()+'</span><span>\u2605 '+starsTotal()+'</span>';$('rcb').classList.toggle('can',ASSIST.some(isNew))}
const FR=RC.cards.map(([x,y,w,h])=>[x-10,y-10,w+20,h+20]);
const PLQ=[266,438];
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
st.append($('shop'));
$('menu').insertAdjacentHTML('beforeend','<div id="mcoins" style="'+P(100,34,126,54)+'"></div><div id="rcb" class="mb" role="button" aria-label="Recruit" style="'+P(500,630,108,122)+'"><img src="assets/menu/btn-recruit.png" alt=""></div>'
 +'<div id="shb" class="mb" role="button" aria-label="Shop" style="'+P(618,630,108,122)+'"><img src="assets/menu/btn-shop.png" alt=""></div>'
 +'<div id="stgb" class="mb" role="button" aria-label="Settings" style="'+P(736,630,108,122)+'"><img src="assets/menu/btn-settings.png" alt=""></div>');
let rview=0,rtT,pend=null;
function toast(t){const e=$('rtoast');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(rtT);rtT=setTimeout(()=>e.classList.remove('on'),2400)}
function recRender(){const sel=selId(),sf=starsTotal(),bl=bellsOf(),a=ASSIST[rview],o=isOwned(a);
 ASSIST.forEach((x,i)=>{const ow=isOwned(x),c=$('rc'+i);$('rl'+i).style.display=ow?'none':'block';
  c.classList.toggle('sel',i===rview);c.querySelector('.act').style.display=x.id===sel?'flex':'none';c.querySelector('.new').style.display=isNew(x)&&i!==rview?'flex':'none';
  $('rq'+i).innerHTML=ow?x.name:'\u2605 '+x.stars+' <em>or</em> '+BELL+' <span class="'+(bl>=x.bells?'ok':'no')+'">'+x.bells+'</span>'});
 if(o&&!seenL().includes(a.id))ls.set('nadalSeen',seenL().concat(a.id));
 const rp=$('rp');$('ral').style.display=o?'none':'block';rp.style.display=o?'block':'none';if(o)rp.src='assets/recruit/portrait-'+a.id+'.webp';
 $('rn').textContent=o?a.name:'???';
 $('rb').innerHTML=o?'<div class="fk"><i>'+a.origin+'</i> '+a.folk+'</div><b>'+a.bonus+'</b>':'<div class="fk sealed"><i>Locked</i> A mysterious helper from far away. Unlock them to discover their story and what they can do for you.</div>';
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
$('rbl').onclick=openShop;$('shb').onclick=openShop;
$('shop').addEventListener('click',e=>{if(e.target===$('shop'))$('shop').classList.remove('on')});
$('scl').onclick=()=>$('shop').classList.remove('on');
document.querySelectorAll('#rec .mdl').forEach(m=>m.addEventListener('click',e=>{if(e.target===m){m.classList.remove('on');if(m.id==='conf')pend=null}}));
$('spk').onclick=e=>{const k=e.target.closest('.pk');if(!k)return;ls.set('nadalBells',bellsOf()+PACKS[+k.dataset.i][0]);recRender();menuCoins()};
$('rback').onclick=()=>{rec.style.display='none';menuCoins()};
$('rcb').onclick=()=>{const n=ASSIST.findIndex(isNew),s=ASSIST.findIndex(a=>a.id===selId());rview=n>=0?n:Math.max(0,s);recRender();rec.style.display='block'};
menuCoins();
