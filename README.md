# North Pole Factory Rush

A small Christmas workshop game in the style of *Dinner Dash*. Letters keep arriving at Santa's mailbox and a single elf has to turn them into presents before sunrise.

**Level 1 loop:** take a letter from the mailbox → dispense the toy → wrap it → load it onto the sledge → send the sledge off by tapping the reindeer.

## How to play

- Glowing stations are the ones that have work to do. You choose the order; the elf does one job at a time and ignores taps until he finishes.
- Tap the **sledge** to load a finished gift (it holds up to 4). Tap the **reindeer** to send it off. It can leave partly loaded, but never empty. It comes back through the door after a while.
- Deliver at least **10 presents** before the night-to-sunrise bar fills (3 minutes). You can deliver more for extra stars.
- If the mailbox overflows, you lose the level. The mailbox changes to the overflowing one at 8 letters; a letter arriving with 9 already waiting makes it spill.
- Stars at sunrise: **1★** 10+ presents, **2★** 14+, **3★** 18+. The best result is saved in the browser (`localStorage` key `nadalL1`) and shown on the menu.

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
  rings/          outline glows for each station (ring-0 mailbox … ring-5 full mailbox)
  toys/           the three toys and their wrapped versions
```

## Tweaking the game

Constants at the top of `game.js`:

| Constant | Meaning |
|---|---|
| `DUR` | night length in ms (180000 = 3 min) |
| `GOAL` | presents needed to win (10) |
| `STARS` | present counts for 1, 2 and 3 stars |
| `AWAY` | ms the sledge stays away after departing |
| `H`, `R` | on-screen height of each toy (% of the scene) |

The letter pace is in `spawn()` (starts every 10 s, speeds up with each delivery down to 5.5 s). The mailbox capacity (9) is in the same function.

All positions (stations, belts, elf spots) are percentages of a 1344×756 scene, so everything scales with the screen.
