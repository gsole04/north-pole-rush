# North Pole Factory Rush

A small Christmas workshop game in the style of *Dinner Dash*. Letters keep arriving at Santa's mailbox and a single elf has to turn them into presents before sunrise.

**Level 1 loop:** take a letter from the mailbox → dispense the toy → wrap it → load it onto the sledge → send the sledge off by tapping the reindeer.

## How to play

The level starts with a short **tutorial**: a welcome banner, then the first present is made step by step with a banner explaining each station, and it ends by showing the night bar and the presents counter. It can be skipped, and set to appear only the first time with `TUTONCE=true` in `game.js`.

- Glowing stations are the ones that have work to do. You choose the order; the elf does one job at a time and ignores taps until he finishes.
- Tap the **sledge** to load a finished gift (it holds up to 4). Tap the **reindeer** to send it off. It can leave partly loaded, but never empty. It comes back through the door after a while.
- Deliver at least **12 presents** before the night-to-sunrise bar fills (3 minutes). You can deliver more for extra stars.
- If the mailbox overflows, you lose the level. The mailbox changes to the overflowing one at 8 letters; a letter arriving with 9 already waiting makes it spill.
- Letters arrive on a fixed schedule: **24 in total on level 1** (20 on level 2) (the first at the start, the last at ~127 s). That is also the maximum number of presents you can send, so **3★ means delivering every single letter**. Stars at sunrise: **1★** 12+ presents, **2★** 16+, **3★** all 24 on level 1 (all 20 on level 2). The counter on the time bar always shows the next star target (12 → 16 → 24 on level 1) and three small stars light up as you reach each one. The best result is saved in the browser (`localStorage` key `nadalL1`) and shown on the menu.

## Levels

- **Level 1** – the original workshop, with the tutorial.
- **Level 2** – a new, larger workshop (stone hall, red carpet, door to the snow). It plays like level 1 with the same toys. It also contains an *assembler* machine, which is not used yet. The sledge does not slide out of the scene here yet: it dims while it is away (see below).

Every level is one entry of the `LEVELS` object at the top of `game.js` (scene image, tap areas, outline glows, elf spots, conveyor belts, mailbox art…), so adding a level means adding an entry and its images under `assets/levelN/`.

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
index.html        page markup (menu, scene, stations, UI)
style.css         layout and effects
game.js           game logic
assets/
  scene.jpg       workshop background (sledge and mailbox removed from it)
  menu.jpg        world-map main menu
  sledge.webp     sledge + reindeer layer (animated on departure)
  elf.png, mailbox*.png, counter.webp, timebar*.webp
  rings/          level 1 outline glows (ring-0 mailbox … ring-5 full mailbox)
  level2/         level 2 scene, its outline glows (ring-0 … ring-5) and the letter pile
  toys/           the three toys and their wrapped versions
```

## Tweaking the game

Constants at the top of `game.js`:

| Constant | Meaning |
|---|---|
| `DUR` | night length in ms (180000 = 3 min) |
| `letters` (per level) | arrival time (s) of every letter; its length is the maximum possible presents |
| `stars` (per level) | presents for 1, 2 and 3 stars (3★ = all letters); the first one is the number needed to win |
| `TUT`, `TUTONCE` | show the tutorial; show it only the first time |
| `AWAY` | ms the sledge stays away after departing |
| `H`, `R` | on-screen height of each toy (% of the scene) |

The letter schedule is each level's `letters` array (arrival time in seconds, spacing shrinking from ~9 s to ~4 s); keep `stars[2]` equal to `letters.length` so the 3-star target is always the total letters. The mailbox capacity (9) is in `letter()`.

All positions (stations, belts, elf spots) are percentages of a 1344×756 scene, so everything scales with the screen.
