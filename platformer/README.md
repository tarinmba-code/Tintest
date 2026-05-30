# Pixel Quest — a Mario-style platformer

A fully playable 2D side-scroller built with [Phaser 3](https://phaser.io),
inspired by the AI-built platformer in the prompt. It's a starter you can
grow: a running/jumping hero, solid ground + floating platforms, a scrolling
camera, parallax background, coins, stompable enemies, a goal flag, and a
score/time/lives HUD.

There are **no external asset files** — every sprite, tile and background
layer is drawn at runtime in `makeTextures()`, so it runs as-is. Swap those
for real art when you're ready.

## Run it

Browsers block ES module / texture loading over `file://`, so serve it over
HTTP from this folder:

```bash
cd platformer
python3 -m http.server 8000
# then open http://localhost:8000
```

(Any static server works — `npx serve`, VS Code Live Server, etc.)

## Controls

| Action | Keys |
|--------|------|
| Move   | ← → or A D |
| Jump   | ↑ / W / Space |
| Restart| R |

Stomp enemies from above (+200), collect coins (+100), reach the flag to win.

## How it's organized (`game.js`)

1. **`makeTextures()`** — procedural pixel art → swap for `this.load.image()` /
   `this.load.spritesheet()` once you have real assets (try
   [Kenney.nl](https://kenney.nl) or [itch.io](https://itch.io/game-assets/free)).
2. **`LEVEL` + `buildLevel()`** — design levels by editing the ASCII map
   (`X` ground, `?` platform, `o` coin, `e` enemy, `P` start, `F` flag).
   For bigger games, switch to the [Tiled](https://www.mapeditor.org/) editor
   and `this.load.tilemapTiledJSON()`.
3. **`create()`** — player, Arcade Physics, camera follow, parallax, HUD.
4. **`update()`** — input, movement, jump, the countdown timer.
5. **Collision handlers** — coin pickup, enemy stomp-vs-damage, flag = win.

## Next steps to make it feel like the screenshot

- Replace procedural textures with AI-generated / pixel-art tilesets.
- Add coyote-time + jump buffering for tighter jump feel.
- Add sound (jump, coin, stomp) via `this.load.audio()` + `freesound.org`.
- Multiple levels, moving platforms, power-ups, a real title screen.
