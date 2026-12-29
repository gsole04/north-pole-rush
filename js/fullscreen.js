/* ---------- fullscreen + orientation lock helper ---------- */
function isPseudoFs(){return st.classList.contains('fs-sim')}
function isNativeFs(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function isFs(){return isNativeFs()||isPseudoFs()}
function syncFsBtn(){const b=$('fsbtn');if(b)b.classList.toggle('on',isFs())}
async function lockLandscape(){
 try{if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')}catch(e){}
}
async function toggleFullscreen(){
 const el=st;
 if(isNativeFs()){
  try{await (document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())}catch(e){}
  st.classList.remove('fs-sim');syncFsBtn();return}
 if(isPseudoFs()){st.classList.remove('fs-sim');syncFsBtn();return}
 const req=el.requestFullscreen||el.webkitRequestFullscreen;
 if(req){
  try{const p=req.call(el);if(p&&p.catch)await p.catch(()=>{throw new Error('fs_rejected')});await lockLandscape();syncFsBtn();return}
  catch(e){st.classList.add('fs-sim');await lockLandscape();syncFsBtn();return}}
 st.classList.add('fs-sim');await lockLandscape();syncFsBtn();
}
window.toggleFullscreen=toggleFullscreen;
document.addEventListener('fullscreenchange',syncFsBtn);
document.addEventListener('webkitfullscreenchange',syncFsBtn);
syncFsBtn();
