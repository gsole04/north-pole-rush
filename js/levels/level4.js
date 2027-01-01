/* Level 4: layout, letters and tutorial. */
LEVELS[4]={scene:'assets/level4/scene.jpg',key:'nadalL4',mix:[9,6,3,6],tio:{x:47,y:70},types:'bnktjhyc',first:'h',letters:[0.0, 7.2, 15.6, 23.5, 31.0, 37.9, 44.4, 50.4, 56.0, 61.3, 66.2, 70.9, 75.4, 79.6, 83.6, 87.6, 91.4, 95.2, 98.8, 102.2, 105.6, 108.8, 112.0, 115.0],stars:[12,17,22],tutorial:true,tutR:true,elfH:17,toyScale:0.65,
  st:[[31.6,91.3,-1],[32.7,80.7,-1],[64,88.6,-1],[69.6,97.2,1],[69.6,97.2,1],[41.7,77.4,-1],[31.6,91.3,-1],[49.5,79.4,1]],
  asm:{hs:[37,37.4,13.9,31.6],ring:['assets/level4/ring-asm.png',[36.98,37.43,13.91,31.61]],belt:[[42,63.2],[38.5,68.1]],drop:[[41.3,45.6],[41.3,55.6]],bar:[36.5,34.4,14,2.4]},
  kiln:{hs:[49.3,42,18.2,34.9],ring:['assets/level4/ring-kiln.png',[49.33,42.06,18.23,34.92]],in:[[51.3,69.4],[59.5,65.5]],bars:[[52.3,41.2,6.2,2.1],[59.3,41.2,6.2,2.1]],cap:2,heat:5000,zone:3500},
  belts:[[[25.7,64.8],[30.1,72.5]],[[71.3,77.4],[67.9,81.7]]],
  hs:[[22.1,74.5,6.9,25],[15.9,39.5,15.8,34.3],[66.6,46.6,13.8,36.9],[70.8,76.1,17.4,23.8],[83.6,67.9,13.7,22.6]],
  rings:[["assets/level4/ring-mailbox.png",[22.1,74.47,6.92,25.0]],["assets/level4/ring-toy.png",[15.92,39.55,15.77,34.26]],["assets/level4/ring-wrap.png",[66.59,46.56,13.76,36.9]],["assets/level4/ring-sledge.png",[70.76,76.06,17.41,23.81]],["assets/level4/ring-deer.png",[83.56,67.86,13.69,22.62]],["assets/level4/ring-mailbox.png",[22.1,74.47,6.92,25.0]]],
  sledge:{src:'assets/shared/sledge.webp',pos:[72,70,24,28.53],out:'translate(6%,-22%) scale(.6)'},
  q3:[74.5,88],q0:[28.8,78],card:[24.5,66.5],
  mail:[{src:null,sp:null,hs:[21.6,74,8,25.5]},{src:'assets/shared/pile.png',sp:[27.2,91.3,6.5,7.3],hs:[21.6,74,8,25.5]}]};

LEVELS[4].tutSteps=[
 ['Welcome to the Great Hall!','Ho ho! A new machine joins the line: the Kiln gives toys a lovely finished coat. Let\u2019s make a Rocking Horse!',-1,'Let\u2019s go!'],
 ['Mailbox','A letter just arrived and it wishes for a Rocking Horse! Tap the Mailbox to fetch it.',0,''],
 ['Toy Machine','Tap the Toy Machine to make the horse. Rocking Horses, Bikes and Pedal Cars can\u2019t be wrapped yet: they need the Kiln first!',1,''],
 ['Kiln','Tap the Kiln to slide the toy in. While it heats you can\u2019t take it out, so keep working! It holds two toys at once.',7,'','','load'],
 ['Kiln','Watch the bar above the Kiln: when it turns green, tap the Kiln to take the toy out. Wait too long and it burns!',7,'','','col'],
 ['Wrapping Machine','Perfect! Now tap the Wrapping Machine to wrap it.',2,''],
 ['Two Routes','Rocking Horse: Toy Machine \u2192 Kiln \u2192 Wrapping Machine. Bikes and Pedal Cars: Toy Machine \u2192 Assembler \u2192 Kiln \u2192 Wrapping Machine. Deliver at least %GOAL% presents!',-1,'Let\u2019s play!']];
