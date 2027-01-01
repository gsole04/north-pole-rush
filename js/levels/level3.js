/* Level 3: layout, letters and tutorial. */
LEVELS[3]={scene:'assets/level3/scene.jpg',key:'nadalL3',mix:[16,10,0,0],tio:{x:91,y:98,nav:['q2']},types:'bnktj',first:'k',first2:'j',letters:[0,5,11,17,23,28.6,34,39,44,48.5,53,57,61,65,69,73,77,81,85,89,93,97,101,105,109,113],stars:[14,20,26],tutorial:true,tutR:true,elfH:18,toyScale:0.8,
  st:[[21.6,86.6,-1],[26,77.4,-1],[61.8,78,-1],[60.6,93.3,1],[60.6,93.3,1],[53.2,68.8,-1],[87.1,86.6,1]],
  asm:{hs:[40.2,26.5,15.6,37],ring:['assets/level3/ring-asm.png',[38.84,25.26,17.41,40.21]],belt:[[49.5,55.3],[53.9,61.9]],drop:[[45.4,39.7],[45.4,50.3]],bar:[41.7,21.5,13.5,2.4]},
  mb2:{hs:[91.5,62.2,5.8,19.8],ring:['assets/level3/ring-mailbox2.png',[90.4,61.11,7.29,12.96]],q:[96,62],card:[90.5,46],mail:[{src:null,sp:null},{src:'assets/shared/pile.png',sp:[93.2,76,6.5,7.3]}]},
  nav:{n:{p1:[25.7,87.6],p2:[27.5,98.1],p3:[52.1,98.1],q1:[67,98.1],q2:[80,98.1],q3:[81.1,91.3],n1:[32.7,68.8],n2:[41.7,66.1]},
   e:[['s0','p1'],['s1','p1'],['p1','p2'],['p2','p3'],['p3','s3'],['s3','s4'],['s3','q1'],['q1','q2'],['q2','q3'],['q3','s6'],['s1','n1'],['n1','n2'],['n2','s5'],['s5','s2'],['s2','s3'],['s5','s3']]},
  belts:[[[25.3,64.5],[30.1,72.7]],[[63.2,64.8],[59.5,70.1]]],
  hs:[[1.9,64.8,11.5,27.8],[14.1,31.7,17.9,42.3],[58.8,33.7,13.4,37.7],[63.2,71.4,16,23.1],[74.8,52.9,16.7,27.8]],
  rings:[["assets/level3/ring-mailbox.png",[1.64,64.15,12.13,28.44]],["assets/level3/ring-toy.png",[13.02,31.22,18.23,42.2]],["assets/level3/ring-wrap.png",[57.96,32.14,15.25,39.55]],["assets/level3/ring-sledge.png",[62.57, 69.44, 17.86, 26.06]],["assets/level3/ring-deer.png",[74.18,54.37,17.71,30.03]],["assets/level3/ring-mailbox.png",[1.64,64.15,12.13,28.44]]],
  sledge:{src:'assets/level3/sledge.webp',pos:[62.8, 52.51, 28.35, 43.39],out:'translate(15%,-19%) scale(.55)'},
  q3:[65.5,84.5],q0:[12.3,66.2],card:[3,50],
  mail:[{src:null,sp:null,hs:[1.9,64.8,11.5,27.8]},{src:'assets/shared/pile.png',sp:[2.2,84,6.5,7.3],hs:[1.9,64.8,11.5,27.8]}]};

LEVELS[3].tutSteps=[
 ['Welcome to the Workshop Floor!','Ho ho! From now on letters arrive in TWO mailboxes, and either one can fill up. Let\u2019s fetch one from each!',-1,'Let\u2019s go!'],
 ['Left Mailbox','A wish is waiting in the left Mailbox. Tap it to fetch the letter.',0,''],
 ['Right Mailbox','The Mailbox by the door gets letters too! Tap it to fetch its wish.',6,''],
 ['Keep Both Clear','Each Mailbox counts its waiting letters. If either one overflows, the night is lost! The machines work just like in level 2. Deliver at least %GOAL% presents!',-1,'Let\u2019s play!']];
