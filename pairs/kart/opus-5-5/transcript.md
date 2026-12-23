# A kart racer on a tropical island: Opus 5.5

**Prompt:** Use playset to make a kart racing game on a tropical island where I race five rivals over three laps, then export it as a web page.

Model `claude-opus-5-5`, Claude Code 2.1.357. Total 287.5 s, model time 30.2 s, cost $0.248, 14 tool calls, 2684 output tokens.

Tool calls: playtest 4, check 2, edit_file 2, guide 1, new_game 1, write_file 1, clip 1, screenshot 1, export_web 1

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

### 3. `write_file`

```json
{
 "path": "games/island-kart.js",
 "content": "g.title(\"Palm Cove Grand Prix\", { goal: \"Finish first in the three-lap race around the island\" })\ng.world({ terrain: \"island\", sky: \"day\", water: 0.2, waterColor: \"turquoise\", bloom: 0.4 })\ng.track({ shape: \"island\", size: 55 })\ng.race({ laps: 3, rivals: 5, boosts: 4, music: \"racing\", skill: [0.55, 0.8] })\ng.scatter({ palm: 5, bush: 2, rock: 1, flowers: 1 }, { count: 220 })\ng.spawn(\"hut\", { at: [0, 0, 0] })\ng.spawn(\"boat\", { at: [75, 0.2, 20], rot: 40 })\ng.spawn(\"boat\", { at: [-70, 0.2, -35], rot: 200 })\n"
}
```

Result:

```
wrote games/island-kart.js (8 lines). Next: check.
```

### 4. `check`

```json
{
 "path": "games/island-kart.js"
}
```

Result: 1 image(s)

```
island-kart.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (racing line bot) in 4.8 s, 18 s of play
  goal     Finish first in the three-lap race around the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m

[Image: source: <path>
```

### 5. `playtest`

```json
{
 "path": "games/island-kart.js",
 "runs": 6,
 "seconds": 240
}
```

Result:

```
island-kart.js: beatable: novice 6/6, good 6/6, expert 6/6; fastest win 118.8 s (0 errors, 2 warnings)
  ran      18 runs (racing line bot) in 84.2 s, 2223 s of play, 26x real time
  goal     Finish first in the three-lap race around the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 6/6 (131 s), good 6/6 (121 s), expert 6/6 (119 s)
  warning  too_easy: every run won, novice included (6/6, median 131 s), and no run took damage or lost: nothing threatens the player
           fix: g.race({ ..., skill: [0.9, 0.98] }) on line 4: measured novice 0 %, expert 100 % over 4 runs each
  warning  slow_step: a simulation step costs 5.6 ms on average (worst 429 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick
  sweep    race g.race (novice/expert wins): skill: [0.9, 0.98] -> 0/100 %

```

### 6. `playtest`

```json
{
 "path": "games/island-kart.js",
 "runs": 6,
 "seconds": 240,
 "set": {
  "skill_min": 0.8,
  "skill_max": 0.92
 },
 "fixes": false
}
```

Result:

```
island-kart.js: beatable: novice 6/6, good 6/6, expert 6/6; fastest win 118.8 s (0 errors, 2 warnings)
  ran      18 runs (racing line bot) in 89.5 s, 2223 s of play, 25x real time
  goal     Finish first in the three-lap race around the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 6/6 (131 s), good 6/6 (121 s), expert 6/6 (119 s)
  warning  too_easy: every run won, novice included (6/6, median 131 s), and no run took damage or lost: nothing threatens the player
           fix: faster rivals: g.race({ skill: [0.92, 1.0] }), or a tighter track with more corners
  warning  slow_step: a simulation step costs 7.7 ms on average (worst 653 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick

```

### 7. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": "skill: [0.55, 0.8]",
 "new_text": "skill: [0.82, 0.94]"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 4). Next: check.
```

### 8. `playtest`

```json
{
 "path": "games/island-kart.js",
 "runs": 6,
 "seconds": 240,
 "fixes": false
}
```

Result:

```
island-kart.js: beatable: novice 0/6, good 6/6, expert 6/6; fastest win 120.5 s (0 errors, 2 warnings)
  ran      18 runs (racing line bot) in 57.9 s, 2259 s of play, 39x real time
  goal     Finish first in the three-lap race around the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 0/6 (best 100 %), good 6/6 (123 s), expert 6/6 (123 s)
  warning  too_hard: novice wins 0/6 while expert wins 6/6: a first-time player will not finish
           fix: slower rivals for everyone: g.race({ skill: [0.68, 0.82] }) (default 0.76-0.9 of top speed), or let a podium place win: g.race({ win: 3 })
  warning  slow_step: a simulation step costs 4.7 ms on average (worst 1070 ms); a browser frame has 16.7 ms for physics, script and drawing together
           fix: fewer dynamic bodies or less work per onUpdate; avoid spawning in every tick

```

Tuning the rivals' speed: at 0.55–0.8 every bot won, and at 0.82–0.94 novices never won. Now trying a middle value and trimming the scenery to speed up each simulation step.

### 9. `edit_file`

```json
{
 "path": "games/island-kart.js",
 "old_text": "skill: [0.82, 0.94] })\ng.scatter({ palm: 5, bush: 2, rock: 1, flowers: 1 }, { count: 220 })",
 "new_text": "skill: [0.74, 0.9] })\ng.scatter({ palm: 5, bush: 2, rock: 1, flowers: 1 }, { count: 150 })"
}
```

Result:

```
edited games/island-kart.js: replaced 1 occurrence (first at line 4). Next: check.
```

### 10. `playtest`

```json
{
 "path": "games/island-kart.js",
 "runs": 6,
 "seconds": 240,
 "fixes": false
}
```

Result:

```
island-kart.js: beatable: novice 3/6, good 6/6, expert 6/6; fastest win 120.2 s (0 errors, 0 warnings)
  ran      18 runs (racing line bot) in 12.0 s, 2265 s of play, 189x real time
  goal     Finish first in the three-lap race around the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m
  wins     novice 3/6 (131 s), good 6/6 (121 s), expert 6/6 (123 s)

```

Balanced, no warnings. Checking the visuals before exporting.

### 11. `check`

```json
{
 "path": "games/island-kart.js"
}
```

### 12. `clip`

```json
{
 "path": "games/island-kart.js",
 "seconds": 8,
 "start": 4
}
```

### 13. `screenshot`

```json
{
 "path": "games/island-kart.js",
 "at": 20,
 "angles": "overview"
}
```

Result: 1 image(s)

```
island-kart.js: ok (0 warnings); next: playtest for win rates and difficulty
  ran      3 runs (racing line bot) in 1.2 s, 18 s of play
  goal     Finish first in the three-lap race around the island
  player   top speed 24.0 m/s, accel 12.1 m/s2, turn radius 12.1 m

[Image: source: <path>
```

Result: 1 image(s)

```
files: games/.playset/island-kart-clip.gif, games/.playset/island-kart-clip-sheet.png
games/.playset/island-kart-clip.gif 8.0 s from 4.0 s, 640x360 at 15 fps, 2866 KB; kept under 3 MB: every second frame kept (7.5 fps); bot racing line; on average 26 % of pixels change per frame, 0 of 119 frames identical to the previous one; game playing score 0
[Image: source: <path>
```

Result: 1 image(s)

```
saved games/.playset/island-kart-shot.png
island-kart.js at 20.0 s, 1280x720, bot racing line, view overview: mean brightness 0.46, dark 0 %, blown 0 %; game playing score 0; game camera: kart 180 px tall (1/4 of the view)
[Image: source: <path>
```

Looks good. Exporting.

### 14. `export_web`

```json
{
 "path": "games/island-kart.js",
 "out": "dist/island-kart.html",
 "title": "Palm Cove Grand Prix"
}
```

Result:

```
wrote dist/island-kart.html (3.24 MB, engine 2.30 MB packed); open it in a browser or put it on any static host
```

I made **Palm Cove Grand Prix**, a kart race on a tropical island. You start last of six karts and race five rivals over three laps.

**Files**
- Game source: `games/island-kart.js` (8 lines)
- Web page: `dist/island-kart.html` (3.24 MB, one file). Open it in a browser from disk or put it on any static host.

**What's in it**
- A sandy island in turquoise water, with the track running around it.
- Palms, bushes, rocks and flowers along the road, a hut in the middle and two boats offshore. I didn't check that the boats actually show up in the game.
- Three laps, five computer-driven rivals, four boost pads, drifting with a boost when you let go, and racing music.
- On screen: lap, lap time, your place and speed, plus a win or lose card at the end.
- Controls: W/S to speed up and brake, A/D to steer, Shift to drift.

**Difficulty**
The first rival speed I tried was too easy: every test bot won, even the weakest one. The next was too hard: the weakest bot never won. I settled in between (`skill: [0.74, 0.9]`). The final test, with six runs per bot level, gave:

| Bot level | Wins | Typical race time |
|---|---|---|
| Novice | 3 of 6 | about 131 s |
| Good | 6 of 6 | about 121 s |
| Expert | 6 of 6 | about 123 s |

The last check and test reported no errors or warnings. I also cut the scenery from 220 to 150 objects, which fixed a warning that each game step was running slowly.

To make it harder, raise the `skill` numbers on line 4. To make it easier, lower them, or add `win: 3` so finishing in the top three counts as a win.
