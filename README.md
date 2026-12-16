# Twin Postcards — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/dai-lizhi/twin-postcards-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/dai-lizhi/twin-postcards-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An original spot-the-difference game built for the
[make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
"Make the best spot the difference game".

Four postcard pairs — an alpine village, a corner bakery, a coral lagoon and
a rooftop observatory — each shown as an original beside its near-identical
twin. There are 38 differences in all: things that vanished, changed colour,
moved or quietly appeared. Click a difference on **either** postcard and a
numbered ring marks it on both, while the big counter in the HUD always says
how many are still hiding.

## How to play

- **Mouse:** click a difference on either postcard.
- **Keyboard:** arrow keys / WASD move the magnifier, **Tab** flips it to the
  other postcard, **Enter** checks the spot, **H** spends a hint,
  **P** pauses, **M** mutes.
- Finds build a streak bonus; a miss costs 25 points and 5 seconds.
- Each postcard has 3 hints that ring the hiding place, and a clock that
  gets tighter as the differences get sneakier (9, 9, 10, then 10).

## Run it

The game is plain static files with no build step and no network requests —
every scene is drawn with canvas vector shapes and every sound is
synthesised with WebAudio.

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` in a desktop browser. `?shot=1` … `?shot=4`
stage each postcard mid-hunt, which is how the screenshots were taken.

## Layout

- `game/index.html` + `game/style.css` — page and HUD
- `game/src/scenes/` — one painter per postcard pair, with its differences
- `game/src/game.js` — rules: scoring, streaks, hints, clock, progression
- `game/src/main.js` — rendering loop, markers, screens
- `game/src/input.js` — mouse + keyboard magnifier
- `game/src/audio.js` — WebAudio synth (no audio files)
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`

MIT licensed; see `LICENSE`.
