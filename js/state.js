const $=id=>document.getElementById(id),st=$('stage'),world=$('world'),elf=$('elf'),sleep=ms=>new Promise(r=>setTimeout(r,ms)),rnd=()=>'bnk'[Math.random()*3|0];
const G={mail:[rnd()],toyQ:[],wrapQ:[],mail2:[],asmQ:[],asm:null,kilnQ:[],kiln:[],ready:[],load:[],away:false,done:0};
let L,lvl,ST,ex,ey,cur=0,busy=false,over=false,ovm=null,T0=0,tut=-1;
