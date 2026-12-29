# North Pole Factory Rush

A small Christmas workshop game in the style of *Dinner Dash*. Letters keep arriving at Santa's mailbox and a single elf has to turn them into presents before sunrise.

**Level 1 loop:** take a letter from the mailbox → dispense the toy → wrap it → load it onto the sledge → send the sledge off by tapping the reindeer.

## How to play

The level starts with a short **tutorial**: a welcome banner, then the first present is made step by step with a banner explaining each station, and it ends by showing the night bar and the presents counter. It can be skipped, and set to appear only the first time with `TUTONCE=true` in `js/`.

- Glowing stations are the ones that have work to do. You choose the order; the elf does one job at a time and ignores taps until he finishes.
- Tap the **sledge** to load a finished gift (it holds up to 4). Tap the **reindeer** to send it off. It can leave partly loaded, but never empty. It comes back through the door after a while.
- Deliver at least **12 presents** before the night-to-sunrise bar fills (3 minutes). You can deliver more for extra stars.
- If the mailbox overflows, you lose the level. The mailbox changes to the overflowing one at 8 letters; a letter arriving with 9 already waiting makes it spill.
- Letters arrive on a fixed schedule: **30 in total on level 1** (20 on level 2) (the first at the start, the last at ~152 s). Without the Tió, that is also the maximum number of presents you can send, and **3★ allows missing two letters on level 1** (none on level 2). Stars at sunrise: **1★** 12+ presents, **2★** 20+, **3★** 28+ on level 1 (all 20 on level 2). The counter on the time bar always shows the next star target (12 → 20 → 28 on level 1) and three small stars light up as you reach each one. The best result is saved in the browser (`localStorage` key `nadalL1`) and shown on the menu.

## Assembler and Tier 2 toys (level 2)

- **Tier 1** (ball, teddy bear, nutcracker) is unchanged: Toy Machine → Wrapping Machine → Sledge.
- **Tier 2** (wooden train, jack-in-the-box) always takes the detour: Toy Machine → **Assembler** → Wrapping Machine → Sledge.
- The toy machine hands out a **parts kit** (a tray of raw materials) for every toy that needs assembling; the assembler turns it into the finished toy. Sprites: `x0` is the kit, `xa` the assembled toy, `xk` the toy with its finished coat (kiln), `x2` the wrapped one. The wish card shows the finished toy.
- The Assembler is an *active* station. Tap it once to drop the toy in, then keep tapping to crank (`CRANK` = 6 taps) until the bar above the machine fills. If the elf walks off to another station the progress is kept but nothing advances until you come back and crank. When the bar fills the finished toy slides out of the chute, ready for the Wrapping Machine. Only one toy is assembled at a time; the others wait in line.
- The level 2 tutorial makes one wooden train step by step (mailbox, toy machine, assembler, wrapper) and ends with a recap of the two routes.

## Level 3: two mailboxes

- Letters arrive at random in either of two mailboxes (the left one by the workbench and the one by the door). Each has its own letter counter, its own tap area and its own overflow: if either one gets 9 letters the night is lost.
- Everything else works like level 2 (Assembler, Tier 2 toys, elf waypoints). The level 3 tutorial only introduces the two mailboxes.
- The sledge and reindeer are a separate sprite (`assets/level3/sledge.webp`) that slides out through the door like in level 2; `assets/level3/scene.jpg` is the scene without them.
- Config: `mb2` (second mailbox), `first`/`first2` (fixed first letters for the tutorial) in `LEVELS[3]`.

## Unlocking and the level map

Level 1 is always open. Levels 2 and 3 open once the previous level has been won with at least one star (the best result is stored in `localStorage` under each level's `key`). Add `?unlock` to the URL to open every level for testing.

`assets/menu/map.jpg` is the map with every level open and three gold stars. The game draws the other states on top of it, using small overlays cut from the old locked map (`assets/menu/`): `lockedN.png` (grey house, padlock, grey ribbon) for locked levels, and `starsN.png` (a row of three grey stars) clipped so that only the stars not yet earned show. Their positions live in the `MENU` constant in `js/`. Levels 4 to 6 are not playable yet, so they always show the locked overlay.

## Level 4: the Kiln and the finished-coat toys

Same layout as level 2 plus the **Kiln** (the big oven in the middle) and three new toys. What each toy goes through after the toy machine (`ROUTE` in `js/`):

| Toy | Route |
|---|---|
| Ball, Teddy Bear, Nutcracker | Toy Machine → Wrapping Machine → Sledge |
| Train, Jack-in-the-Box | Toy Machine → Assembler → Wrapping Machine → Sledge |
| Rocking Horse | Toy Machine → **Kiln** → Wrapping Machine → Sledge |
| Bike, Pedal Car | Toy Machine → Assembler → **Kiln** → Wrapping Machine → Sledge |

Bikes and pedal cars come out of the toy machine as a parts kit and become the real toy at the assembler; the kiln then gives them (and the rocking horse) their painted coat. The wish card in the mailbox shows the finished toy.

The Kiln has **three phases** for every toy, shown by the bar above the oven (two toys at once, `cap`):
1. **Heating** (orange, `heat` = 5 s): the toy can't be taken out yet. Tapping the kiln does nothing, so the elf is free to work elsewhere.
2. **Perfect zone** (green, `zone` = 3.5 s): the kiln glows and tapping it takes the toy out; it goes on to the next step. The moment of the tap is what counts, even if the elf needs a moment to walk there.
3. **Burnt**: if the zone runs out, the toy is ruined (smoke and "Burnt!") and its letter goes back to the toy machine, so the work has to be redone.

While a toy is in the perfect zone, tapping the kiln collects it; otherwise tapping loads the next waiting toy. The kiln has its own timer (`kilnTick`), so it also runs during the tutorial, where toys never burn. The Olentzero bonus will use the `KB` multipliers (`heat`, `zone`) to heat faster and widen the perfect zone. The level 4 tutorial makes a rocking horse step by step (including loading and taking it out) and ends with a recap of the routes.

The sledge and reindeer are the level 1 sprite (`assets/shared/sledge.webp`) scaled down onto the carpet; the elf walks in straight lines because nothing is in the way. Level 4 opens when level 3 is won.

## Recruiting: assistants, stars and jingle bells

The map has **Recruit** (with a dot when there is a new assistant to look at), **Shop** and **Settings** buttons (bottom) and a counter (top-left plank) with the jingle bells and the total stars. The Recruiting screen shows six assistants from around the world (`ASSIST` at the end of `js/`): Tió de Nadal, La Befana, El Tomte, Olentzero, Ded Moroz and the Three Kings.

- **Unlock with stars OR with bells, never both.** Reaching an assistant's number of total stars (3, 6, 9, 12, 15, 18; the sum of the best result of each level) unlocks it for free, and nothing is spent. Or you can pay its price in **jingle bells** at any time (with a confirmation). Bells are spent and come from the shop (the `+` next to the bell counter, or "GET BELLS" when you can't afford one). The shop is **simulated** for now: tapping a pack just adds the bells (`PACKS` in `js/`). Hook a real payment in `$('spk').onclick`.
- **Details are hidden until unlocked**: a locked assistant shows its silhouette, the padlock, "???", and only its two ways to unlock it. Once unlocked you see its name, a short folklore text (`FOLK`), its bonus (`BONUS`) and a "Story" button with the same text in a larger size.
- You can have **one assistant active** at a time. It is shown as a round medallion in the corner of every level. Its bonus is not wired yet. All prices are placeholders.
- Saved in `localStorage`: `nadalBells`, `nadalOwned` (bought with bells), `nadalAssist` (the active one), `nadalSeen` (to show the NEW tag). Add `?rich` to the URL for testing (999 bells and 3 stars in every level).

Art: `assets/recruit/screen.jpg` is the screen with every card unlocked and an empty alcove; `lockedN.png` and `alcove-lock.png` are the locked card interiors and the big padlock, cut from the all-locked version and drawn on top while the assistant is locked. `portrait-*.webp` are the assistants and `bell.png` is the currency. Names, prices, texts and buttons are drawn by code over the empty plaques.

## Levels

- **Level 1** – the original workshop, with the tutorial.
- **Level 2** – a new, larger workshop (stone hall, red carpet, door to the snow). It adds the **Assembler** machine and two Tier 2 toys, the Wooden Train and the Jack-in-the-Box (see below), and has its own short tutorial. The sledge and reindeer are a separate sprite (`assets/level2/sledge.webp`, cut out of the original scene) that slides out through the door like in level 1; `assets/level2/scene.jpg` is the scene without them. The elf follows waypoints (`nav` in the level config) so it walks around the machines instead of through them.

Every level is one entry of the `LEVELS` object at the top of `js/` (scene image, tap areas, outline glows, elf spots, conveyor belts, mailbox art…), so adding a level means adding an entry and its images under `assets/levelN/` and a file under `js/levels/`.

## Run locally

It is a static site: no build step, no dependencies.

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (GitHub + Vercel)

1. Create an empty repository on GitHub and push this folder to it.
2. On [vercel.com](https://vercel.com) choose **Add New → Project**, import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty (the root is served as-is). Deploy.

Every push to the main branch redeploys automatically.

## Project structure

```
index.html        page markup
css/style.css     layout and effects
js/
  config.js       sprites, timings, toy routes
  levels/         one file per level: layout, letter schedule, tutorial steps
  state.js        shared game state
  scene.js        level setup, rendering, helpers
  elf.js          elf movement, actions, taps
  clock.js        letters, kiln and night timers, game start
  tio.js          Tió de Nadal assistant
  tutorial.js     tutorial engine
  menu.js         level map and unlocking
  recruit.js      assistants and jingle bells
  settings.js     settings dialog and quit button
  fullscreen.js   fullscreen and orientation
assets/
  level1/ … level4/  scene, outline glows and level-only art
  shared/         art used by several levels (sledge, letter pile)
  toys/  ui/  menu/  recruit/
art-source/       unused source art
```

The scripts are plain (no modules or build step) and share the global scope, so their order in `index.html` matters.

## Tweaking the game

Constants in `js/config.js` (per-level values in `js/levels/`):

| Constant | Meaning |
|---|---|
| `DUR` | night length in ms (180000 = 3 min) |
| `letters` (per level) | arrival time (s) of every letter; its length is the maximum possible presents |
| `stars` (per level) | presents for 1, 2 and 3 stars (3★ = all letters); the first one is the number needed to win |
| `CRANK` | taps the Assembler needs to finish one toy |
| `types` (per level) | toys that can be wished for: `b` ball, `n` nutcracker, `k` teddy, `t` train, `j` jack-in-the-box |
| `TUT`, `TUTONCE` | show the tutorial; show it only the first time |
| `AWAY` | ms the sledge stays away after departing |
| `H`, `R` | on-screen height of each toy (% of the scene) |

The letter schedule is each level's `letters` array (arrival time in seconds, spacing shrinking from ~9 s to ~4 s); keep `stars[2]` equal to `letters.length` so the 3-star target is always the total letters. The mailbox capacity (9) is in `letter()`.

All positions (stations, belts, elf spots) are percentages of a 1344×756 scene, so everything scales with the screen.
