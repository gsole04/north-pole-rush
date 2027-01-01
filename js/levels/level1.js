/* Level 1: layout, letters and tutorial. */
LEVELS[1]={scene:'assets/level1/scene.jpg',key:'nadalL1',mix:[30,0,0,0],tio:{x:51,y:66},types:'bnk',letters:[0, 6, 15.0, 23.6, 31.7, 39.4, 46.6, 53.4, 59.7, 65.5, 70.9, 75.9, 80.4, 84.6, 88.8, 93.0, 97.2, 101.4, 105.6, 109.8, 114.0, 118.2, 122.4, 126.6, 130.8, 135.0, 139.2, 143.4, 147.6, 151.8],stars:[12,20,28],tutorial:true,elfH:21,toyScale:1,
  st:[[17.5,94,-1],[43,80,-1],[56.5,72,1],[56,90,1],[56,90,1]],
  belts:[[[34.5,56],[38,63]],[[65.5,56],[62,62]]],
  hs:[[1.6,62,12,33],[19.7,13,20.8,52],[59.9,16,17.2,48],[59.5,65.5,22,28],[81.5,51.5,15.5,28]],
  rings:[["assets/level1/ring-mailbox.png", [0.3, 59.66, 13.99, 37.7]],
   ["assets/level1/ring-toy.png", [17.63, 11.9, 24.55, 56.22]],
   ["assets/level1/ring-wrap.png", [58.56, 14.42, 20.24, 51.98]],
   ["assets/level1/ring-sledge.png", [58.26, 62.7, 25.15, 33.73]],
   ["assets/level1/ring-deer.png", [78.12, 50.0, 19.35, 31.88]],
   ["assets/level1/ring-mailbox-full.png", [0.0, 59.66, 16.67, 40.34]]],
  sledge:{src:'assets/shared/sledge.webp',pos:[59.301,51.72,37.277,44.312],out:'translate(41.7%,-35.7%) scale(.7)'},
  q3:[66.8,78.5],q0:[10.5,60],card:[3,50],
  mail:[{src:'assets/level1/mailbox.png',sp:[1.6,62,11.38,33],hs:[1.6,62,12,33]},{src:'assets/level1/mailbox-full.png',sp:[0.93,62.04,14.47,36.3],hs:[0.93,62,13.8,36.34]}]};

LEVELS[1].tutSteps=[
 ['Welcome to Santa\u2019s Workshop!','Ho ho ho! The letters are piling up and Christmas won\u2019t wait. Let\u2019s make our very first present together!',-1,'Let\u2019s go!'],
 ['Mailbox','Ho ho! A letter just arrived. Tap the Mailbox and the elf will fetch it to see which toy is wished for.',0,''],
 ['Toy Machine','Whirr, clank, pop! Tap the Toy Machine to make the toy from the letter.',1,''],
 ['Wrapping Machine','Time to make it sparkle! Tap the Wrapping Machine to dress the toy in paper and a bow.',2,''],
 ['Sledge','Tap the Sledge to tuck the gift in. There is room for up to 4 presents!',3,''],
 ['Reindeer','Tap the Reindeer and off they fly with every present on board. It doesn\u2019t need to be full!',4,''],
 ['Night Bar','This bar is the night. Watch it fill up: when the sun rises, the level is over!',-1,'Next','tm'],
 ['Present Counter','Deliver at least %GOAL% presents to save Christmas, but the more the merrier. Extra presents earn extra stars! The letters start arriving now!',-1,'Let\u2019s play!','sc']];
