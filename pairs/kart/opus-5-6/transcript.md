# A kart racer on a tropical island: Opus 5.6

**Prompt:** Use playset to make a kart racing game on a tropical island where I race five rivals over three laps, then export it as a web page.

Model `claude-opus-5-6`, Claude Code 2.1.357. Total 1083.8 s, model time 62.5 s, cost $0.557, 35 tool calls, 7219 output tokens.

Tool calls: playtest 7, edit_file 7, screenshot 5, api_search 4, check 4, write_file 3, clip 2, guide 1, new_game 1, export_web 1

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
 "path": "games/island-kart.js",
 "genre": "kart"
}
```

Result:

```
wrote games/island-kart.js (kart starter, 5 lines). Next: check, then playtest, then screenshot.

g.title("Pocket Circuit", { goal: "Win the two-lap race" })
g.world({ terrain: "island" })
g.track({ size: 45 })
g.race({ laps: 2, rivals: 3, boosts: 4 })
g.scatter(["palm", "tree", "bush", "rock"], { count: 160 })

```

### 3. `api_search`

```json
{
 "query": "island"
}
```

Result:

```
floating_island (nature): floating island: grass top with an irregular rim, rocky underside tapering to a point, hanging roots; pivot at the centre of the grass rim (top is y=0); params seed, color (grass), earth, rock, radius, depth, decor. g.spawn("floating_island", { at: [0, 0, 0], size: 7.3 })  // as built 5.2 x 6.3 x 7.3 m (w h d)
kit island:
palm (nature): palm tree with curved trunk; params seed, color, height. g.spawn("palm", { at: [0, 0, 0], size: 4.8 })  // as built 4.2 x 4.8 x 4.6 m (w h d), at is the base
platform (prop): grass-topped floating platform, top at y=height; params size [w,h,d], color, style grass|stone|wood|ice. g.spawn("platform", { at: [0, 0, 0], size: 4.1 })  // as built 4.1 x 1.0 x 4.1 m (w h d)
rock (nature): rounded rock; params seed, color, moss. g.spawn("rock", { at: [0, 0, 0], size: 1.6 })  // as built 1.6 x 0.8 x 1.4 m (w h d), at is the base
bush (nature): round bush; params seed, color, berries. g.spawn("bush", { at: [0, 0, 0], size: 1.7 })  // as built 1.7 x 1.2 x 1.7 m (w h d), at is the base
grass (nature): grass tuft (sways in wind); params seed, color. g.spawn("grass", { at: [0, 0, 0], size: 0.7 })  // as built 0.7 x 0.5 x 0.6 m (w h d), at is the base
flowers (nature): small flower patch; params seed, color. g.spawn("flowers", { at: [0, 0, 0], size: 0.6 })  // as built 0.6 x 0.5 x 0.5 m (w h d), at is the base
cloud (nature): puffy cloud; params seed, color. g.spawn("cloud", { at: [0, 0, 0], size: 4.4 })  // as built 4.4 x 1.3 x 1.9 m (w h d), at is the base
boat (vehicle): small motor boat; params color. g.spawn("boat", { at: [0, 0, 0], size: 4.1 })  // as built 2.0 x 1.9 x 4.1 m (w h d), at is the base
water (primitive): water surface (renderer animates it); params size [x,_,z], cells, color. g.spawn("water", { at: [0, 0, 0], size: 40.0 })  // as built 40.0 x 0.0 x 40.0 m (w h d), at is the base
coin (pickup): spinning gold coin; params color. g.spawn("coin", { at: [0, 0, 0], size: 0.6 })  // as built 0.6 x 0.6 x 0.1 m (w h d), it floats 0.1 m above at
gem (pickup): faceted gem; params color. g.spawn("gem", { at: [0, 0, 0], size: 0.6 })  // as built 0.6 x 0.5 x 0.6 m (w h d), it floats 0.1 m above at
sky golden: the default: low warm sun, long shadows, golden light. g.world({ sky: "golden" })
sky day: clear blue sky, high white sun, light haze. g.world({ sky: "day" })
sky sunset: orange horizon under a violet-blue sky, low sun from the side. g.world({ sky: "sunset" })
music upbeat: bright major-key pop loop, 124… [1384 more characters]
```

### 4. `api_search`

```json
{
 "query": "race"
}
```

Result:

```
kit race:
kart (vehicle): go-kart with driver (Vehicle); params color, driver. g.spawn("kart", { at: [0, 0, 0], size: 2.2 })  // as built 1.4 x 1.2 x 2.2 m (w h d), at is the base
car (vehicle): rounded hatchback car (Vehicle); params color. g.spawn("car", { at: [0, 0, 0], size: 3.1 })  // as built 1.7 x 1.5 x 3.1 m (w h d), at is the base
truck (vehicle): pickup truck (Vehicle); params color. g.spawn("truck", { at: [0, 0, 0], size: 4.2 })  // as built 2.1 x 2.1 x 4.2 m (w h d), at is the base
checkpoint (prop): checkpoint / start-finish arch; params color, width. g.spawn("checkpoint", { at: [0, 0, 0], size: 8.7 })  // as built 8.7 x 4.6 x 0.7 m (w h d), at is the base
traffic_cone (prop): traffic cone; params color. g.spawn("traffic_cone", { at: [0, 0, 0], size: 0.8 })  // as built 0.5 x 0.8 x 0.5 m (w h d), at is the base
tyres (prop): stack of tyres; params color, count. g.spawn("tyres", { at: [0, 0, 0], size: 0.9 })  // as built 0.9 x 0.8 x 0.9 m (w h d), at is the base
flag (prop): goal flag on a pole, cloth sways; params color, height. g.spawn("flag", { at: [0, 0, 0], size: 3.1 })  // as built 1.5 x 3.1 x 0.6 m (w h d), at is the base
ramp (primitive): wedge rising toward -z; params size [width,height,length], color. g.spawn("ramp", { at: [0, 0, 0], size: 3.0 })  // as built 2.0 x 1.0 x 3.0 m (w h d), at is the base
sky day: clear blue sky, high white sun, light haze. g.world({ sky: "day" })
sky sunset: orange horizon under a violet-blue sky, low sun from the side. g.world({ sky: "sunset" })
music racing: driving minor-key loop, 150 bpm: races and chases. g.music("racing")
sfx countdown: countdown beep before a start. g.sfx("countdown")
sfx go: start signal after the countdown. g.sfx("go")
sfx boost: engine boost surge. g.sfx("boost")
sfx whoosh: fast air swoosh: dashes, boost pads, passing objects. g.sfx("whoosh")
sfx hit: punchy impact when something is struck. g.sfx("hit")
fx drift_sparks: kart drift sparks from the rear wheels (per step). g.fx("drift_sparks", pos)
fx boost_flame: exhaust flame while boosting (per step). g.fx("boost_flame", pos)
fx speed_lines: radial speed streaks at the camera (per step). g.fx("speed_lines", pos)
fx exhaust: idle exhaust puffs. g.fx("exhaust", pos)
fx dirt: dirt spray off the track edge. g.fx("dirt", pos)
fx skid: tyre smoke from skidding (continuous). g.fx("skid", pos)
fx spark: metal sparks: scraping, hits on armour. g.fx("spark", pos)
g.race(o)
ai: racer
AGENTS.md:169: g.laps(3)                               … [1470 more characters]
```

### 5. `write_file`

```json
{
 "path": "games/island-kart.js",
 "content": "g.title(\"Coconut Cup\", { goal: \"Beat five rivals over three laps of the island\" })\ng.world({ sky: \"day\", terrain: \"island\" })\n\nconst lo = g.tune(\"rival_min\", 0.55, { min: 0.2, max: 0.9 })\nconst hi = g.tune(\"rival_max\", 0.85, { min: 0.4, max: 1 })\n\nconst t = g.track({ shape: \"island\", size: 90, width: 11 })\ng.race({ laps: 3, rivals: 5, boosts: 6, music: \"racing\", skill: [lo, hi] })\n\ng.scatter({ palm: 6, bush: 2, rock: 1, flowers: 2 }, { count: 240 })\n\ng.onLap((lap) => { if (lap === 3) g.sfx(\"go\") })\ng.onWin(() => { if (g.player) g.fx(\"confetti\", g.player.pos) })\ng.log(\"track length\", t.length)\n"
}
```

Result:

```
wrote games/island-kart.js (14 lines). Next: check.
```

### 6. `check`

```json
{
 "path": "games/island-kart.js"
}
```

### 7. `screenshot`

```json
{
 "path": "games/island-kart.js",
 "at": 8,
 "angles": "all"
}
```

### 8. `playtest`

```json
{
 "path": "games/island-kart.js",
 "seconds": 240
}
```

Result: 1 image(s)

```
island-kart.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (racing line bot) in 1.8 s, 18 s of play
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m

[Image: source: <path>
```

Result: 1 image(s)

```
saved games/.playset/island-kart-shot.png
island-kart.js at 8.0 s, 1298x738, bot racing line, view game+overview+top+side: mean brightness 0.44, dark 4 %, blown 0 %; game playing score 0; game camera: kart 164 px tall (1/4 of the view)
[Image: source: <path>
```

Result:

```
island-kart.js: beatable: novice 6/8, good 8/8, expert 8/8; fastest win 116.4 s (0 errors, 1 warning)
  ran      24 runs (racing line bot) in 74.5 s, 2916 s of play, 39x real time
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 6/8 (129 s), good 8/8 (119 s), expert 8/8 (117 s)
  warning  slow_step: a simulation step costs 4.8 ms on average (worst 399 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick

```

The basic race works and can be won, but the circuit is nearly a plain circle. I'll give it real corners and some island landmarks.

### 9. `api_search`

```json
{
 "query": "terrain"
}
```

Result:

```
AGENTS.md:63: | `terrain` | `"island"` (land with beaches in the sea), `"hills"`; shaped ground with collision, tracks and scatter follow it |
AGENTS.md:176: g.world({ sky: "sunset", terrain: "island" })
AGENTS.md:196: (`decor: false` turns it off, `decor: 2` doubles it). On land (`terrain`) the sky defaults to `golden`.

```

### 10. `api_search`

```json
{
 "query": "mountain"
}
```

Result:

```
mountain (nature): distant mountain with snow cap; params seed, color, snow. g.spawn("mountain", { at: [0, 0, 0], size: 28.2 })  // as built 28.2 x 16.8 x 27.2 m (w h d), at is the base
AGENTS.md:64: | `backdrop` | distant `"mountains"` (default with ground), `"hills"`, `"desert"`, `"snow"` or `false` |
AGENTS.md:98: `boulder`, `cliff`, `grass`, `flowers`, `mushroom`, `log`, `stump`, `cloud`, `mountain`, `cactus`

```

### 11. `write_file`

```json
{
 "path": "games/island-kart.js",
 "content": "g.title(\"Coconut Cup\", { goal: \"Beat five rivals over three laps of the island\" })\ng.world({ sky: \"day\", terrain: \"island\" })\n\nconst lo = g.tune(\"rival_min\", 0.55, { min: 0.2, max: 0.9 })\nconst hi = g.tune(\"rival_max\", 0.85, { min: 0.4, max: 1 })\n\n// East straight, north sweeper, a dip into the infield, west hairpin, southern esses.\nconst t = g.track({\n  points: [\n    [85, -20], [85, 30], [68, 68], [30, 78], [5, 52], [-22, 40], [-48, 62],\n    [-82, 52], [-88, 14], [-62, -8], [-56, -36], [-72, -66], [-40, -88],\n    [-4, -66], [32, -58], [62, -78], [82, -58],\n  ],\n  width: 11,\n})\ng.race({ laps: 3, rivals: 5, boosts: 6, music: \"racing\", skill: [lo, hi] })\n\n// Height of the land under a point, so landmarks sit on the shaped island.\nconst land = (x, z) => {\n  const hit = g.ray([x, 80, z], [0, -1, 0], 120)\n  return hit ? hit.point[1] ?? hit.point.y : 0\n}\nconst place = (prefab, x, z, opts = {}) =>\n  g.spawn(prefab, { at: [x, land(x, z) - 0.1, z], ...opts })\n\n// Infield landmarks\nplace(\"mountain\", 8, -8, { size: 46 })\nplace(\"hut\", 58, 18, { rot: 90 })\nplace(\"hut\", 56, 32, { rot: 110 })\nplace(\"hut\", 60, 4, { rot: 80 })\nplace(\"market_stall\", 66, -20, { rot: 90 })\nplace(\"windmill\", -30, 8, { rot: 200 })\n\ng.scatter({ palm: 6, bush: 2, rock: 1, flowers: 2 }, { count: 240 })\n\ng.onLap((lap) => { if (lap === 3) g.sfx(\"go\") })\ng.onWin(() => { if (g.player) g.fx(\"confetti\", g.player.pos) })\n"
}
```

Result:

```
wrote games/island-kart.js (37 lines). Next: check.
```

### 12. `check`

```json
{
 "path": "games/island-kart.js"
}
```

### 13. `screenshot`

```json
{
 "path": "games/island-kart.js",
 "at": 8,
 "angles": "all"
}
```

### 14. `playtest`

```json
{
 "path": "games/island-kart.js",
 "seconds": 240
}
```

Result: 1 image(s)

```
island-kart.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (racing line bot) in 6.1 s, 18 s of play
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m

[Image: source: <path>
```

Result: 1 image(s)

```
saved games/.playset/island-kart-shot.png
island-kart.js at 8.0 s, 1298x738, bot racing line, view game+overview+top+side: mean brightness 0.46, dark 2 %, blown 0 %; game playing score 0; game camera: kart 165 px tall (1/4 of the view)
[Image: source: <path>
```

Result:

```
island-kart.js: beatable: novice 0/8, good 4/8, expert 8/8; fastest win 81.1 s (0 errors, 2 warnings)
  ran      24 runs (racing line bot) in 244.4 s, 2073 s of play, 8x real time
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 0/8 (best 100 %), good 4/8 (82 s), expert 8/8 (83 s)
  warning  too_hard: novice wins 0/8 while expert wins 8/8: a first-time player will not finish
           fix: g.race({ ..., win: 3 }) on line 16: measured novice 50 %, expert 100 % over 4 runs each
  warning  slow_step: a simulation step costs 5.9 ms on average (worst 467 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick
  sweep    tune rival_min (novice/expert wins): 0.2 -> 0/100 %, 0.38 -> 0/100 %, 0.55 -> 0/100 %, 0.72 -> 0/100 %, 0.9 -> 0/25 %
  sweep    tune rival_max (novice/expert wins): 0.4 -> 100/100 %, 0.55 -> 100/100 %, 0.7 -> 0/100 %, 0.85 -> 0/100 %, 1 -> 0/0 %
  sweep    race g.race (novice/expert wins): skill: [0.7, 0.85] -> 0/100 %, skill: [0.65, 0.8] -> 0/75 %, skill: [0.6, 0.75] -> 0/100 %, grid: 0 -> 0/100 %, grid: 0, skill: [0.7, 0.85] -> 0/100 %, win: 3 -> 50/100 %

```

The layout is better, but it brought three problems. Novices now win 0 of 8, the sea has moved too far from the road, and a snowcap looks wrong in the tropics. I'll fix all three.

### 15. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": "terrain: \"island\" })",
 "new_text": "terrain: \"island\", groundSize: 230 })"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 2). Next: check.
```

### 16. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": "\"rival_max\", 0.85,",
 "new_text": "\"rival_max\", 0.64,"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 5). Next: check.
```

### 17. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": "{ size: 46 })",
 "new_text": "{ size: 46, params: { snow: false, color: \"#6b4a3a\" } })"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 27). Next: check.
```

### 18. `screenshot`

```json
{
 "path": "games/island-kart.js",
 "at": 14,
 "angles": "all"
}
```

### 19. `playtest`

```json
{
 "path": "games/island-kart.js",
 "seconds": 240
}
```

Result: 1 image(s)

```
saved games/.playset/island-kart-shot.png
island-kart.js at 14.0 s, 1298x738, bot racing line, view game+overview+top+side: mean brightness 0.47, dark 2 %, blown 0 %; game playing score 0; game camera: kart 177 px tall (1/4 of the view)
[Image: source: <path>
```

Result:

```
island-kart.js: beatable: novice 3/8, good 8/8, expert 8/8; fastest win 81.3 s (0 errors, 0 warnings)
  ran      24 runs (racing line bot) in 33.7 s, 2066 s of play, 61x real time
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 3/8 (92 s), good 8/8 (83 s), expert 8/8 (82 s)

```

### 20. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": "  width: 11,",
 "new_text": "  width: 11, size: 90,"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 13). Next: check.
```

### 21. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": ", groundSize: 230 })",
 "new_text": ", ground: \"sand\" })"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 2). Next: check.
```

### 22. `screenshot`

```json
{
 "path": "games/island-kart.js",
 "at": 14,
 "angles": "all"
}
```

Result: 1 image(s)

```
saved games/.playset/island-kart-shot.png
island-kart.js at 14.0 s, 1298x738, bot racing line, view game+overview+top+side: mean brightness 0.47, dark 2 %, blown 0 %; game playing score 0; game camera: kart 177 px tall (1/4 of the view)
[Image: source: <path>
```

`size` did nothing either. Both screenshots suggest the island has a fixed radius of about 190 m, so I'll scale the track up to reach the coast and remove the options that had no effect.

### 23. `write_file`

```json
{
 "path": "games/island-kart.js",
 "content": "g.title(\"Coconut Cup\", { goal: \"Beat five rivals over three laps of the island\" })\ng.world({ sky: \"day\", terrain: \"island\" })\n\nconst lo = g.tune(\"rival_min\", 0.55, { min: 0.2, max: 0.9 })\nconst hi = g.tune(\"rival_max\", 0.64, { min: 0.4, max: 1 })\n\n// East straight, north sweeper, a dip into the infield, west hairpin, southern esses.\n// Scaled so the outer corners run close to the beach (the island is about 190 m in radius).\nconst SCALE = 1.55\ng.track({\n  points: [\n    [85, -20], [85, 30], [68, 68], [30, 78], [5, 52], [-22, 40], [-48, 62],\n    [-82, 52], [-88, 14], [-62, -8], [-56, -36], [-72, -66], [-40, -88],\n    [-4, -66], [32, -58], [62, -78], [82, -58],\n  ].map(([x, z]) => [x * SCALE, z * SCALE]),\n  width: 11,\n})\ng.race({ laps: 3, rivals: 5, boosts: 6, music: \"racing\", skill: [lo, hi] })\n\n// Height of the land under a point, so landmarks sit on the shaped island.\nconst land = (x, z) => {\n  const hit = g.ray([x, 80, z], [0, -1, 0], 120)\n  return hit ? hit.point[1] ?? hit.point.y : 0\n}\nconst place = (prefab, x, z, opts = {}) =>\n  g.spawn(prefab, { at: [x, land(x, z) - 0.1, z], ...opts })\n\n// Volcano and a beach village beside the start straight\nplace(\"mountain\", 10, -12, { size: 80, params: { snow: false, color: \"#6b4a3a\" } })\nplace(\"hut\", 110, 2, { rot: 80 })\nplace(\"hut\", 108, 20, { rot: 90 })\nplace(\"hut\", 106, 38, { rot: 105 })\nplace(\"market_stall\", 114, -16, { rot: 90 })\nplace(\"windmill\", -66, -30, { rot: 250 })\n\ng.scatter({ palm: 6, bush: 2, rock: 1, flowers: 2 }, { count: 300 })\n\ng.onLap((lap) => { if (lap === 3) g.sfx(\"go\") })\ng.onWin(() => { if (g.player) g.fx(\"confetti\", g.player.pos) })\n"
}
```

Result:

```
wrote games/island-kart.js (39 lines). Next: check.
```

### 24. `check`

```json
{
 "path": "games/island-kart.js"
}
```

### 25. `screenshot`

```json
{
 "path": "games/island-kart.js",
 "at": 14,
 "angles": "all"
}
```

### 26. `playtest`

```json
{
 "path": "games/island-kart.js",
 "seconds": 240
}
```

### 27. `clip`

```json
{
 "path": "games/island-kart.js",
 "start": 4,
 "seconds": 24,
 "fps": 10
}
```

Result: 1 image(s)

```
island-kart.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (racing line bot) in 3.8 s, 18 s of play
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m

[Image: source: <path>
```

Result: 1 image(s)

```
saved games/.playset/island-kart-shot.png
island-kart.js at 14.0 s, 1298x738, bot racing line, view game+overview+top+side: mean brightness 0.40, dark 1 %, blown 0 %; game playing score 0; game camera: kart 162 px tall (1/4 of the view)
[Image: source: <path>
```

Result:

```
island-kart.js: beatable: novice 8/8, good 8/8, expert 8/8; fastest win 123.1 s (0 errors, 2 warnings)
  ran      24 runs (racing line bot) in 300.9 s, 3082 s of play, 10x real time
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 8/8 (135 s), good 8/8 (125 s), expert 8/8 (123 s)
  warning  too_easy: every run won, novice included (8/8, median 135 s), and no run took damage or lost: nothing threatens the player
           fix: none of the g.race settings tried reaches novice 40-80 % with expert 75 % or more over 4 runs each; closest g.race({ ..., skill: [0.95, 1] }) on line 18 (novice 0 %, expert 0 %), see the sweep line
  warning  slow_step: a simulation step costs 5.6 ms on average (worst 713 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick
  sweep    tune rival_min (novice/expert wins): 0.2 -> 100/100 %, 0.38 -> 100/100 %, 0.55 -> 100/100 %, 0.72 -> 100/100 %, 0.9 -> 0/100 %
  sweep    tune rival_max (novice/expert wins): 0.4 -> 100/100 %, 0.55 -> 100/100 %, 0.64 -> 100/100 %, 0.7 -> 100/100 %, 0.85 -> 0/100 %, 1 -> 0/50 %
  sweep    race g.race (novice/expert wins): skill: [0.9, 0.98] -> 0/0 %, skill: [0.95, 1] -> 0/0 %

```

Result: 1 image(s)

```
files: games/.playset/island-kart-clip.gif, games/.playset/island-kart-clip-sheet.png
games/.playset/island-kart-clip.gif 24.0 s from 4.0 s, 640x360 at 10 fps, 2890 KB; kept under 3 MB: every second frame kept (5.0 fps), scaled to 412x231; bot racing line; on average 26 % of pixels change per frame, 0 of 239 frames identical to the previous one; game playing score 0
[Image: source: <path>
```

### 28. `playtest`

```json
{
 "path": "games/island-kart.js",
 "seconds": 240,
 "fixes": false,
 "set": {
  "rival_max": 0.74
 }
}
```

### 29. `playtest`

```json
{
 "path": "games/island-kart.js",
 "seconds": 240,
 "fixes": false,
 "set": {
  "rival_max": 0.78
 }
}
```

Result:

```
island-kart.js: beatable: novice 8/8, good 8/8, expert 8/8; fastest win 124.6 s (0 errors, 2 warnings)
  ran      24 runs (racing line bot) in 88.2 s, 3099 s of play, 35x real time
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 8/8 (136 s), good 8/8 (125 s), expert 8/8 (126 s)
  warning  too_easy: every run won, novice included (8/8, median 136 s), and no run took damage or lost: nothing threatens the player
           fix: faster rivals: g.race({ skill: [0.92, 1.0] }), or a tighter track with more corners
  warning  slow_step: a simulation step costs 5.2 ms on average (worst 443 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick

```

Result:

```
island-kart.js: beatable: novice 6/8, good 8/8, expert 8/8; fastest win 124.2 s (0 errors, 1 warning)
  ran      24 runs (racing line bot) in 92.6 s, 3111 s of play, 34x real time
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 6/8 (136 s), good 8/8 (125 s), expert 8/8 (126 s)
  warning  slow_step: a simulation step costs 5.8 ms on average (worst 331 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick

```

0.78 fixes it. I'll also raise the slowest rival so the pack stays closer together, then confirm the final file and export it.

### 30. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": "\"rival_min\", 0.55,",
 "new_text": "\"rival_min\", 0.66,"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 4). Next: check.
```

### 31. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": "\"rival_max\", 0.64,",
 "new_text": "\"rival_max\", 0.78,"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 5). Next: check.
```

### 32. `check`

```json
{
 "path": "games/island-kart.js"
}
```

### 33. `playtest`

```json
{
 "path": "games/island-kart.js",
 "seconds": 240,
 "fixes": false
}
```

### 34. `clip`

```json
{
 "path": "games/island-kart.js",
 "start": 4,
 "seconds": 12
}
```

### 35. `export_web`

```json
{
 "path": "games/island-kart.js",
 "out": "dist/island-kart.html",
 "title": "Coconut Cup"
}
```

Result: 1 image(s)

```
island-kart.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (racing line bot) in 3.8 s, 18 s of play
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m

[Image: source: <path>
```

Result:

```
island-kart.js: beatable: novice 7/8, good 8/8, expert 8/8; fastest win 124.5 s (0 errors, 1 warning)
  ran      24 runs (racing line bot) in 91.3 s, 3112 s of play, 34x real time
  goal     Beat five rivals over three laps of the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 7/8 (135 s), good 8/8 (125 s), expert 8/8 (126 s)
  warning  slow_step: a simulation step costs 5.7 ms on average (worst 328 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick

```

Result: 1 image(s)

```
files: games/.playset/island-kart-clip.gif, games/.playset/island-kart-clip-sheet.png
games/.playset/island-kart-clip.gif 12.0 s from 4.0 s, 640x360 at 15 fps, 2858 KB; kept under 3 MB: every second frame kept (7.5 fps), scaled to 474x266; bot racing line; on average 27 % of pixels change per frame, 0 of 179 frames identical to the previous one; game playing score 0
[Image: source: <path>
```

Result:

```
wrote dist/island-kart.html (3.25 MB, engine 2.30 MB packed); open it in a browser or put it on any static host
```

Your kart racer, **Coconut Cup**, is finished and exported as a single web page. Open `dist/island-kart.html` in a browser, or upload it to any static web host.

**The race**
- You race five rivals over three laps, starting near the back of the grid, and you need to finish first to win.
- The circuit runs around the island close to the beach, with a long straight, a sweeping corner, a hairpin and a run of S-bends. It passes palms, thatched huts, a windmill and a volcano.
- There are six boost pads, drift boosts, a countdown, race music and a results screen. Your lap, position, lap time and speed show as you drive.

**Controls**

| Key | Action |
|---|---|
| W / S | Accelerate / brake |
| A / D | Steer |
| Shift | Hold to drift, release for a boost |
| R | Restart from the end card |

**Testing**
- **Difficulty:** in the final test, novice bots won 7 of 8 races, and good and expert bots won all 8. A win takes just over two minutes. It's a friendly difficulty, and a skilled player may want faster rivals.
- **Errors:** the final check found none.
- **Performance:** the playtest warned that some moments are heavy to simulate. The average is 5.7 ms per step, within the 16.7 ms a browser has per frame, but the worst spike was 328 ms, so you might see an occasional hitch.
- **Not tested:** I haven't opened the exported page in a browser, so play a quick race before you share it.

To make it harder, raise `rival_max` on line 5 of `games/island-kart.js`. It's at 0.78 now, and at 0.85 the novice bots stopped winning while the experts still won. You'd need to export again after changing it.
