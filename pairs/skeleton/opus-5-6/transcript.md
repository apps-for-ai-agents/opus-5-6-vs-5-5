# A twin-stick shooter in a castle courtyard: Opus 5.6

**Prompt:** Use playset to make a twin-stick shooter where a little robot defends a castle courtyard from waves of skeletons, then export it as a web page.

Model `claude-opus-5-6`, Claude Code 2.1.357. Total 349.8 s, model time 108.3 s, cost $0.722, 43 tool calls, 13400 output tokens.

Tool calls: edit_file 19, playtest 7, api_search 4, check 3, screenshot 2, read_file 2, guide 1, new_game 1, write_file 1, run_steps 1, clip 1, export_web 1

### 1. `guide`

```json
{}
```

Result:

```
# Making games with Playset

A Playset game is one JavaScript file, `game.js`. Top-level code runs once and builds the scene;
callbacks do the rest. Everything is on the global `g`. Units are metres and seconds, Y is up,
angles are degrees, models face +Z.

'''js
g.title("Coin Dash", { goal: "Collect every coin, then reach the flag" })
g.world({ sky: "day", ground: "grass" })
const hero = g.spawn("hero", { at: [0, 0, 0], control: "platformer", tag: "player" })
for (let i = 0; i < 8; i++) g.spawn("coin", { at: [0, 1, 4 + i * 2], tag: "pickup" })
g.spawn("flag", { at: [0, 0, 22], tag: "goal" })
g.scatter(["tree", "pine", "rock", "flowers"], { count: 80 })
g.music("upbeat")
'''

That is a complete game: the camera follows the player, coins are collected with a sound and
sparkles, the score shows, touching the flag wins, falling off costs a life, and there is a title
card and an end card with restart. Add callbacks only for what is different about your game.

'''sh
playset run game.js          # window, hot reload on save, F12 screenshot, F5 reload
playset check game.js        # load and step headless, print errors and warnings
playset playtest game.js     # bots play it and report
playset shot game.js         # render a screenshot without a window
'''

Through MCP (`playset mcp`) the same loop is `new_game`, `check`, `playtest`, `screenshot`, `clip`
and `export_web`. A client without its own file tools can use `read_file`, `write_file` and
`edit_file`, which work inside the folder the server runs in.

## Rules of thumb

- Tag things by role. The tags `player`, `pickup` (or `coin`), `goal`, `checkpoint`, `hazard`,
  `enemy` come with working behaviour and are what the playtester looks for.
- Pass plain options objects. Unknown option names are errors with a suggestion
  (`unknown option 'colr'. Did you mean 'color'?`), so a typo never fails silently.
- Vectors can be `[x, y, z]`, `[x, z]` (y = 0), `{x, y, z}`, a single number, or an entity.
- Colours can be names (`"crimson"`, any CSS name such as `"dodgerblue"`), `"#ff8800"`,
  `0xff8800` or `[r, g, b]` in 0..1 or 0..255.
- `rot` is a yaw in degrees (`rot: 90` faces +X), or `[pitch, yaw, roll]`.
- Randomness: `Math.random`, `g.rand` and everything else are seeded, so a run repeats exactly.
- `g.names(list)` returns valid names: `"prefabs"`, `"sfx"`, `"music"`, `"fx"`, `"sky"`,
  `"colors"`, `"ease"`, `"control"`, `"ai"`, `"camera"`, `"spawn"`, `"world"`, `"scatter"`,
  `"props"`, `"ops"`.
- Errors point at yo… [23275 more characters]
```

### 2. `new_game`

```json
{
 "path": "games/skeleton-siege.js",
 "genre": "twinstick"
}
```

### 3. `api_search`

```json
{
 "query": "castle"
}
```

Result:

```
wrote games/skeleton-siege.js (twinstick starter, 28 lines). Next: check, then playtest, then screenshot.

g.title("Slime Arena", { goal: "Clear all the slimes" })
g.world({ ground: "sand" })
const enemySpeed = g.tune("enemy_speed", 3.2, { min: 1, max: 7 })
const player = g.spawn("robot", { at: [0, 0, 0], control: "twinstick", tag: "player", health: 5 })
for (const x of [-15, 15]) g.spawn("block", { at: [x, 0, 0], scale: [1, 2, 31] })
for (const z of [-15, 15]) g.spawn("block", { at: [0, 0, z], scale: [31, 2, 1] })
for (const [x, z] of [[-6, 6], [6, -6], [7, 7], [-7, -5]]) g.spawn("crate", { at: [x, 0, z] })
for (const [x, z] of [[-13, 13], [13, 13], [-13, -13], [13, -13]]) g.spawn("torch", { at: [x, 0, z] })
let cooldown = 0
g.onUpdate(dt => {
  cooldown -= dt
  if (g.input.fire && cooldown <= 0) { player.shoot(); cooldown = 0.18 }
})
let wave = 0
function spawnWave() {
  wave++
  for (let i = 0; i < 2 + wave * 2; i++) {
    const a = (i / (2 + wave * 2)) * Math.PI * 2
    g.spawn("slime", { at: [Math.cos(a) * 9, 0, Math.sin(a) * 9], size: 1.5, tag: "enemy", ai: { type: "chase", speed: enemySpeed }, health: 2 })
  }
  g.banner("Wave " + wave)
}
spawnWave()
g.onDeath("enemy", () => {
  if (g.count("enemy") > 0) return
  if (wave < 3) g.after(1, spawnWave)
  else g.win("Arena cleared")
})

```

Result:

```
kit castle:
castle_wall (building): crenellated castle wall segment along x; params color, length. g.spawn("castle_wall", { at: [0, 0, 0], size: 6.0 })  // as built 6.0 x 4.1 x 1.7 m (w h d), at is the base
castle_tower (building): castle corner tower with battlements; params color, roof, roof_color. g.spawn("castle_tower", { at: [0, 0, 0], size: 10.6 })  // as built 4.2 x 10.6 x 4.1 m (w h d), at is the base
tower (building): round stone tower with cone roof; params seed, color (roof). g.spawn("tower", { at: [0, 0, 0], size: 11.9 })  // as built 4.0 x 11.9 x 4.1 m (w h d), at is the base
knight (character): armoured knight with sword and shield (Biped); params color (plume/cloth). g.spawn("knight", { at: [0, 0, 0], size: 1.6 })  // as built 1.3 x 1.6 x 0.7 m (w h d), at is the base
wizard (character): wizard with hat and staff (Biped); params color. g.spawn("wizard", { at: [0, 0, 0], size: 1.9 })  // as built 1.0 x 1.9 x 1.0 m (w h d), at is the base
bridge (building): arched wooden bridge along z; params color, length. g.spawn("bridge", { at: [0, 0, 0], size: 7.1 })  // as built 2.6 x 2.4 x 7.1 m (w h d), at is 0.2 m above the bottom
flag (prop): goal flag on a pole, cloth sways; params color, height. g.spawn("flag", { at: [0, 0, 0], size: 3.1 })  // as built 1.5 x 3.1 x 0.6 m (w h d), at is the base
cannon (prop): cannon, part recoil, socket muzzle; params color. g.spawn("cannon", { at: [0, 0, 0], size: 1.5 })  // as built 0.9 x 1.2 x 1.5 m (w h d), at is the base
house (building): cottage with gable roof; params seed, color (roof), wall, variant 0-2. g.spawn("house", { at: [0, 0, 0], size: 4.4 })  // as built 4.4 x 4.2 x 4.0 m (w h d), at is the base
market_stall (building): market stall with striped awning; params color. g.spawn("market_stall", { at: [0, 0, 0], size: 2.8 })  // as built 2.8 x 2.5 x 1.8 m (w h d), at is the base
well (prop): stone well with roof; params color. g.spawn("well", { at: [0, 0, 0], size: 2.4 })  // as built 2.2 x 2.4 x 1.9 m (w h d), at is the base
sky golden: the default: low warm sun, long shadows, golden light. g.world({ sky: "golden" })
music epic: heroic minor-key loop, 100 bpm: adventures, battles, space. g.music("epic")
sfx swing: weapon swing through the air. g.sfx("swing")
sfx hit: punchy impact when something is struck. g.sfx("hit")
sfx cannon: heavy cannon blast. g.sfx("cannon")
sfx bow: bow string release. g.sfx("bow")
fx smoke: rising smoke plume (continuous). g.fx("smoke", pos)
fx explosion: fireball burst with… [225 more characters]
```

### 4. `api_search`

```json
{
 "query": "skeleton"
}
```

Result:

```
skeleton (character): chibi skeleton enemy with glowing eyes and a rusty sword (Biped); variant 1 adds a shield, 2 a horned helmet; params color (bone), glow, variant 0-2. g.spawn("skeleton", { at: [0, 0, 0], size: 1.4 })  // as built 0.6 x 1.4 x 0.9 m (w h d), at is the base
AGENTS.md:106: - characters `hero`, `knight`, `robot`, `wizard`, `skeleton`, `slime`, `bat`, `ghost`, `golem`
AGENTS.md:110: - dungeon `pillar`, `dungeon_floor`, `skeleton`, `torch`, `chest`, `key`, `door`

```

### 5. `api_search`

```json
{
 "query": "robot"
}
```

Result:

```
robot (character): friendly robot (Biped); params color. g.spawn("robot", { at: [0, 0, 0], size: 1.6 })  // as built 0.8 x 1.6 x 0.5 m (w h d), at is the base
AGENTS.md:106: - characters `hero`, `knight`, `robot`, `wizard`, `skeleton`, `slime`, `bat`, `ghost`, `golem`
AGENTS.md:206: g.spawn("robot", { control: "twinstick", tag: "player" })     // move + aim with mouse, fire

```

### 6. `write_file`

```json
{
 "path": "games/skeleton-siege.js",
 "content": "g.title(\"Skeleton Siege\", {\n  goal: \"Survive five waves and keep the castle banner standing\",\n  controls: \"WASD move, Mouse aim, Click fire, Shift dash\",\n})\ng.world({ sky: \"sunset\", ground: \"grass\", decor: false })\ng.music(\"epic\")\n\n// ---------- tuning ----------\nconst enemySpeed = g.tune(\"enemy_speed\", 2.8, { min: 1.5, max: 5 })\nconst waveSize = g.tune(\"wave_size\", 5, { min: 2, max: 10 })\nconst fireDelay = g.tune(\"fire_delay\", 0.18, { min: 0.1, max: 0.4 })\nconst WAVES = 5\nconst HALF = 16      // courtyard half-width: centre line of the walls\nconst BANNER_MAX = 20\n\n// ---------- castle ----------\ng.spawn(\"block\", { at: [0, 0, 0], size: [HALF * 2, 0.04, HALF * 2], color: \"slate\", body: \"none\" })\nfor (let x = -14; x <= 14; x += 4) {\n  for (let z = -14; z <= 14; z += 4) {\n    if (g.chance(0.45)) g.spawn(\"block\", { at: [x, 0.02, z], size: [3.7, 0.04, 3.7], color: \"stone\", body: \"none\" })\n  }\n}\n// each side is two wall segments with a 4 m gateway between them\nfor (const s of [-1, 1]) {\n  for (const k of [-9, 9]) {\n    g.spawn(\"castle_wall\", { at: [k, 0, s * HALF], params: { length: 14 } })\n    g.spawn(\"castle_wall\", { at: [s * HALF, 0, k], rot: 90, params: { length: 14 } })\n  }\n  for (const t of [-1, 1]) {\n    g.spawn(\"castle_tower\", { at: [s * HALF, 0, t * HALF] })\n    g.spawn(\"torch\", { at: [s * 3, 0, t * 14.4], light: { color: \"orange\", range: 8 } })\n  }\n}\ng.spawn(\"well\", { at: [-10, 0, 10], rot: 135 })\ng.spawn(\"market_stall\", { at: [11, 0, 11.5], rot: 180 })\nfor (const [p, x, z] of [[\"crate\", -11, -11], [\"crate\", -12.3, -10.6], [\"barrel\", -10.6, -12.4], [\"barrel\", 11.5, -11.5], [\"crate\", 10.2, -12]]) {\n  g.spawn(p, { at: [x, 0, z] })\n}\ng.scatter([\"pine\", \"tree\", \"bush\", \"rock\"], { count: 110, radius: 60, inner: 27 })\n\n// ---------- the banner to defend ----------\ng.spawn(\"cylinder\", { at: [0, 0, 0], size: [3, 0.12, 3], color: \"gold\", body: \"none\" })\nconst banner = g.spawn(\"flag\", { at: [0, 0.1, 0], scale: 1.3, color: \"crimson\", body: \"none\", tag: \"banner\" })\nlet bannerHp = BANNER_MAX\n\n// ---------- robot ----------\nconst player = g.spawn(\"robot\", { at: [0, 0, -4], control: \"twinstick\", tag: \"player\", health: 6 })\nlet cooldown = 0\nlet spread = 0\nplayer.onHit(() => { g.shake(0.35); g.flash(\"red\", 0.15, 0.3) })\n\nfunction fire() {\n  player.shoot()\n  if (spread > 0) {\n    for (const a of [-14, 14]) {\n      const r = g.rad(player.yaw + a)\n      const d = [Math.sin(r), 0, Math.cos(r)]\n      g.shoot([player.x + d[0] * 0.8, player.pos.y + 0.8, player.z + d[2] * 0.8], [d[0] * 24, 0, d[2] * 24], { damage: 1, owner: player })\n    }\n  }\n}\n\n// ---------- skeletons ----------\nconst KINDS = {\n  grunt: { variant: 0, health: 2, speed: 1, size: 1.5, points: 10 },\n  shield: { variant: 1, health: 4, speed: 0.75, size: 1.6, points: 20 },\n  raider: { variant: 2, health: 2, speed: 1.4, size: 1.5, points: 20 },\n  king: { variant: 2, health: 30, speed: 0.8, size: 3.2, points: 200 },\n}\nconst GATES = [[0, 1], [1, 0], [0, -1], [-1, 0]]\n\nfunction spawnSkeleton(kind, gate) {\n  const k = KINDS[kind]\n  const [gx, gz] = GATES[gate]\n  const side = g.rand(-0.9, 0.9)\n  const at = [gx * 19 + gz * side, 0, gz * 19 + gx * side]\n  const e = g.spawn(\"skeleton\", {\n    at, size: k.size, tag: \"enemy\", health: k.health, bar: kind === \"king\",\n    params: { variant: k.variant },\n    // walk in through the gateway first, then pick a target\n    ai: { type: \"chase\", target: [gx * 11 + gz * side, 0, gz * 11 + gx * side], speed: enemySpeed * k.speed, range: 100 },\n  })\n  e.data.kind = kind\n  e.data.inside = false\n  e.data.bite = 0\n  // raiders go for the banner, shields for the robot, grunts split\n  e.data.raid = kind === \"raider\" || (kind === \"grunt\" && g.chance(0.5))\n}\n\nlet wave = 0\nlet queue = []\nlet nextSpawn = 0\nlet resting = true\n\nfunction startWave() {\n  wave++\n  resting = false\n  const n = Math.round(waveSize + (wave - 1) * 3)\n  queue = []\n  for (let i = 0; i < n; i++) {\n    let kind = \"grunt\"\n    if (wave >= 2 && i % 4 === 3) kind = \"raider\"\n    if (wave >= 3 && i % 4 ==… [2960 more characters]"
}
```

Result:

```
wrote games/skeleton-siege.js (177 lines). Next: check.
```

### 7. `check`

```json
{
 "path": "games/skeleton-siege.js"
}
```

### 8. `playtest`

```json
{
 "path": "games/skeleton-siege.js",
 "seconds": 240
}
```

### 9. `screenshot`

```json
{
 "path": "games/skeleton-siege.js",
 "at": 14,
 "angles": "all"
}
```

Result: 1 image(s)

```
skeleton-siege.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (twinstick bot) in 0.9 s, 18 s of play
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s

[Image: source: <path>
```

Result:

```
skeleton-siege.js: beatable: novice 4/8, good 5/8, expert 6/8; fastest win 63.6 s (1 error, 2 warnings)
  ran      28 runs (twinstick bot) in 6.9 s, 1475 s of play, 213x real time
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s
  wins     novice 4/8 (71 s), good 5/8 (67 s), expert 6/8 (70 s)
  error    script_error: TypeError: cannot read property 'points' of undefined at line 116:14 in 7 of 28 runs, first after 4.2 s (novice twinstick, seed 1)
           why: line 116: g.score += k.points
           fix: a value is null or undefined here. g.find(tag) returns null when nothing has that tag (yet), and destroyed entities stop working; check before use.
  warning  stuck: players get stuck at (14.0, 0.8, -0.0): 5 of 24 runs pushed for 6.5 s on average without moving 1 m
           why: nearest solid: a 1.7 x 4.1 x 14.0 m block at (16.0, 2.0, -9.0)
           fix: widen the passage, smooth the corner, or lower the step there (steps above 0.4 m need a jump)
  warning  stuck: players get stuck at (-0.0, 0.8, 14.3): 2 of 24 runs pushed for 3.3 s on average without moving 1 m
           why: nearest solid: a 0.4 x 1.8 x 0.4 m block at (-3.0, 0.9, 14.4)
           fix: widen the passage, smooth the corner, or lower the step there (steps above 0.4 m need a jump)

```

Result: 1 image(s)

```
saved games/.playset/skeleton-siege-shot.png
skeleton-siege.js at 14.0 s, 1298x738, bot twinstick, view game+overview+top+side: mean brightness 0.46, dark 0 %, blown 1 %; game playing score 70; game camera: robot 90 px tall (1/8 of the view)
[Image: source: <path>
```

### 10. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  const k = KINDS[e.data.kind]\n  g.score += k.points",
 "new_text": "  const k = KINDS[e.data.kind]\n  if (!k) { g.log(\"DIAG\", e.prefab, JSON.stringify(e.data), e.alive, e.health, [...e.pos], g.time); return }\n  g.score += k.points"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 114). Next: check.
```

### 11. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  const at = [e.x, 0.5, e.z]",
 "new_text": "  const at = [g.clamp(e.x, -13, 13), 0.5, g.clamp(e.z, -13, 13)]   // always reachable"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 120). Next: check.
```

### 12. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "let cooldown = 0\nlet spread",
 "new_text": "g.camera.topdown(player, { distance: 17 })\nlet cooldown = 0\nlet spread"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 47). Next: check.
```

### 13. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "size: [HALF * 2, 0.04, HALF * 2], color: \"slate\"",
 "new_text": "size: [HALF * 2, 0.04, HALF * 2], color: \"#75777f\""
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 17). Next: check.
```

### 14. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "size: [3.7, 0.04, 3.7], color: \"stone\"",
 "new_text": "size: [3.7, 0.04, 3.7], color: \"#868891\""
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 20). Next: check.
```

### 15. `run_steps`

```json
{
 "path": "games/skeleton-siege.js",
 "inputs": ".200 F1500",
 "screenshot": true
}
```

### 16. `playtest`

```json
{
 "path": "games/skeleton-siege.js",
 "seconds": 240
}
```

Result: 1 image(s)

```
1700 frames (28.33 s) of skeleton-siege.js
state lost score 30 health 6 lives 3

player every 0.5 s:
  0.50 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  1.00 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  1.50 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  2.00 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  2.50 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  3.00 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  3.50 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  4.00 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  4.43 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  4.90 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  5.37 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  5.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  6.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  6.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  7.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  7.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  8.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  8.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  9.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
  9.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 10.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 10.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 11.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 11.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 12.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 12.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 13.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 13.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 14.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 14.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 15.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 15.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 16.30 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy 0.0  grounded
 16.80 s  player (0.00, -0.00, -4.00)  speed 0.0 m/s  vy… [5464 more characters]
```

Result:

```
skeleton-siege.js: beatable: novice 3/8, good 8/8, expert 7/8; fastest win 56.8 s (0 errors, 2 warnings)
  ran      28 runs (twinstick bot) in 19.1 s, 1797 s of play, 94x real time
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s
  wins     novice 3/8 (71 s), good 8/8 (65 s), expert 7/8 (65 s)
  warning  boring: 145 s without a score, pickup, hit or checkpoint (novice twinstick, seed 4, from 74 s near (13.3, 0.8, -8.3)); median longest quiet stretch 4 s
           fix: put a pickup, an enemy or a checkpoint every 10-15 s of travel along that stretch
  warning  camera_far: the camera is so far away that the robot is 63 px tall in a 720 px view (1/11 of its height) and skeletons 57 px (1/13); aim for the player at about 1/8 of the view height and enemies at 1/14 or more, or the action is unreadable specks
           fix: line 48: g.camera.topdown(player, { height: 8, distance: 12 })  (now height 11.5, distance 17; measured with that camera: the robot 88 px, 1/8 of the view, skeletons about 1/9)
  info     loss_cluster: 3 of 10 losses "The banner has fallen" within 3 m of (0.0, 0.8, -13.8), after 34 s on average

```

### 17. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "g.log(\"DIAG\", e.prefab, JSON.stringify(e.data), e.alive, e.health, [...e.pos], g.time); return }",
 "new_text": "throw new Error(\"DIAG \" + e.prefab + JSON.stringify(e.data) + e.alive + e.health + \" \" + [...e.pos] + \" tags \" + e.tags) }"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 117). Next: check.
```

### 18. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  g.metric(\"wave\", wave)",
 "new_text": "  if (g.time > 130) throw new Error(\"STALL \" + g.all(\"enemy\").map((e) => e.data.kind + e.data.inside + e.data.raid + e.health + \"@\" + [...e.pos].map((v) => v.toFixed(1))).join(\" \") + \" player \" + [...player.pos] + \" wave \" + wave + \" q \" + queue.length)\n  g.metric(\"wave\", wave)"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 176). Next: check.
```

### 19. `playtest`

```json
{
 "path": "games/skeleton-siege.js",
 "seconds": 240,
 "fixes": false,
 "runs": 24
}
```

Result:

```
skeleton-siege.js: beatable: novice 10/24, good 20/24, expert 21/24; fastest win 56.8 s (10 errors, 2 warnings)
  ran      76 runs (twinstick bot) in 39.8 s, 4585 s of play, 115x real time
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s
  wins     novice 10/24 (72 s), good 20/24 (65 s), expert 21/24 (64 s)
  error    script_error: DIAG skeleton{}false0 -0.14048489928245544,0.010524511337280273,16.8066463470459 tags enemy at line 117:126 in 1 of 76 runs, first after 28.3 s (good twinstick, seed 14)
           why: line 117: if (!k) { throw new Error("DIAG " + e.prefab + JSON.stringify(e.data) + e.alive + e.health + " " + [
  error    script_error: DIAG skeleton{}false0 -0.2058064043521881,0.010524511337280273,5.145831108093262 tags enemy at line 117:126 in 1 of 76 runs, first after 48.5 s (novice twinstick, seed 11)
           why: line 117: if (!k) { throw new Error("DIAG " + e.prefab + JSON.stringify(e.data) + e.alive + e.health + " " + [
  error    script_error: DIAG skeleton{}false0 -0.6929488182067871,0.010524511337280273,-9.673789978027344 tags enemy at line 117:126 in 1 of 76 runs, first after 55.6 s (good twinstick, seed 16)
           why: line 117: if (!k) { throw new Error("DIAG " + e.prefab + JSON.stringify(e.data) + e.alive + e.health + " " + [
  error    script_error: DIAG skeleton{}false0 -13.838706970214844,0.01009279489517212,0.5694748163223267 tags enemy at line 117:126 in 1 of 76 runs, first after 24.4 s (expert twinstick, seed 10)
           why: line 117: if (!k) { throw new Error("DIAG " + e.prefab + JSON.stringify(e.data) + e.alive + e.health + " " + [
  error    script_error: DIAG skeleton{}false0 -6.394162178039551,0.01009279489517212,-0.21576812863349915 tags enemy at line 117:126 in 1 of 76 runs, first after 44.9 s (novice twinstick, seed 14)
           why: line 117: if (!k) { throw new Error("DIAG " + e.prefab + JSON.stringify(e.data) + e.alive + e.health + " " + [
  error    script_error: DIAG skeleton{}false0 0.24823099374771118,0.010524511337280273,14.146621704101562 tags enemy at line 117:126 in 1 of 76 runs, first after 4.2 s (novice twinstick, seed 1)
           why: line 117: if (!k) { throw new Error("DIAG " + e.prefab + JSON.stringify(e.data) + e.alive + e.health + " " + [
  error    script_error: DIAG skeleton{}false0 14.753293991088867,0.010524511337280273,0.1999543011188507 tags enemy at line 117:126 in 1 of 76 runs, first after 12.4 s (novice twinstick, seed 21)
           … [529 more characters]
```

### 20. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  const k = KINDS[e.data.kind]\n  if (!k) { throw new Error(\"DIAG \" + e.prefab + JSON.stringify(e.data) + e.alive + e.health + \" \" + [...e.pos] + \" tags \" + e.tags) }\n  g.score",
 "new_text": "  const kind = kinds.get(e)\n  if (!kind) throw new Error(\"DIAG no kind, seen before: \" + seen.has(e))\n  kinds.delete(e); seen.add(e)\n  const k = KINDS[kind]\n  g.score"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 115). Next: check.
```

### 21. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  if (e.data.kind === \"king\") {",
 "new_text": "  if (kind === \"king\") {"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 122). Next: check.
```

### 22. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  e.data.kind = kind\n",
 "new_text": "  e.data.kind = kind\n  kinds.set(e, kind)\n"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 83). Next: check.
```

### 23. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "const GATES = ",
 "new_text": "const kinds = new Map()   // skeleton -> kind; e.data can already be cleared when onDeath runs\nconst seen = new Set()\nconst GATES = "
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 70). Next: check.
```

### 24. `playtest`

```json
{
 "path": "games/skeleton-siege.js",
 "seconds": 240,
 "fixes": false,
 "runs": 32
}
```

Result:

```
skeleton-siege.js: beatable: novice 13/32, good 25/32, expert 28/32; fastest win 56.8 s (2 errors, 2 warnings)
  ran      100 runs (twinstick bot) in 55.2 s, 5933 s of play, 107x real time
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s
  wins     novice 13/32 (71 s), good 25/32 (65 s), expert 28/32 (64 s)
  error    script_error: DIAG no kind, seen before: false at line 120:71 in 16 of 100 runs, first after 4.2 s (novice twinstick, seed 1)
           why: line 120: if (!kind) throw new Error("DIAG no kind, seen before: " + seen.has(e))
  error    script_error: STALL kingtruefalse3@-9.8,2.6,-4.8 player -5.890227317810059,-0.0000699162483215332,-11.577442169189453 wave 5 q 0 at line 182:241 in 1 of 100 runs, first after 130.0 s (novice twinstick, seed 4)
           why: line 182: if (g.time > 130) throw new Error("STALL " + g.all("enemy").map((e) => e.data.kind + e.data.inside +
  warning  boring: 56 s without a score, pickup, hit or checkpoint (novice twinstick, seed 4, from 74 s near (-5.9, 0.8, -11.5)); median longest quiet stretch 4 s
           fix: put a pickup, an enemy or a checkpoint every 10-15 s of travel along that stretch
  warning  camera_far: the camera is so far away that the robot is 63 px tall in a 720 px view (1/11 of its height) and skeletons 56 px (1/13); aim for the player at about 1/8 of the view height and enemies at 1/14 or more, or the action is unreadable specks
           fix: line 48: g.camera.topdown(player, { height: 8, distance: 12 })  (now height 11.5, distance 17; measured with that camera: the robot 88 px, 1/8 of the view, skeletons about 1/9)

```

### 25. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "throw new Error(\"DIAG no kind, seen before: \" + seen.has(e))",
 "new_text": "throw new Error(\"DIAG id \" + e.id + \" unhandled dead: \" + [...kinds.keys()].filter((o) => !o.alive).map((o) => o.id) + \" handled: \" + [...seen].map((o) => o.id) + \" tracked \" + kinds.size + \" count \" + g.count(\"enemy\"))"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 120). Next: check.
```

### 26. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "    e.data.bite -= dt\n",
 "new_text": "    if (e.pos.y > 0.3) e.pos.y = 0   // never perch on props or each other, out of the line of fire\n    e.data.bite -= dt\n"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 163). Next: check.
```

### 27. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "{ distance: 17 }",
 "new_text": "{ height: 8.5, distance: 12.5 }"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 48). Next: check.
```

### 28. `playtest`

```json
{
 "path": "games/skeleton-siege.js",
 "seconds": 240,
 "fixes": false,
 "runs": 32
}
```

### 29. `api_search`

```json
{
 "query": "onDeath"
}
```

Result:

```
skeleton-siege.js: beatable: novice 14/32, good 25/32, expert 28/32; fastest win 56.8 s (16 errors, 0 warnings)
  ran      100 runs (twinstick bot) in 28.9 s, 5878 s of play, 204x real time
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s
  wins     novice 14/32 (72 s), good 25/32 (65 s), expert 28/32 (64 s)
  error    script_error: DIAG id 1048801 unhandled dead: 1048801 handled: 195,201,208,213,219,225,236,231,251,245,242,257,243,1048771,272,1048787 tracked 2 count 1 at line 120:218 in 1 of 100 runs, first after 24.4 s (expert twinstick, seed 10)
           why: line 120: if (!kind) throw new Error("DIAG id " + e.id + " unhandled dead: " + [...kinds.keys()].filter((o) =>
  error    script_error: DIAG id 192 unhandled dead: 192 handled:  tracked 2 count 1 at line 120:218 in 1 of 100 runs, first after 4.2 s (novice twinstick, seed 1)
           why: line 120: if (!kind) throw new Error("DIAG id " + e.id + " unhandled dead: " + [...kinds.keys()].filter((o) =>
  error    script_error: DIAG id 195 unhandled dead: 195 handled: 189 tracked 1 count 0 at line 120:218 in 1 of 100 runs, first after 4.2 s (good twinstick, seed 7)
           why: line 120: if (!kind) throw new Error("DIAG id " + e.id + " unhandled dead: " + [...kinds.keys()].filter((o) =>
  error    script_error: DIAG id 198 unhandled dead: 198 handled: 189,192 tracked 3 count 2 at line 120:218 in 1 of 100 runs, first after 8.4 s (novice twinstick, seed 32)
           why: line 120: if (!kind) throw new Error("DIAG id " + e.id + " unhandled dead: " + [...kinds.keys()].filter((o) =>
  error    script_error: DIAG id 207 unhandled dead: 207 handled: 189,201,195,213 tracked 1 count 0 at line 120:218 in 1 of 100 runs, first after 8.2 s (good twinstick, seed 32)
           why: line 120: if (!kind) throw new Error("DIAG id " + e.id + " unhandled dead: " + [...kinds.keys()].filter((o) =>
  error    script_error: DIAG id 2097365 unhandled dead: 2097365 handled: 188,200,194,206,210,219,224,235,230,242,254,267,249,1048801,1048822,1048815,1048851,1048835,2097352 tracked 4 count 3 at line 120:218 in 1 of 100 runs, first after 28.3 s (good twinstick, seed 14)
           why: line 120: if (!kind) throw new Error("DIAG id " + e.id + " unhandled dead: " + [...kinds.keys()].filter((o) =>
  error    script_error: DIAG id 239 unhandled dead: 239 handled: 189,194,200,207,214 tracked 2 count 1 at line 120:218 in 1 of 100 runs, first after 12.4 s (novice twinstick, seed 21)
      … [606 more characters]
```

Result:

```
e.onDeath(fn)
g.onDeath(tag, fn)
AGENTS.md:245: g.onDeath("enemy", (e) => g.fx("explosion", e.pos))

```

Settled: these are real first deaths. The engine sometimes passes a fresh wrapper object, but `e.id` stays the same, so I'll key the map by id and remove the diagnostics.

### 30. `read_file`

```json
{
 "path": "games/skeleton-siege.js",
 "offset": 68,
 "limit": 70
}
```

Result:

```
   68	  raider: { variant: 2, health: 2, speed: 1.4, size: 1.5, points: 20 },
   69	  king: { variant: 2, health: 30, speed: 0.8, size: 3.2, points: 200 },
   70	}
   71	const kinds = new Map()   // skeleton -> kind; e.data can already be cleared when onDeath runs
   72	const seen = new Set()
   73	const GATES = [[0, 1], [1, 0], [0, -1], [-1, 0]]
   74	
   75	function spawnSkeleton(kind, gate) {
   76	  const k = KINDS[kind]
   77	  const [gx, gz] = GATES[gate]
   78	  const side = g.rand(-0.9, 0.9)
   79	  const at = [gx * 19 + gz * side, 0, gz * 19 + gx * side]
   80	  const e = g.spawn("skeleton", {
   81	    at, size: k.size, tag: "enemy", health: k.health, bar: kind === "king",
   82	    params: { variant: k.variant },
   83	    // walk in through the gateway first, then pick a target
   84	    ai: { type: "chase", target: [gx * 11 + gz * side, 0, gz * 11 + gx * side], speed: enemySpeed * k.speed, range: 100 },
   85	  })
   86	  e.data.kind = kind
   87	  kinds.set(e, kind)
   88	  e.data.inside = false
   89	  e.data.bite = 0
   90	  // raiders go for the banner, shields for the robot, grunts split
   91	  e.data.raid = kind === "raider" || (kind === "grunt" && g.chance(0.5))
   92	}
   93	
   94	let wave = 0
   95	let queue = []
   96	let nextSpawn = 0
   97	let resting = true
   98	
   99	function startWave() {
  100	  wave++
  101	  resting = false
  102	  const n = Math.round(waveSize + (wave - 1) * 3)
  103	  queue = []
  104	  for (let i = 0; i < n; i++) {
  105	    let kind = "grunt"
  106	    if (wave >= 2 && i % 4 === 3) kind = "raider"
  107	    if (wave >= 3 && i % 4 === 1) kind = "shield"
  108	    queue.push(kind)
  109	  }
  110	  if (wave === WAVES) queue.push("king")
  111	  nextSpawn = 0
  112	  g.banner(wave === WAVES ? "Final wave: the Bone King!" : "Wave " + wave, 2)
  113	  g.sfx("cannon", { volume: 0.5 })
  114	  g.musicIntensity(0.4 + 0.12 * wave)
  115	}
  116	g.after(2.5, startWave)
  117	
  118	g.onDeath("enemy", (e) => {
  119	  const kind = kinds.get(e)
  120	  if (!kind) throw new Error("DIAG id " + e.id + " unhandled dead: " + [...kinds.keys()].filter((o) => !o.alive).map((o) => o.id) + " handled: " + [...seen].map((o) => o.id) + " tracked " + kinds.size + " count " + g.count("enemy"))
  121	  kinds.delete(e); seen.add(e)
  122	  const k = KINDS[kind]
  123	  g.score += k.points
  124	  g.popup(e.pos, "+" + k.points, "gold")
  125	  g.fx("puff", e.pos)
  126	  if (kind === "king") { g.fx("explosion", e.pos); g.shake(0.7… [874 more characters]
```

### 31. `read_file`

```json
{
 "path": "games/skeleton-siege.js",
 "offset": 174
}
```

Result:

```
  174	  }
  175	
  176	  if (!resting && !queue.length && g.count("enemy") === 0) {
  177	    resting = true
  178	    if (wave >= WAVES) { g.win("The courtyard is safe!"); return }
  179	    player.heal(1)
  180	    g.banner("Wave cleared", 1.5)
  181	    g.after(2.5, startWave)
  182	  }
  183	  if (g.time > 130) throw new Error("STALL " + g.all("enemy").map((e) => e.data.kind + e.data.inside + e.data.raid + e.health + "@" + [...e.pos].map((v) => v.toFixed(1))).join(" ") + " player " + [...player.pos] + " wave " + wave + " q " + queue.length)
  184	  g.metric("wave", wave)
  185	  g.metric("banner", bannerHp)
  186	})

```

### 32. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  const kind = kinds.get(e)\n  if (!kind) throw new Error(\"DIAG id \" + e.id + \" unhandled dead: \" + [...kinds.keys()].filter((o) => !o.alive).map((o) => o.id) + \" handled: \" + [...seen].map((o) => o.id) + \" tracked \" + kinds.size + \" count \" + g.count(\"enemy\"))\n  kinds.delete(e); seen.add(e)\n",
 "new_text": "  const kind = kinds.get(e.id)\n  if (!kind) return\n  kinds.delete(e.id)\n"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 118). Next: check.
```

### 33. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  kinds.set(e, kind)",
 "new_text": "  kinds.set(e.id, kind)"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 86). Next: check.
```

### 34. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "const kinds = new Map()   // skeleton -> kind; e.data can already be cleared when onDeath runs\nconst seen = new Set()\n",
 "new_text": "const kinds = new Map()   // entity id -> kind; e.data can already be cleared when onDeath runs\n"
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 70). Next: check.
```

### 35. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "  if (g.time > 130) throw new Error(\"STALL \" + g.all(\"enemy\").map((e) => e.data.kind + e.data.inside + e.data.raid + e.health + \"@\" + [...e.pos].map((v) => v.toFixed(1))).join(\" \") + \" player \" + [...player.pos] + \" wave \" + wave + \" q \" + queue.length)\n",
 "new_text": ""
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 181). Next: check.
```

### 36. `check`

```json
{
 "path": "games/skeleton-siege.js"
}
```

### 37. `playtest`

```json
{
 "path": "games/skeleton-siege.js",
 "seconds": 240,
 "runs": 32
}
```

### 38. `clip`

```json
{
 "path": "games/skeleton-siege.js",
 "start": 45,
 "seconds": 15
}
```

Result: 1 image(s)

```
skeleton-siege.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (twinstick bot) in 1.6 s, 18 s of play
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s

[Image: source: <path>
```

Result:

```
skeleton-siege.js: beatable: novice 18/32, good 31/32, expert 30/32; fastest win 56.8 s (0 errors, 0 warnings)
  ran      100 runs (twinstick bot) in 42.3 s, 6421 s of play, 152x real time
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s
  wins     novice 18/32 (71 s), good 31/32 (65 s), expert 30/32 (64 s)
  info     loss_cluster: 6 of 21 losses "The banner has fallen" within 3 m of (12.3, 0.8, -1.2), after 67 s on average

```

Result: 1 image(s)

```
files: games/.playset/skeleton-siege-clip.gif, games/.playset/skeleton-siege-clip-sheet.png
games/.playset/skeleton-siege-clip.gif 15.0 s from 44.0 s, 640x360 at 15 fps, 3007 KB; kept under 3 MB: every second frame kept (7.5 fps), scaled to 509x286; bot twinstick; on average 16 % of pixels change per frame, 0 of 224 frames identical to the previous one; game playing score 750
[Image: source: <path>
```

No errors or warnings now, and it's fair: novice bots win 18 of 32. The courtyard looks murky under the low sunset sun, though, so I'll brighten it, recheck and export.

### 39. `edit_file`

```json
{
 "path": "games/skeleton-siege.js",
 "old_text": "sky: \"sunset\", ground: \"grass\",",
 "new_text": "sky: \"golden\", sun: 48, ground: \"grass\","
}
```

Result:

```
edited games/skeleton-siege.js: replaced 1 occurrence (first at line 5). Next: check.
```

### 40. `check`

```json
{
 "path": "games/skeleton-siege.js"
}
```

### 41. `screenshot`

```json
{
 "path": "games/skeleton-siege.js",
 "at": 58
}
```

### 42. `playtest`

```json
{
 "path": "games/skeleton-siege.js",
 "seconds": 240
}
```

### 43. `export_web`

```json
{
 "path": "games/skeleton-siege.js",
 "out": "dist/skeleton-siege.html",
 "title": "Skeleton Siege"
}
```

Result: 1 image(s)

```
skeleton-siege.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (twinstick bot) in 2.7 s, 18 s of play
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s

[Image: source: <path>
```

Result: 1 image(s)

```
saved games/.playset/skeleton-siege-shot.png
skeleton-siege.js at 56.1 s, 1280x720, bot twinstick, view game: mean brightness 0.33, dark 1 %, blown 1 %; game playing score 650; game camera: robot 92 px tall (1/8 of the view), skeletons 71 px (1/10, 5 in view)
[Image: source: <path>
```

Result:

```
skeleton-siege.js: beatable: novice 3/8, good 8/8, expert 7/8; fastest win 56.8 s (0 errors, 0 warnings)
  ran      28 runs (twinstick bot) in 8.8 s, 1654 s of play, 188x real time
  goal     Survive five waves and keep the castle banner standing
  player   speed 7.5 m/s
  wins     novice 3/8 (71 s), good 8/8 (65 s), expert 7/8 (65 s)
  info     loss_cluster: 3 of 10 losses "The banner has fallen" within 3 m of (13.0, 0.8, -1.9), after 72 s on average
  info     loss_cluster: 3 of 10 losses "The banner has fallen" within 3 m of (0.0, 0.8, -13.8), after 34 s on average

```

Result:

```
wrote dist/skeleton-siege.html (3.25 MB, engine 2.30 MB packed); open it in a browser or put it on any static host
```

Skeleton Siege is finished and exported as a single web page, `dist/skeleton-siege.html`. You can open it straight from disk or put it on any static host. I haven't opened the exported page in a browser; all my testing was in Playset, with bots.

**The game**
- **Setting:** your robot defends a walled courtyard with corner towers, torches, a well and a market stall. Skeletons come in through four gates.
- **How you lose:** the banner in the centre gets hacked down, or the robot runs out of lives.
- **How you win:** survive five growing waves, the last of which brings the giant Bone King.
- **Enemies:**
  - Grunts split between you and the banner.
  - Fast horned raiders go for the banner.
  - Tough shield-bearers come after you.
- **Drops:** hearts restore health, and gems give 8 seconds of triple shot.
- **Controls:** WASD to move, mouse to aim, click to fire, Shift to dash.

**Testing**
- **Result:** the final check and playtest had no errors or warnings.
- **Difficulty:** novice bots won 3 of 8 runs, good bots 8 of 8 and expert bots 7 of 8. A win takes the bots a little over a minute.
- **Fixed along the way:**
  - Some kills crashed the game.
  - The Bone King could end up floating above your shots, so the last wave never ended.
  - Hearts could land outside the walls, out of reach.

To make it easier or harder, change `enemy_speed`, `wave_size` and `fire_delay` near the top of `games/skeleton-siege.js`, then export again. The simplest way to a longer game is to raise `WAVES`; the Bone King always comes in the last wave.
