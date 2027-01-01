/* Level 5: two floors. Positions are % of the whole 938x1056 world, which is twice the height of the screen. */
LEVELS[5]={scene:'assets/level5/scene.jpg',key:'nadalL5',mix:[7,4,3,4],tall:true,types:'bnktjhyc',
 letters:[0,9,19,28,37,45,53,60,67,74,80,86,92,98,104,110,116,122],stars:[8,12,16],elfH:8.5,toyScale:.32,
 front:'assets/level5/rails.webp',frontUp:'assets/level5/rails-up.webp',   // frontUp only covers the elf on the upper flight
 cam:{up:16,down:47,y0:57,y1:77},                          // camera per floor, and the stretch of stairs where it travels
 mx:[32,40,63,72,81,67.5,0,52,42],                          // screen x of each station's off-screen marker
 tio:{x:46,y:79,nav:['s0','s2','s3','s4','s7','f']},
 st:[[40.5,82.3,-1],[47.4,54.1,-1],[72.5,79.5,-1],[62.5,90.4,1],[62.5,90.4,1],[69.4,56.2,-1],[40.5,82.3,-1],[52.1,80.0,1]],
 nav:{n:{f:[29.9,82.9],a:[27.7,81,0,2.4],b:[19.2,67.7,0,2.4],c:[19.5,65.3,0,2.4],d:[29.3,53,0,2.4],m:[34.1,53.7,0,2]},e:[['s0', 's2'], ['s0', 's3'], ['s0', 's4'], ['s0', 's7'], ['s0', 'f'], ['s2', 's3'], ['s2', 's4'], ['s2', 's7'], ['s2', 'f'], ['s3', 's4'], ['s3', 's7'], ['s3', 'f'], ['s4', 's7'], ['s4', 'f'], ['s7', 'f'], ['f', 'a'], ['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'm'], ['m', 's1'], ['m', 's5'], ['s1', 's5']]},
 asm:{hs:[59.8,36.0,15.3,17.6],ring:['assets/level5/ring-asm.png',[59.43,35.98,15.67,18.47]],belt:[[64.1,50.5],[62.0,53.4]],drop:[[67.1,39.5],[65.9,45.3]],bar:[60.2,34.4,13.9,1.4]},
 kiln:{hs:[44.8,56.9,18.9,19.1],ring:['assets/level5/ring-kiln.png',[44.51,57.1,19.3,19.18]],in:[[47.4,71.9],[54.4,69.6]],bars:[[50.4,56.2,6.5,1.3],[57.6,56.2,6.5,1.3]],cap:2,heat:5000,zone:3500},
 belts:[[[42.2,48.8],[44.5,52.2]],[[67.1,76.0],[64.8,78.6]]],
 hs:[[31.2,72.8,5.8,8.8],[33.6,36.6,13.3,16.0],[64.1,62.0,12.1,16.4],[63.6,78.8,14.5,13.8],[78.7,74.2,13.9,13.1]],
 rings:[['assets/level5/ring-mailbox.png',[31.72,73.39,4.32,7.67]],['assets/level5/ring-toy.png',[33.1,36.27,14.18,16.48]],['assets/level5/ring-wrap.png',[62.9,61.7,14.18,18.37]],['assets/level4/ring-sledge.png',[63.56,78.44,17.41,11.93]],['assets/level4/ring-deer.png',[76.36,74.33,13.69,11.34]],['assets/level5/ring-mailbox.png',[31.72,73.39,4.32,7.67]]],
 sledge:{src:'assets/shared/sledge.webp',pos:[64.8,75.4,24,14.3],out:'translate(9%,-5%) scale(.6)'},
 q3:[71.7,89.3],q0:[35.3,73.1],card:[35.9,67.3],
 mail:[{src:null,sp:null,hs:[31.2,72.8,5.8,8.8]},{src:'assets/shared/pile.png',sp:[35.3,81.2,4.5,2.6],hs:[31.2,72.8,5.8,8.8]}]};
