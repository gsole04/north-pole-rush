/* ---------- how much is waiting at each station ---------- */
function countsStart(){
 if(!ls.get('nadalCounters',false))return;   // optional, see Settings
 const at={1:[L.hs[1],()=>G.toyQ.length],2:[L.hs[2],()=>G.wrapQ.length],3:[L.hs[3],()=>G.ready.length]};
 if(L.asm)at[5]=[L.asm.hs,()=>G.asmQ.length];
 if(L.kiln)at[7]=[L.kiln.hs,()=>G.kilnQ.length];
 const list=Object.entries(at).map(([i,[[x,y,w,h],n]])=>{const b=document.createElement('b'),stored=i==='3';b.className='cq'+(stored?' stored':'');
  b.style.left=x+w*(stored?.12:.84)+'%';b.style.top=y+h*(stored?.3:.14)+'%';world.append(b);return [b,n,stored]});
 setInterval(()=>list.forEach(([b,n,stored])=>{const v=over?0:n();b.style.display=v?'':'none';b.textContent=(stored?'\ud83c\udf81 ':'')+v}),150)}
