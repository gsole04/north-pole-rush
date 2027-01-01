/* Level 6: Santa's hall. Same building as level 5, with Santa's three acts (js/santa.js). */
LEVELS[6]=Object.assign(JSON.parse(JSON.stringify(LEVELS[5])),{
 mix:[13,9,4,8],
 scene:"assets/level6/scene.jpg",
 key:"nadalL6",
 letters:[0.0,3.8,7.6,11.4,15.2,19.0,22.8,26.6,30.4,34.2,38.0,41.8,45.6,49.4,53.2,57.0,60,64,68,72,76,80,84,88,92,96,100,104,116,125,134,143,152,161],
 stars:[10,16,22],
 cap:10,
 up:[1,5,6],
 front:"assets/level6/rails.webp",
 frontUp:"assets/level6/rails-up.webp",
 mx:[32,40,63,72,81,58.6,79.5,52,42],
 santa:{"help":60,"leave":110,"every":2.4,"desk":{"src":"assets/level6/santa-desk.webp","rect":[67.16,43.47,20.79,14.11]},"wrap":{"src":"assets/level6/santa-wrap.webp","rect":[58.1,66.19,9.06,13.45]}},
 mb2:{"hs":[72,43.5,15,13],"ring":["assets/level6/ring-santa.png",[70.79,43.37,17.27,13.35]],"q":[84.5,43.5],"card":[67,42],"mail":[{"src":null,"sp":null,"hs":[72,43.5,15,13]},{"src":null,"sp":null,"hs":[72,43.5,15,13]}]},
 sledge:{"src":"assets/level6/santa-sledge.webp","pos":[48.51,69.22,37.31,23.48],"out":"translate(18%,-6%) scale(.8)"},
 q3:[53.5,90]});
{const L6=LEVELS[6],SL=[46.5,89,1];
 L6.st[3]=SL;L6.st[4]=SL;L6.st[5]=[61,55,-1];L6.st[6]=[68,55.6,1];
 L6.nav.e.push(['m','s6'],['s1','s6'],['s5','s6']);
 Object.assign(L6.asm,{hs:[52,36,13.4,17.2],ring:["assets/level6/ring-asm.png", [51.6, 36.27, 14.07, 16.95]],belt:[[56,48.5],[53.3,52.1]],drop:[[59,39.5],[58,45.3]],bar:[53,34.6,11.5,1.4]});
 L6.hs[3]=[49,76.7,15.4,15.6];L6.hs[4]=[64,71.5,21,11];
 L6.rings[3]=["assets/level6/ring-sledge.png", [48.4, 76.14, 15.99, 16.67]];L6.rings[4]=["assets/level6/ring-deer.png", [63.54, 69.13, 22.39, 20.08]]}
