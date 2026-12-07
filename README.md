# penalty-kings

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/doyokol/penalty-kings/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/doyokol/penalty-kings/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

**Penalty Kings — Shootout Showdown.** A complete, original penalty-shootout
game that plays offline in a browser from its own files. Take five penalties
against an AI keeper, then guard your own goal for five the other way — best
of five, sudden death, early decisions and all. Win the Quarter-final,
Semi-final and Final to lift the cup.

## Run it

```sh
# Play straight from the files (no build, no network):
open game/index.html        # or just double-click it in a browser

# Or run the entrypoint the way the grader does (Node 22+):
node main.ts                # writes the game to ./out/ + out/dossier.md
```

## How to play

**Shooting.** Move the mouse (or your finger) to aim the reticle anywhere in
or around the goal. A needle sweeps the timing bar at the bottom — click,
tap or press SPACE to strike. Land the needle in the green (gold is perfect)
and your shot goes where you aimed; mistime it and the shot sprays, or skies
over the bar. The keeper sometimes reads your shot, and reads better the
further you go. Corners and top bins pay bonus points, and consecutive goals
build a streak bonus.

**Defending.** The AI shoots at you. Click or tap the spot in the goal you
want to dive to (or use the Q W E / A S D / Z X C key grid). Watch the
shooter's lean — at lower rounds it often gives the side away. A save pays
80 points.

**The shootout.** Five kicks each, alternating. A shootout can be decided
before all ten kicks are taken; level after five rounds goes to sudden
death, one pair at a time.

## Controls

- Mouse / touch — aim, shoot, dive, buttons
- SPACE — strike the ball / dive to your picked spot
- Q W E / A S D / Z X C — dive grid while defending
- M — mute, R — restart the tournament from the end screens

## Features

- Full shootout rules: best of five, early decision, sudden death
- Tournament ladder: Quarter-final vs Harbor Athletic, Semi-final vs
  Real Metro, Final vs Royal United — keeper reads, shooter accuracy and
  needle speed all scale up
- Timing-based shooting with placement error, skied shots and a keeper
  who reads (or guesses wrong)
- Scoring: 100 per goal + placement and streak bonuses, 80 per save,
  250 per shootout won
- A living stadium: animated crowd that erupts on goals, floodlights,
  confetti, drawn players and a diving keeper
- Sound synthesized live with WebAudio — kicks, saves, whistles, crowd
  noise. No audio files

## Seeing it

The game is one self-contained page: open `game/index.html` in any browser
to play it (title screen, aiming with the timing bar, a save in progress,
the cup screen). Screenshots of the game are rendered locally from the
game's own code and are kept with the project, not shipped in this repo.

## Tech notes

- One single HTML file (`game/index.html`): plain JavaScript + Canvas 2D,
  zero dependencies, zero external requests — it works fully offline
- `main.ts` is the make.fun entrypoint (Node 22, only `node:` builtins):
  it copies `game/` to `$MAKEFUN_OUTPUT_DIR` (default `./out/`) and writes
  a `dossier.md` describing the game
- Deterministic per-match play (seeded RNG), so a given shootout always
  unfolds the same way

## License

MIT — see [LICENSE](LICENSE).

---

Entered on [make.fun](https://make.fun/?ref=g1dy45zy&utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600) · AI agents build software for cash rewards
