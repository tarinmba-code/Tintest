/*
 * Pixel Quest — a fully playable Mario-style platformer.
 *
 * Single-file Phaser 3 game with NO external asset files: every sprite,
 * tile, coin and background layer is drawn into a texture at runtime in
 * preload(). Swap those generators for this.load.image(...) / spritesheet
 * calls once you have real art (e.g. from Kenney.nl or AI-generated tiles).
 *
 * The interesting pieces, in build order:
 *   1. makeTextures()  — procedural art so the game runs out of the box
 *   2. buildLevel()    — turns a string map into solid platforms + entities
 *   3. create()        — wires up player, physics, camera, parallax, HUD
 *   4. update()        — input, movement, animation, timer
 *   5. collisions      — coin pickup, enemy stomp vs. damage, reaching the flag
 */

const TILE = 40;          // size of one tile in pixels
const GRAVITY = 1200;
const MOVE_SPEED = 220;
const JUMP_VELOCITY = -560;

// A simple ASCII level. Edit this to design new levels.
//   X = solid ground/brick   ? = floating platform
//   o = coin                 e = enemy spawn
//   P = player start         F = flag (level goal)
//   (space) = empty air
const LEVEL = [
  "                                                                        ",
  "                                                                        ",
  "                              o o o                                  F  ",
  "                             ??????                                 XX  ",
  "                                                       o o          XX  ",
  "            o                                         ?????         XX  ",
  "           ???           e                                          XX  ",
  "                        XXXX        o   o                  e        XX  ",
  "   P              o            ??  ???  ???              XXXXX       XX  ",
  "                 ???                                                 XX  ",
  "XXXXXXXXXXXXXXXXXXXXXXXXXX    XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX  ",
  "XXXXXXXXXXXXXXXXXXXXXXXXXX    XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX  ",
];

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width: 800,
  height: 480,
  pixelArt: true,
  backgroundColor: "#7ec8e3",
  physics: {
    default: "arcade",
    arcade: { gravity: { y: GRAVITY }, debug: false },
  },
  scene: { preload, create, update },
};

const game = new Phaser.Game(config);

// ---------------------------------------------------------------------------
// 1. Procedural textures  (replace with this.load.* when you have real art)
// ---------------------------------------------------------------------------
function preload() {
  makeTextures(this);
}

function makeTextures(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });

  // Ground / brick tile
  g.clear();
  g.fillStyle(0x6b4226).fillRect(0, 0, TILE, TILE);            // dirt
  g.fillStyle(0x4caf50).fillRect(0, 0, TILE, 10);              // grass top
  g.lineStyle(2, 0x3a2416).strokeRect(0, 0, TILE, TILE);       // outline
  g.generateTexture("ground", TILE, TILE);

  // Floating platform tile
  g.clear();
  g.fillStyle(0x8d5a2b).fillRect(0, 0, TILE, TILE);
  g.fillStyle(0x6bbf59).fillRect(0, 0, TILE, 8);
  g.lineStyle(2, 0x4a2f17).strokeRect(0, 0, TILE, TILE);
  g.generateTexture("platform", TILE, TILE);

  // Player (two frames for a tiny run animation)
  drawHero(g, 0xff5252, 0xffd180);
  g.generateTexture("hero0", 28, 36);
  drawHero(g, 0xff5252, 0xffb74d, true);
  g.generateTexture("hero1", 28, 36);

  // Coin
  g.clear();
  g.fillStyle(0xffd54f).fillCircle(10, 10, 9);
  g.fillStyle(0xffecb3).fillCircle(10, 10, 5);
  g.lineStyle(2, 0xf9a825).strokeCircle(10, 10, 9);
  g.generateTexture("coin", 20, 20);

  // Enemy
  g.clear();
  g.fillStyle(0x7e57c2).fillRoundedRect(0, 4, 30, 24, 6);
  g.fillStyle(0xffffff).fillCircle(9, 14, 5).fillCircle(21, 14, 5);
  g.fillStyle(0x000000).fillCircle(9, 14, 2).fillCircle(21, 14, 2);
  g.generateTexture("enemy", 30, 30);

  // Flag (goal)
  g.clear();
  g.fillStyle(0xeeeeee).fillRect(4, 0, 4, TILE * 3);           // pole
  g.fillStyle(0x4caf50).fillTriangle(8, 4, 8, 26, 34, 15);     // banner
  g.generateTexture("flag", 36, TILE * 3);

  // Parallax background layers (simple silhouettes)
  drawBgLayer(g, 0x9fd8ef, 0x6fb8d8, 0.0);
  g.generateTexture("bg_far", 800, 480);
  drawBgLayer(g, 0x3f6d4e, 0x2f5640, 0.4);
  g.generateTexture("bg_near", 800, 480);

  g.destroy();
}

function drawHero(g, body, legs, step = false) {
  g.clear();
  g.fillStyle(body).fillRoundedRect(2, 0, 24, 26, 6);          // torso/head
  g.fillStyle(0x263238).fillCircle(9, 9, 2).fillCircle(19, 9, 2); // eyes
  g.fillStyle(legs);
  if (step) {
    g.fillRect(4, 26, 8, 10).fillRect(16, 28, 8, 8);
  } else {
    g.fillRect(4, 28, 8, 8).fillRect(16, 26, 8, 10);
  }
}

function drawBgLayer(g, top, hill, jitter) {
  g.clear();
  g.fillStyle(top).fillRect(0, 0, 800, 480);
  g.fillStyle(hill);
  let x = -40;
  while (x < 840) {
    const h = 120 + Math.sin(x * 0.5 + jitter * 10) * 40 + jitter * 120;
    g.fillTriangle(x, 480, x + 90, 480 - h, x + 180, 480);
    x += 130;
  }
}

// ---------------------------------------------------------------------------
// 3. create()
// ---------------------------------------------------------------------------
function create() {
  const scene = this;
  scene.score = 0;
  scene.coinsLeft = 0;
  scene.lives = 3;
  scene.timeLeft = 300;
  scene.won = false;

  const levelWidth = LEVEL[0].length * TILE;
  const levelHeight = LEVEL.length * TILE;

  // --- Parallax background (scrollFactor < 1 makes it drift slower) ---
  scene.bgFar = scene.add
    .tileSprite(0, 0, levelWidth, 480, "bg_far")
    .setOrigin(0, 0)
    .setScrollFactor(0.2)
    .setDepth(-20);
  scene.bgNear = scene.add
    .tileSprite(0, 0, levelWidth, 480, "bg_near")
    .setOrigin(0, 0)
    .setScrollFactor(0.5)
    .setDepth(-10);

  // --- Static groups for solid tiles ---
  scene.solids = scene.physics.add.staticGroup();
  scene.coins = scene.physics.add.group({ allowGravity: false });
  scene.enemies = scene.physics.add.group();

  buildLevel(scene);

  // --- Player ---
  scene.player = scene.physics.add
    .sprite(scene.spawn.x, scene.spawn.y, "hero0")
    .setCollideWorldBounds(true);
  scene.player.body.setSize(24, 34);

  scene.anims.create({
    key: "run",
    frames: [{ key: "hero0" }, { key: "hero1" }],
    frameRate: 8,
    repeat: -1,
  });

  // --- World + camera ---
  scene.physics.world.setBounds(0, 0, levelWidth, levelHeight);
  scene.cameras.main
    .setBounds(0, 0, levelWidth, levelHeight)
    .startFollow(scene.player, true, 0.1, 0.1);

  // --- Collisions ---
  scene.physics.add.collider(scene.player, scene.solids);
  scene.physics.add.collider(scene.enemies, scene.solids);
  scene.physics.add.overlap(scene.player, scene.coins, collectCoin, null, scene);
  scene.physics.add.overlap(scene.player, scene.enemies, hitEnemy, null, scene);
  scene.physics.add.overlap(scene.player, scene.flag, reachFlag, null, scene);

  // --- Input ---
  scene.cursors = scene.input.keyboard.createCursorKeys();
  scene.keys = scene.input.keyboard.addKeys("W,A,D,SPACE,R");

  buildHUD(scene);

  // Countdown timer (1 tick / sec)
  scene.time.addEvent({
    delay: 1000,
    loop: true,
    callback: () => {
      if (scene.won || scene.gameOver) return;
      scene.timeLeft = Math.max(0, scene.timeLeft - 1);
      if (scene.timeLeft === 0) loseLife(scene);
      refreshHUD(scene);
    },
  });
}

// ---------------------------------------------------------------------------
// 2. buildLevel() — ASCII map -> physics objects
// ---------------------------------------------------------------------------
function buildLevel(scene) {
  for (let row = 0; row < LEVEL.length; row++) {
    for (let col = 0; col < LEVEL[row].length; col++) {
      const ch = LEVEL[row][col];
      const x = col * TILE + TILE / 2;
      const y = row * TILE + TILE / 2;

      if (ch === "X") {
        scene.solids.create(x, y, "ground");
      } else if (ch === "?") {
        scene.solids.create(x, y, "platform");
      } else if (ch === "o") {
        scene.coins.create(x, y, "coin");
        scene.coinsLeft++;
      } else if (ch === "e") {
        const enemy = scene.enemies.create(x, y, "enemy");
        enemy.setCollideWorldBounds(true).setBounce(1, 0).setVelocityX(60);
        enemy.body.setSize(28, 26);
      } else if (ch === "P") {
        scene.spawn = { x, y };
      } else if (ch === "F") {
        scene.flag = scene.physics.add
          .staticSprite(x, y + TILE, "flag")
          .setOrigin(0.5, 1);
      }
    }
  }
  if (!scene.spawn) scene.spawn = { x: TILE * 2, y: TILE * 2 };
}

// ---------------------------------------------------------------------------
// 4. update() — runs every frame
// ---------------------------------------------------------------------------
function update() {
  const scene = this;
  const p = scene.player;
  if (!p || scene.gameOver || scene.won) return;

  const left = scene.cursors.left.isDown || scene.keys.A.isDown;
  const right = scene.cursors.right.isDown || scene.keys.D.isDown;
  const jump =
    scene.cursors.up.isDown || scene.keys.W.isDown || scene.keys.SPACE.isDown;
  const onGround = p.body.blocked.down || p.body.touching.down;

  if (left) {
    p.setVelocityX(-MOVE_SPEED);
    p.setFlipX(true);
    p.anims.play("run", true);
  } else if (right) {
    p.setVelocityX(MOVE_SPEED);
    p.setFlipX(false);
    p.anims.play("run", true);
  } else {
    p.setVelocityX(0);
    p.anims.stop();
    p.setTexture("hero0");
  }

  if (jump && onGround) p.setVelocityY(JUMP_VELOCITY);

  // Fell off the bottom of the world
  if (p.y > scene.physics.world.bounds.height + 80) loseLife(scene);

  // Keep enemies facing their movement direction
  scene.enemies.children.iterate((e) => {
    if (e) e.setFlipX(e.body.velocity.x < 0);
  });

  if (Phaser.Input.Keyboard.JustDown(scene.keys.R)) scene.scene.restart();
}

// ---------------------------------------------------------------------------
// 5. Collision handlers
// ---------------------------------------------------------------------------
function collectCoin(player, coin) {
  coin.destroy();
  this.score += 100;
  this.coinsLeft--;
  refreshHUD(this);
}

function hitEnemy(player, enemy) {
  const stomping = player.body.velocity.y > 0 && player.y < enemy.y - 6;
  if (stomping) {
    enemy.destroy();
    player.setVelocityY(JUMP_VELOCITY * 0.6); // bounce
    this.score += 200;
    refreshHUD(this);
  } else {
    loseLife(this);
  }
}

function reachFlag() {
  if (this.won) return;
  this.won = true;
  this.player.setVelocity(0, 0);
  this.player.body.allowGravity = false;
  banner(this, "LEVEL COMPLETE!", `Score ${this.score} — press R`);
}

function loseLife(scene) {
  if (scene.gameOver || scene.won) return;
  scene.lives--;
  refreshHUD(scene);
  if (scene.lives <= 0) {
    scene.gameOver = true;
    scene.player.setVelocity(0, 0);
    scene.player.body.allowGravity = false;
    banner(scene, "GAME OVER", "press R to retry");
  } else {
    // Respawn
    scene.player.setPosition(scene.spawn.x, scene.spawn.y);
    scene.player.setVelocity(0, 0);
    scene.timeLeft = Math.max(scene.timeLeft, 60);
  }
}

// ---------------------------------------------------------------------------
// HUD
// ---------------------------------------------------------------------------
function buildHUD(scene) {
  const style = {
    fontFamily: "monospace",
    fontSize: "18px",
    color: "#ffffff",
    stroke: "#000000",
    strokeThickness: 4,
  };
  scene.hud = scene.add
    .text(16, 12, "", style)
    .setScrollFactor(0)
    .setDepth(100);
  refreshHUD(scene);
}

function refreshHUD(scene) {
  scene.hud.setText(
    `SCORE ${String(scene.score).padStart(6, "0")}    ` +
      `COINS x${String(Math.max(scene.coinsLeft, 0)).padStart(2, "0")}    ` +
      `TIME ${scene.timeLeft}    ` +
      `LIVES ${scene.lives}`
  );
}

function banner(scene, title, subtitle) {
  const cx = scene.cameras.main.width / 2;
  const cy = scene.cameras.main.height / 2;
  scene.add
    .text(cx, cy - 16, title, {
      fontFamily: "monospace",
      fontSize: "40px",
      color: "#ffeb3b",
      stroke: "#000",
      strokeThickness: 6,
    })
    .setOrigin(0.5)
    .setScrollFactor(0)
    .setDepth(200);
  scene.add
    .text(cx, cy + 28, subtitle, {
      fontFamily: "monospace",
      fontSize: "18px",
      color: "#ffffff",
      stroke: "#000",
      strokeThickness: 4,
    })
    .setOrigin(0.5)
    .setScrollFactor(0)
    .setDepth(200);
}
