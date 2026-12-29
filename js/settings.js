/* ---------- settings and quit ---------- */
const tutOff=()=>ls.get('nadalNoTut',false);
function stutLabel(){$('stut').textContent='Tutorials: '+(tutOff()?'Off':'On')}
$('stgb').onclick=()=>{stutLabel();$('settings').classList.add('on')};
$('stut').onclick=()=>{ls.set('nadalNoTut',!tutOff());stutLabel()};
let rstT;
$('srst').onclick=()=>{const b=$('srst');
 if(!rstT){b.textContent='Tap again to erase everything';rstT=setTimeout(()=>{rstT=0;b.textContent='Reset progress'},3000);return}
 try{Object.keys(localStorage).filter(k=>k.startsWith('nadal')).forEach(k=>localStorage.removeItem(k))}catch(e){}
 location.reload()};
$('scls').onclick=()=>$('settings').classList.remove('on');
/* Quit needs two taps, so a stray touch doesn't lose the night. Reloading returns to the menu. */
let quitT;
$('quit').onclick=()=>{const b=$('quit');
 if(quitT){location.reload();return}
 b.textContent='Quit?';b.classList.add('ask');quitT=setTimeout(()=>{quitT=0;b.textContent='✕';b.classList.remove('ask')},2500)};
