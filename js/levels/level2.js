/* Level 2: layout, letters and tutorial. */
LEVELS[2]={scene:'assets/level2/scene.jpg',key:'nadalL2',mix:[12,8,0,0],tio:{x:91,y:100,nav:['e']},types:'bnktj',first:'t',letters:[0,5,13.0,20.6,27.8,34.6,41.0,47.0,52.6,57.8,62.6,67.0,71.0,75.0,79.0,83.0,87.0,91.0,95.0,99.0],stars:[12,16,20],tutorial:true,tutR:true,elfH:18,toyScale:0.8,
  st:[[88.5,85,1],[62,64,1],[52.5,91,-1],[61,94,1],[61,94,1],[18,86,1]],
  asm:{hs:[7,31,21,48],ring:['assets/level2/ring-asm.png',[7.29,30.69,21.35,49.21]],belt:[[19.5,66.5],[25,75.5]],drop:[[17,40],[17,56]],bar:[9.5,27.5,14,2.4]},
  nav:{n:{a:[24.55,87.3],b:[29,97.2],c:[48.4,98.1],d:[67,98.1],e:[81.1,98.1],f:[81.8,89.9]},
   e:[['s5','a'],['a','b'],['b','c'],['c','s2'],['c','s3'],['s2','s1'],['s2','s3'],['s1','s3'],['s3','s4'],['s3','d'],['d','e'],['e','f'],['f','s0']]},
  belts:[[[59.0,48.5],[64.3,54.5]],[[40.5,83.3],[45.8,90.6]]],
  hs:[[91,59.5,7.2,22.8],[51.2,19.8,14.3,35.7],[30.1,47.6,16.4,47.9],[63.3,69.4,17,26.1],[78.9,52.2,12.1,29.5]],
  rings:[["assets/level2/ring-mailbox.png", [89.51, 56.75, 10.49, 28.31]],
   ["assets/level2/ring-toy.png", [50.0, 19.97, 15.33, 36.51]],
   ["assets/level2/ring-wrap.png", [28.72, 45.37, 18.6, 50.13]],
   ["assets/level2/ring-sledge.png", [61.98, 68.25, 19.72, 29.23]],
   ["assets/level2/ring-deer.png", [73.29, 50.53, 19.57, 33.33]],
   ["assets/level2/ring-mailbox-full.png", [89.21, 56.75, 10.79, 30.03]]],
  sledge:{src:'assets/level2/sledge.webp',pos:[63.1,52.38,28.65,43.12],out:'translate(15%,-19%) scale(.55)'},
  q3:[69.5,83],q0:[88.2,57],card:[91.5,47],
  mail:[{src:null,sp:null,hs:[91,59.5,7.2,22.8]},{src:'assets/shared/pile.png',sp:[90.4, 74.74, 8.78, 9.92],hs:[91,59.5,8,25.2]}]};

LEVELS[2].tutSteps=[
 ['Welcome to the Big Workshop!','Ho ho! Two new toys are on the wish lists: Wooden Trains and Jack-in-the-Boxes. They need a brand new machine, so let\u2019s build one together!',-1,'Let\u2019s go!'],
 ['Mailbox','A letter just arrived and it wishes for a Wooden Train! Tap the Mailbox to fetch it.',0,''],
 ['Toy Machine','Tap the Toy Machine to dispense the train kit. Trains and Jack-in-the-Boxes are Tier 2 toys: they come as a parts kit and must be built at the Assembler before wrapping!',1,''],
 ['Assembler','This machine needs YOU! Tap it to drop the kit in, then keep tapping to crank until the bar fills. Walk away and it pauses!',5,'','','fin'],
 ['Wrapping Machine','Ta-da, it\u2019s built! The finished train slides out of the chute. Now tap the Wrapping Machine to wrap it.',2,''],
 ['Two Routes','Balls, Teddy Bears and Nutcrackers go Toy Machine \u2192 Wrapping Machine \u2192 Sledge. Trains and Jack-in-the-Boxes take the Assembler detour before wrapping. Deliver at least %GOAL% presents!',-1,'Let\u2019s play!']];
