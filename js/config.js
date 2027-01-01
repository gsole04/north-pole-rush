/* North Pole Factory Rush - game logic.
   All positions are percentages of the 1344x756 scene unless noted. */
const S={b0:'assets/toys/ball.png',b2:'assets/toys/ball-wrapped.png',n0:'assets/toys/nutcracker.png',n2:'assets/toys/nutcracker-wrapped.png',k0:'assets/toys/teddy.png',k2:'assets/toys/teddy-wrapped.png',t0:'assets/toys/train-kit.png',ta:'assets/toys/train.png',t2:'assets/toys/train-wrapped.png',j0:'assets/toys/jack-kit.png',ja:'assets/toys/jack.png',j2:'assets/toys/jack-wrapped.png',h0:'assets/toys/horse.png',hk:'assets/toys/horse-done.png',h2:'assets/toys/horse-wrapped.png',y0:'assets/toys/bike-kit.png',ya:'assets/toys/bike.png',yk:'assets/toys/bike-done.png',y2:'assets/toys/bike-wrapped.png',c0:'assets/toys/car-kit.png',ca:'assets/toys/car.png',ck:'assets/toys/car-done.png',c2:'assets/toys/car-wrapped.png'};
const TM={fx0:0.06804281345565749,fx1:0.9533639143730887};   // where the night bar track starts/ends inside its image
const H={b:10,n:17,k:13,t:8,j:15,h:15,y:15,c:11.5},R={y0:.65,c0:.62,c2:1.05,b0:0.89,b2:1.0,k0:0.997,k2:1.0,n0:1.0,n2:0.97,t0:1.27,t2:1.45,j0:.83,j2:0.75};   // toy heights (% of scene) and per-sprite scale
const DUR=180000,AWAY=8000,TUT=true,TUTONCE=false,CRANK=6;   // CRANK = taps needed to finish one assembly
const ROUTE={t:'a',j:'a',h:'k',y:'ak',c:'ak'};

/* One entry per level. letters = arrival time (s) of every letter (its length is the most presents you can send, i.e. the 3-star target); stars = presents for 1, 2, 3 stars. st = elf standing spots [x,y,facing] for mailbox, toy machine, wrapping machine, sledge, reindeer.
   belts = [start,end] of each machine's conveyor. hs = tap areas. rings = outline glows (mailbox, toy, wrap, sledge, reindeer, full mailbox). */
const LEVELS={};
const CAP=()=>L.cap||4;   // presents one sledge carries
const PX='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';   // blank image: the glow comes from CSS
