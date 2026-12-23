# A platformer level up a ruined tower: Opus 5.6

**Prompt:** Use ledge to make a 2D platformer where a little explorer climbs a ruined tower, collecting coins, grabbing the key that opens a locked door and riding a moving platform over a spike pit to reach the flag at the top, and make sure a player can actually finish it.

Model `claude-opus-5-6`, Claude Code 2.1.357. Total 360.6 s, model time 52.2 s, cost $0.262, 6 tool calls, 5194 output tokens.

Tool calls: level_render 2, level_guide 1, level_write 1, level_edit 1, level_replay 1

### 1. `level_guide`

```json
{}
```

Result:

```
# Writing levels for Ledge

Ledge plays a 2D level headless with fixed-step physics and tells you why nobody can finish it.
Write a level as plain text, run `ledge check level.lvl` (or the MCP tool `level_check`), fix
what it reports, repeat until it says `beatable`.

## File layout

'''
name: Sky steps          # optional header lines, `key: value`
mode: platformer         # or topdown
map:
############################
#..........................#
#.....................G....#
#..........o.........####..#
#.........###.......o......#
#...o..............###.....#
#@.........................#
############################
'''

Rows are the map. Row 0 is the top line under `map:`. Column 0 is the first character.
Every diagnostic uses `(x,y)` = `(column,row)`. Short rows are padded with `.`.
Comments: `#` lines before `map:`, or `;` / `//` anywhere outside the map.

## Map characters

| char | meaning |
|---|---|
| `.` | empty (a space also works) |
| `#` | solid block |
| `=` | one-way platform: jump up through it, stand on top |
| `H` | ladder: Up/Down to climb; the top of a ladder can be stood on |
| `^` | spikes: touching the lower part of the tile kills the player |
| `@` | player start, exactly one |
| `G` | goal: touching any part of the tile wins |
| `o` | coin (collectible) |
| `k` | key: each key opens one door |
| `D` | locked door: solid until the player touches it holding a key; uses the key up |
| `E` | enemy: walks back and forth; touching it kills the player |
| `M` | moving platform; a run like `MMM` is one platform 3 tiles wide; stand on top |
| `~` | horizontal track for an `E` or `M` next to it (empty space) |
| `|` | vertical track for an `E` or `M` above or below it (empty space) |

Enemies without a track walk along their floor until a wall or a ledge. Platforms without a
track slide along their empty row. A grid mover starts at its own tile, moving right or down.

## Physics (platformer defaults)

- One tile is 16 px. The player is 10 px wide and 14 px tall, so a 1-tile gap or corridor fits.
- `jump: 3` means the player can jump onto a ledge 3 tiles above the floor, not 4.
- Run speed 6 tiles/s. A running jump clears a gap of 5 tiles (measured limit 5.8).
- Holding jump longer jumps higher. Coyote time: a jump still works 0.1 s after leaving a ledge.
- Falling out of the bottom of the map kills. The other map edges are walls.
- Top-down mode: no gravity, move in 8 directions; `=`, `H` and `M` mean nothing there.

`ledge check` prints th… [6391 more characters]
```

### 2. `level_write`

```json
{
 "path": "./ruined-tower.lvl",
 "text": "name: The Ruined Tower\nmode: platformer\nmap:\n########################\n#.....#................#\n#.....#................#\n#.....#.....o..o.......#\n#.....#................#\n#.....D..............G.#\n##H#####MMM........#####\n##H#####...........#####\n##H#####^^^^^^^^^^^#####\n##H#####################\n#.H....................#\n#.H....k...............#\n#.H...===..............#\n#.H.........o..........#\n#.H........===.........#\n#.H....................#\n###################H####\n#..................H...#\n#..................H...#\n#.......o.....o....H...#\n#..................H...#\n#......^^^...^^^...H...#\n##===###################\n#......................#\n#.===..................#\n#.......o..............#\n#......###.............#\n#.............o........#\n#............###.......#\n###################===##\n#......................#\n#..................===.#\n#.............o........#\n#............###.......#\n#.......o..............#\n#.@....###.............#\n########################\nentities:\nenemy 5,15 to 16,15 speed 2\n"
}
```

Result:

```
{"beatable":false,"capped":false,"check_ms":73376.8,"coins":{"collected":0,"total":9},"diagnostics":[{"at":[21,5],"code":"goal_unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: goal at (21,5) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"},{"at":[7,11],"code":"unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: key at (7,11) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"},{"at":[12,3],"code":"unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: coin at (12,3) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"},{"at":[15,3],"code":"unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: coin at (15,3) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"},{"at":[12,13],"code":"unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: coin at (12,13) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"},{"at":[8,19],"code":"unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: coin at (8,19) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"},{"at":[14,19],"code":"unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: coin at (14,19) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"},{"at":[8,25],"code":"unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: coin at (8,25) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"},{"at":[14,27],"code":"unreachable","fix":"shorten the gap to 5 tiles or less, or add a platform in between","from":[16,32],"max":5.8,"message":"unreachable: coin at (14,27) needs a 6.5-tile gap jump, max is 5.8 (from (16,32))","needs":6.5,"severity":"error"}],"errors":9,"height":37,"mode":"platformer","name":"The Ruined Tower","physi… [179 more characters]
```

The first draft fails for a real reason: the solid ceiling above each storey's last jump blocks the jump. I'll widen the crumbled openings.

### 3. `level_edit`

```json
{
 "path": "./ruined-tower.lvl",
 "rows": [
  {
   "y": 22,
   "text": "##=====#################"
  },
  {
   "y": 29,
   "text": "################======##"
  }
 ]
}
```

Result:

```
{"beatable":true,"capped":true,"check_ms":84143.7,"coins":{"collected":9,"total":9},"diagnostics":[{"code":"beatable","message":"beatable in 14.3 s, 9 of 9 coins","severity":"info"},{"code":"search_capped","message":"search stopped at the limit of 12000000 states; results may be incomplete (raise it with `--max-states N` or the MCP argument `max_states`)","severity":"warning"}],"errors":0,"frames":861,"height":37,"mode":"platformer","name":"The Ruined Tower","physics":{"gap_tiles":5.83,"jump_tiles":3,"run_tiles_per_s":6.01},"played":true,"search":{"searches":26,"states":46590626},"solution":"R16 RJ17 R22 .2 R16 RJ17 R27 .2 R23 RJ10 R14 L3 LJ24 L10 .2 L28 LJ16 L18 .1 L14 LJ9 J2 .2 L12 .1 R1 J10 .2 R12 RJ17 R28 .1 R15 RJ17 R29 RJ17 R2 U1 J3 U1 J7 LJ10 L20 LJ17 L36 LJ17 L43 LJ6 L16 U1 J13 U1 J9 U1 J5 RJ12 R37 RJ3 R18 RJ11 R28 RJ7 R8 .14 R6 RJ16 R35","summary":"beatable in 14.3 s, 9 of 9 coins","time_s":14.35,"verdict":"beatable","width":24}
```

Beatable with all 9 coins. Next I'll replay that run independently and look at the level.

### 4. `level_replay`

```json
{
 "path": "./ruined-tower.lvl",
 "inputs": "R16 RJ17 R22 .2 R16 RJ17 R27 .2 R23 RJ10 R14 L3 LJ24 L10 .2 L28 LJ16 L18 .1 L14 LJ9 J2 .2 L12 .1 R1 J10 .2 R12 RJ17 R28 .1 R15 RJ17 R29 RJ17 R2 U1 J3 U1 J7 LJ10 L20 LJ17 L36 LJ17 L43 LJ6 L16 U1 J13 U1 J9 U1 J5 RJ12 R37 RJ3 R18 RJ11 R28 RJ7 R8 .14 R6 RJ16 R35"
}
```

Result:

```
{"coins":9,"dead":false,"frames":861,"result":"won at frame 861 (14.3 s), 9 of 9 coins","won":true}
```

### 5. `level_render`

```json
{
 "path": "./ruined-tower.lvl",
 "out": "./ruined-tower.png"
}
```

### 6. `level_render`

```json
{
 "path": "./ruined-tower.lvl",
 "out": "./ruined-tower.gif"
}
```

Result: 1 image(s)

```
wrote ./ruined-tower.png (26986 bytes): beatable in 14.3 s, 9 of 9 coins
```

Result:

```
wrote ./ruined-tower.gif (756779 bytes): beatable in 14.3 s, 9 of 9 coins
```

The Ruined Tower is built, and it can be finished. Ledge's solver found a run that reaches the flag in 14.3 seconds with all 9 coins, and replaying those inputs separately also won.

**The climb, bottom to top**
1. **Entrance hall:** easy hops up stone blocks to a gap in the ceiling, with 2 coins.
2. **Broken steps:** the climb turns back the other way, with 2 more coins.
3. **Spike corridor:** two spike patches to jump, each with a coin above it, then a ladder.
4. **Key room:** a purple creature patrols the floor. The key sits on a high shelf, reached by a stepping platform with a coin. A long ladder leads up.
5. **Tower top:** the key opens the locked door. Behind it, a moving platform crosses an 11-tile spike pit, with 2 coins to grab on the way to the flag.

**Is it fair to play?**
- **No skipping the main parts:** the door fills the only opening in its wall, and there's just one key. The longest possible jump is about 5.8 tiles, so you need the platform to cross the pit.
- **First draft was unbeatable:** low ceilings blocked the jumps out of the bottom two storeys, so I widened those openings.
- **Getting stuck:** the check found no places where a player gets trapped, but it hit its search limit before trying every possibility. From the layout, I don't see any: a missed jump lets you try again or kills you on spikes.
- **Difficulty:** 14.3 seconds is the solver's time, so expect a person to take longer. Coins are optional; adding `coins: all` to the top of the level file makes them required.

To play it in your browser, run this from the project folder (it needs the `ledge` command installed):

`ledge play ruined-tower.lvl --web`

Files are in <tmp>
- ruined-tower.lvl
- ruined-tower.png
- ruined-tower.gif
