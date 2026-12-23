# A medieval town on a hill by a lake: Opus 5.6

**Prompt:** Build a medieval town on the hill by the lake: a castle with towers at the top, houses with colorful roofs on the slope below it, a market square with a well, a church with a bell tower, and a bridge over the water, then show me a picture.

Model `claude-opus-5-6`, Claude Code 2.1.357. Total 277.2 s, model time 239.9 s, cost $1.291, 40 tool calls, 28038 output tokens.

Tool calls: act 14, build 14, render 5, check 3, survey 2, reference 1, observe 1

### 1. `survey`

```json
{
 "size": 192
}
```

### 2. `reference`

```json
{}
```

### 3. `observe`

```json
{}
```

Result:

```
survey of 192x192 blocks around you (x -96..95, z -96..95); agent a stands at (0,60,0)
each cell is 4x4 blocks: the highest ground y in it, then what covers most of it: @ you, ~ water, * trees, g turf, a sand
x:      -96             -80             -64             -48             -32             -16             0               16              32              48              64              80
z   -96 54* 53* 52g 51g 51* 50g 51g 51g 51g 51g 50a 49a 49a 49a 50g 51* 51* 51g 51* 51* 52g 52g 52g 52g 52g 52g 52g 52g 52* 52g 52g 52g 52* 52* 52* 53* 54* 55* 58g 61* 62g 64g 65* 68* 69g 70* 70g 69*
z   -92 54g 53* 52g 52g 51g 51g 51g 52g 52* 51g 50g 50a 49a 49a 50g 51g 51g 52g 52g 51g 51g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 53* 53g 54g 54g 55g 57g 61g 62g 64g 66g 69g 70g 70g 70* 69g
z   -88 53* 52* 52* 52g 52g 52* 51* 52* 52* 51g 51g 50g 49a 50a 50g 51g 52g 52g 52g 51g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 53g 53g 54g 55g 55* 56* 58g 61g 63g 65g 68* 70g 71g 72g 70g 69*
z   -84 52* 52g 52* 52* 52g 52g 52g 51* 51* 51* 51* 50g 50a 50g 51g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52* 52g 52g 52g 52g 52g 53g 53g 53g 54g 56g 57g 58g 59g 61g 63g 66g 70g 73g 73g 73* 72g 69g
z   -80 52g 52g 52g 52* 52g 52* 52* 51g 50g 51g 51g 50g 50g 50g 51g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52g 53g 54g 54g 55g 56g 58g 60g 60g 61g 62g 64g 68g 71g 73g 74g 74g 73g 70g
z   -76 52g 52g 52* 52* 52g 51* 51* 51g 50* 50* 50g 51g 51* 51g 51g 52g 52g 52g 52g 52g 52g 52g 52g 52g 52* 52g 52g 53g 53g 53g 54g 54g 55g 58g 59g 60g 62g 63g 64g 63g 66g 69g 72g 73* 74g 74g 73g 71*
z   -72 53g 52g 52* 52* 51* 51* 50g 50g 50g 50g 50g 51g 51g 51g 52* 52g 52g 52g 53g 52g 52* 52g 52g 52g 52g 52g 53g 53g 54g 54g 55g 57g 58g 61g 62g 63g 64g 65g 65g 64g 66g 70g 72g 73* 74g 74g 75g 73g
z   -68 53* 53g 52* 52* 51g 50* 50a 49a 49a 49a 50a 51g 51g 52g 52g 52g 52g 53g 53g 53g 53g 53g 53g 52g 52g 52g 53g 54g 56g 57* 58g 60g 61g 62g 63g 66g 67g 67g 65g 65g 66* 69* 71g 73g 74g 75* 75g 74g
z   -64 53g 53g 52* 52g 51g 50g 49a 49a 49a 49a 50a 50g 51g 52g 52g 52g 52g 53g 53g 54g 55g 55g 54g 53g 53g 53g 54g 56g 57g 58g 59g 62g 63g 64g 65g 68g 68g 68g 67g 66g 67g 69g 72g 73g 74g 75g 75g 75g
z   -60 53g 52g 52g 51g 50g 50a 49a 49a 49a 50a 51* 51g 52g 52g 52g 52g 53g 54g 56g 56g 56g 56g 56g 55g 55g 55g 56g 57g 58g 59g 61g 64g 65g 66g 67g 70g 70g 71g 71g 69g 69g 71g 71* 73g 74g 75g 75g 74g
z   -56 52g 52* 52g 51g 50g 49a 49a 48a 48a 50a 51g 51g 52g 53g 53g 53g 53g 55g 57g 58g 58g 59g 59* 58g … [7906 more characters]
```

Result:

```
blocks (char name):
  . air
  g turf
  d soil
  s stone
  c rubble
  a sand
  v gravel
  ~ water
  L trunk
  * foliage
  p planks
  G glass
  b brick
  o coal_ore
  i iron_ore
  y clay
  n snow
  I ice
  B bedrock
  h thatch
  k slate
  m marble
  W cloth_white
  R cloth_red
  U cloth_blue
  D door
  H ladder
  t torch
  l lamp
  x workbench
  ^ stairs
  A ashlar
  P dark_planks
  T tiles
  M mossy_rubble
  F timber
  Y hay
  r path

recipes:
4 planks <- 1 trunk
4 stick <- 2 planks
1 workbench <- 4 planks
4 torch <- 1 coal + 1 stick
1 wood_pick <- 3 planks + 2 stick (needs a workbench within 4 blocks)
1 stone_pick <- 3 rubble + 2 stick (needs a workbench within 4 blocks)
1 wood_axe <- 3 planks + 2 stick (needs a workbench within 4 blocks)
1 stone_axe <- 3 rubble + 2 stick (needs a workbench within 4 blocks)
1 wood_shovel <- 1 planks + 2 stick (needs a workbench within 4 blocks)
1 stone_shovel <- 1 rubble + 2 stick (needs a workbench within 4 blocks)
3 door <- 6 planks (needs a workbench within 4 blocks)
3 ladder <- 7 stick (needs a workbench within 4 blocks)
4 stairs <- 6 planks (needs a workbench within 4 blocks)
4 ashlar <- 4 rubble (needs a workbench within 4 blocks)
4 dark_planks <- 4 planks + 1 coal (needs a workbench within 4 blocks)
4 tiles <- 4 clay (needs a workbench within 4 blocks)
4 timber <- 2 clay + 4 stick (needs a workbench within 4 blocks)
2 path <- 1 soil + 1 gravel

actions (one per line or separated by ';'; coordinates are block x y z, y is up, north is -z):
  move <north|south|east|west|up|down> [n]     walk n blocks (auto-jumps 1-block steps; up/down climbs ladders or swims)
  goto <x> <y> <z>  |  goto <x> <z>             walk a found path to a block; says why if it ends elsewhere
  jump
  mine <x> <y> <z>
  place <block> <x> <y> <z>                     door takes 2 cells (x y z and above)
  craft <item> [count]                          see `recipes`
  fill <x1> <y1> <z1> <x2> <y2> <z2> <block> [hollow|outline|keep|replace <block>]
  build <blueprint> at <x> <y> <z> [rotate 0|90|180|270]
  wait <ticks>
  give <item> [count]                           creative only
  tp <x> <y> <z>                                creative only; lands on the nearest place to stand and says where
  setblock <x> <y> <z> <block>                  same as place
block names: ours (see `blocks`) or Minecraft ids such as oak_planks, cobblestone, glass_pane, stone_stairs
```

Result:

```
tick 0 (0.0 s)  mode creative  agent a
position (0.50, 60.00, 0.50)  block (0,60,0)  standing on turf
inventory: empty  (creative: every block is free to place)
grids: rows north->south z -5..5, columns west->east x -5..5, @ = you
layer y=59 (below feet):
....ggggggg
...ggdddddd
...ggdddddd
...ggdgdddd
...ggggggdd
...ggggggdd
...ggggggdd
...gggggggd
....ggggggd
....ggggggd
........ggg
layer y=60 (feet):
...........
.....gggggg
.....gggggg
.....g.gggg
.........gg
.....@...gg
.........gg
..........g
..........g
..........g
...........
layer y=61 (head):
...........
...........
...........
...........
...........
.....@.....
...........
...........
...........
...........
...........
surface (top block | ground height vs your feet: 0 same, 1-9 higher, a-i 1-9 lower):
ggggggggggg | ccba0000000
ggggggggggg | dcb00111111
ggggggggggg | dca00111111
ggggggggggg | dba00101111
ggggggggggg | dba00000011
ggggg@ggggg | dba00000011
ggggggggggg | dba00000011
ggggggggggg | dba00000001
ggggggggggg | cbaa0000001
ggggggggggg | cbaa0000001
ggggggggggg | bbbaaaaa000
legend: .=air g=turf d=soil

```

### 4. `survey`

```json
{
 "center": [
  -14,
  14
 ],
 "size": 72,
 "cell": 2
}
```

Result:

```
survey of 72x72 blocks around (-14,14) (x -50..21, z -22..49); agent a stands at (0,60,0)
each cell is 2x2 blocks: the highest ground y in it, then what covers most of it: @ you, ~ water, * trees, g turf, a sand
x:      -50             -42             -34             -26             -18             -10             -2              6               14
z   -22 52g 54g 55g 55g 55g 55g 56g 55g 56g 55g 56g 55g 55g 55g 54g 54g 54g 54g 55g 56g 57g 57g 58g 58g 58g 59g 60g 61g 61g 62g 62g 62g 62g 62g 62g 62g
z   -20 53g 54g 55g 55g 56g 56g 56g 56g 55g 56g 56g 56g 55g 55g 55g 54g 53* 53* 54g 55g 55g 57g 58g 59g 59g 59g 60g 60g 61g 61g 62g 62g 62g 62g 62g 62g
z   -18 54g 54g 55g 56g 56g 56g 55g 56g 55g 56g 55g 56g 55g 56g 55g 53g 53* 52* 53* 54g 55g 56g 57g 58g 59g 59g 59g 60g 60g 61g 61g 61g 62g 62g 62g 62g
z   -16 54g 55g 55g 56g 56g 56g 56g 56g 56g 56g 56g 56g 56g 56g 55g 54g 52* 51* 53* 53g 54g 55g 56g 57g 58g 59g 59g 60g 60g 61g 61g 61g 61g 61g 61g 61g
z   -14 54g 55* 55* 56g 57g 56g 56g 56g 56g 55g 56g 56g 56g 55g 55g 54g 53g 53g 53g 53g 54g 55g 56g 58g 59g 59g 59g 60g 60g 61g 61g 61g 62g 62g 62g 62*
z   -12 53g 54* 55* 56* 57g 57g 57g 56g 56g 55g 56g 56g 56g 55g 55g 55g 55g 55g 54g 54g 54g 55g 56g 58g 59g 59g 59g 59g 60g 61g 61g 61g 61g 61g 61g 61*
z   -10 52g 54g 54* 56g 57g 57g 58g 57g 57g 57g 56g 56g 56g 56g 55g 55g 56g 56g 55g 55g 54g 55g 56g 58g 59g 59g 59g 59g 60g 61g 61g 61g 61g 61g 61g 61g
z    -8 52g 53g 55g 56g 58g 58g 58g 58g 58g 58g 57g 58g 57g 56g 56g 57g 57g 56g 56g 55g 54g 54g 56g 58g 59g 59g 59g 59g 60g 61g 61g 61g 61g 61g 61g 61g
z    -6 52g 54g 55g 56g 58g 59* 59* 59g 59g 59g 59g 59g 58g 58g 57g 57g 57g 56g 56g 55g 54g 54g 56g 57g 59g 59g 59g 59g 60g 61g 61g 61g 61g 62g 62g 62g
z    -4 53g 54g 56g 56g 58* 60* 60* 60g 60g 60g 60g 60g 59g 59g 57g 57g 57g 56g 56g 55g 54g 54g 55g 58g 59g 60g 60g 60g 61g 61g 62g 63* 63* 63* 63g 63g
z    -2 53g 55g 56g 57g 58g 60* 60g 61g 60g 61g 61g 61g 60g 59g 58g 57g 56* 56* 56g 55g 54g 54g 55g 58g 59g 60g 60g 60g 60g 61g 62g 63* 64* 65* 65g 64g
z     0 53g 55g 56g 57g 58g 60g 60g 61g 60g 61g 61g 61g 60g 60g 58g 57* 56* 56* 56g 55g 54g 54g 55g 58g 59g 59@ 59g 60g 60g 61g 62g 63g 64* 65* 65g 65g
z     2 53g 55g 56g 57g 58g 60g 60g 61g 61g 61g 61g 61g 60g 60g 58g 58* 56* 56* 56g 55g 55g 55g 56g 58g 59g 59g 59g 60g 60g 61g 62g 63g 64g 64g 64g 65g
z     4 53g 54g 56g 57g 58g 60g 60g 61g 61g 61g 61g 61g 60g 60g 58g 58g 57g 56g 56g 56g 56g 56g 57g 58g 59g 59g 59g 60g 60g 61g 61g 61g 62g 62g 62g 63g
z     6 53g 54g 56g 5… [3730 more characters]
```

### 5. `render`

```json
{
 "from": [
  -50,
  44,
  -22
 ],
 "to": [
  24,
  80,
  50
 ],
 "width": 1200,
 "height": 900
}
```

Result: 1 image(s)

```
region (-50,44,-22)-(24,80,50)
```

### 6. `act`

```json
{
 "actions": "tp 8 60 -3\nfill -44 57 -9 -35 72 1 air replace foliage\nfill -44 57 -9 -35 72 1 air replace trunk\nfill -22 54 -4 -11 70 6 air replace foliage\nfill -22 54 -4 -11 70 6 air replace trunk\nfill -20 52 -23 -9 68 -13 air replace foliage\nfill -20 52 -23 -9 68 -13 air replace trunk\nfill -21 57 -7 -15 72 1 air\nfill -21 46 -7 -15 56 1 rubble"
}
```

Result:

```
ok   tp 8 60 -3: teleported to (8,62,-3), the nearest place to stand: (8,60,-3) is inside soil
ok   fill -44 57 -9 -35 72 1 air replace foliage: filled 53 cells with air from (-44,57,-9) to (-35,72,1)
ok   fill -44 57 -9 -35 72 1 air replace trunk: filled 6 cells with air from (-44,57,-9) to (-35,72,1)
ok   fill -22 54 -4 -11 70 6 air replace foliage: filled 57 cells with air from (-22,54,-4) to (-11,70,6)
ok   fill -22 54 -4 -11 70 6 air replace trunk: filled 5 cells with air from (-22,54,-4) to (-11,70,6)
ok   fill -20 52 -23 -9 68 -13 air replace foliage: filled 57 cells with air from (-20,52,-23) to (-9,68,-13)
ok   fill -20 52 -23 -9 68 -13 air replace trunk: filled 6 cells with air from (-20,52,-23) to (-9,68,-13)
ok   fill -21 57 -7 -15 72 1 air: filled 25 cells with air from (-21,57,-7) to (-15,72,1)
ok   fill -21 46 -7 -15 56 1 rubble: filled 693 cells with rubble from (-21,46,-7) to (-15,56,1)
agent a at (8,62,-3), tick 0
```

### 7. `build`

```json
{
 "blueprint": {
  "name": "tall",
  "palette": {},
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " ccccccc ",
    " cH...xc ",
    " c.....c ",
    " c....lc ",
    " cccDccc ",
    "         "
   ],
   [
    "         ",
    " cGcccGc ",
    " cH....c ",
    " G.....G ",
    " c.....c ",
    " cGcDcGc ",
    "         "
   ],
   [
    "         ",
    " LLLLLLL ",
    " LHppppL ",
    " LpppppL ",
    " LpppppL ",
    " LLLLLLL ",
    "         "
   ],
   [
    "         ",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F....lF ",
    " LFFFFFL ",
    "         "
   ],
   [
    "         ",
    " LGFGFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFGFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -21,
  56,
  -7
 ],
 "rotate": 270
}
```

Result:

```
built 'tall' 7x11x9 at (-21,56,-7)-(-15,66,1): 228 blocks changed
```

### 8. `act`

```json
{
 "actions": "fill -10 56 -7 -4 72 1 air\nfill -10 46 -7 -4 55 1 rubble\nbuild tall at -10 55 -7 rotate 90"
}
```

Result (error):

```
ok   fill -10 56 -7 -4 72 1 air: filled 18 cells with air from (-10,56,-7) to (-4,72,1)
ok   fill -10 46 -7 -4 55 1 rubble: filled 630 cells with rubble from (-10,46,-7) to (-4,55,1)
FAIL build tall at -10 55 -7 rotate 90: blueprint 'tall' not found (pass a path to a .json blueprint)
agent a at (8,62,-3), tick 0
```

### 9. `render`

```json
{
 "from": [
  -24,
  48,
  -10
 ],
 "to": [
  0,
  72,
  6
 ]
}
```

Result: 1 image(s)

```
region (-24,48,-10)-(0,72,6); checks: 0 errors, 0 warnings
```

### 10. `act`

```json
{
 "actions": "fill -21 56 -17 -15 72 -9 air\nfill -21 46 -17 -15 55 -9 rubble\nfill -10 56 -17 -4 72 -9 air\nfill -10 46 -17 -4 55 -9 rubble\nfill -21 57 14 -15 72 22 air\nfill -21 46 14 -15 56 22 rubble\nfill -10 54 15 -4 72 23 air\nfill -10 42 15 -4 53 23 rubble\nfill -21 55 24 -15 72 32 air\nfill -21 46 24 -15 54 32 rubble\nfill -33 61 15 -25 72 21 air\nfill -33 54 15 -25 60 21 rubble\nfill -30 60 25 -22 72 31 air\nfill -30 50 25 -22 59 31 rubble\nfill 7 58 4 13 72 12 air\nfill 7 46 4 13 57 12 rubble\nfill 9 62 -12 17 74 -6 air\nfill 9 54 -12 17 61 -6 rubble\nfill 18 51 24 24 64 32 air\nfill 18 42 24 24 50 32 rubble"
}
```

Result:

```
ok   fill -21 56 -17 -15 72 -9 air: filled 6 cells with air from (-21,56,-17) to (-15,72,-9)
ok   fill -21 46 -17 -15 55 -9 rubble: filled 630 cells with rubble from (-21,46,-17) to (-15,55,-9)
ok   fill -10 56 -17 -4 72 -9 air: filled 33 cells with air from (-10,56,-17) to (-4,72,-9)
ok   fill -10 46 -17 -4 55 -9 rubble: filled 630 cells with rubble from (-10,46,-17) to (-4,55,-9)
ok   fill -21 57 14 -15 72 22 air: filled 56 cells with air from (-21,57,14) to (-15,72,22)
ok   fill -21 46 14 -15 56 22 rubble: filled 693 cells with rubble from (-21,46,14) to (-15,56,22)
ok   fill -10 54 15 -4 72 23 air: filled 9 cells with air from (-10,54,15) to (-4,72,23)
ok   fill -10 42 15 -4 53 23 rubble: filled 756 cells with rubble from (-10,42,15) to (-4,53,23)
ok   fill -21 55 24 -15 72 32 air: filled 140 cells with air from (-21,55,24) to (-15,72,32)
ok   fill -21 46 24 -15 54 32 rubble: filled 567 cells with rubble from (-21,46,24) to (-15,54,32)
ok   fill -33 61 15 -25 72 21 air: filled 23 cells with air from (-33,61,15) to (-25,72,21)
ok   fill -33 54 15 -25 60 21 rubble: filled 441 cells with rubble from (-33,54,15) to (-25,60,21)
ok   fill -30 60 25 -22 72 31 air: filled 36 cells with air from (-30,60,25) to (-22,72,31)
ok   fill -30 50 25 -22 59 31 rubble: filled 630 cells with rubble from (-30,50,25) to (-22,59,31)
ok   fill 7 58 4 13 72 12 air: filled 69 cells with air from (7,58,4) to (13,72,12)
ok   fill 7 46 4 13 57 12 rubble: filled 756 cells with rubble from (7,46,4) to (13,57,12)
ok   fill 9 62 -12 17 74 -6 air: filled 0 cells with air from (9,62,-12) to (17,74,-6)
ok   fill 9 54 -12 17 61 -6 rubble: filled 504 cells with rubble from (9,54,-12) to (17,61,-6)
ok   fill 18 51 24 24 64 32 air: filled 1 cells with air from (18,51,24) to (24,64,32)
ok   fill 18 42 24 24 50 32 rubble: filled 567 cells with rubble from (18,42,24) to (24,50,32)
agent a at (8,62,-3), tick 0
```

### 11. `act`

```json
{
 "actions": "fill -41 62 -5 -23 90 13 air\nfill -41 50 -5 -23 60 13 rubble\nfill -41 61 -5 -23 61 13 path\nfill -39 62 -3 -25 67 11 ashlar\nfill -38 62 -2 -26 67 10 air\nfill -39 61 -3 -25 61 11 ashlar\nfill -38 61 -2 -26 61 10 path\nfill -41 62 -4 -37 72 -2 ashlar\nfill -40 62 -5 -38 72 -1 ashlar\nfill -41 62 10 -37 72 12 ashlar\nfill -40 62 9 -38 72 13 ashlar\nfill -27 62 -4 -23 72 -2 ashlar\nfill -26 62 -5 -24 72 -1 ashlar\nfill -27 62 10 -23 72 12 ashlar\nfill -26 62 9 -24 72 13 ashlar\nfill -26 58 1 -24 71 2 ashlar\nfill -26 58 6 -24 71 7 ashlar\nfill -26 66 3 -24 69 5 ashlar\nfill -26 62 3 -24 65 5 air\nfill -23 60 3 -23 60 5 ashlar\nfill -23 61 3 -23 64 5 air\nfill -22 50 3 -22 59 5 ashlar\nfill -21 50 3 -21 58 5 ashlar\nfill -23 64 1 -23 69 1 cloth_red\nfill -23 64 7 -23 69 7 cloth_red\nfill -37 62 -2 -31 78 4 ashlar outline\nfill -36 67 -1 -32 67 3 planks\nfill -36 72 -1 -32 72 3 planks\nplace lamp -36 62 3\nplace lamp -36 68 3\nplace lamp -36 73 3\nplace door -31 62 1\nfill -38 78 -3 -30 78 5 ashlar\nplace glass -31 69 -1\nplace glass -31 69 3\nplace glass -31 74 -1\nplace glass -31 74 1\nplace glass -31 74 3\nplace glass -35 69 4\nplace glass -33 69 4\nplace glass -35 74 4\nplace glass -33 74 4\nplace glass -31 75 1\nplace glass -34 75 4\nfill -36 79 -1 -32 81 3 ashlar\nfill -37 82 -2 -31 82 4 cloth_blue\nfill -36 83 -1 -32 83 3 cloth_blue\nfill -35 84 0 -33 85 2 cloth_blue\nfill -34 86 1 -34 91 1 timber\nfill -33 90 1 -31 91 1 cloth_red\nplace lamp -27 62 9\nplace lamp -28 62 -1\nplace lamp -37 62 9\nfill -30 62 9 -28 62 9 hay\nplace workbench -33 62 9"
}
```

Result:

```
ok   fill -41 62 -5 -23 90 13 air: filled 0 cells with air from (-41,62,-5) to (-23,90,13)
ok   fill -41 50 -5 -23 60 13 rubble: filled 3971 cells with rubble from (-41,50,-5) to (-23,60,13)
ok   fill -41 61 -5 -23 61 13 path: filled 361 cells with path from (-41,61,-5) to (-23,61,13)
ok   fill -39 62 -3 -25 67 11 ashlar: filled 1350 cells with ashlar from (-39,62,-3) to (-25,67,11)
ok   fill -38 62 -2 -26 67 10 air: filled 1014 cells with air from (-38,62,-2) to (-26,67,10)
ok   fill -39 61 -3 -25 61 11 ashlar: filled 225 cells with ashlar from (-39,61,-3) to (-25,61,11)
ok   fill -38 61 -2 -26 61 10 path: filled 169 cells with path from (-38,61,-2) to (-26,61,10)
ok   fill -41 62 -4 -37 72 -2 ashlar: filled 141 cells with ashlar from (-41,62,-4) to (-37,72,-2)
ok   fill -40 62 -5 -38 72 -1 ashlar: filled 60 cells with ashlar from (-40,62,-5) to (-38,72,-1)
ok   fill -41 62 10 -37 72 12 ashlar: filled 141 cells with ashlar from (-41,62,10) to (-37,72,12)
ok   fill -40 62 9 -38 72 13 ashlar: filled 60 cells with ashlar from (-40,62,9) to (-38,72,13)
ok   fill -27 62 -4 -23 72 -2 ashlar: filled 141 cells with ashlar from (-27,62,-4) to (-23,72,-2)
ok   fill -26 62 -5 -24 72 -1 ashlar: filled 60 cells with ashlar from (-26,62,-5) to (-24,72,-1)
ok   fill -27 62 10 -23 72 12 ashlar: filled 141 cells with ashlar from (-27,62,10) to (-23,72,12)
ok   fill -26 62 9 -24 72 13 ashlar: filled 60 cells with ashlar from (-26,62,9) to (-24,72,13)
ok   fill -26 58 1 -24 71 2 ashlar: filled 70 cells with ashlar from (-26,58,1) to (-24,71,2)
ok   fill -26 58 6 -24 71 7 ashlar: filled 70 cells with ashlar from (-26,58,6) to (-24,71,7)
ok   fill -26 66 3 -24 69 5 ashlar: filled 30 cells with ashlar from (-26,66,3) to (-24,69,5)
ok   fill -26 62 3 -24 65 5 air: filled 12 cells with air from (-26,62,3) to (-24,65,5)
ok   fill -23 60 3 -23 60 5 ashlar: filled 3 cells with ashlar from (-23,60,3) to (-23,60,5)
ok   fill -23 61 3 -23 64 5 air: filled 3 cells with air from (-23,61,3) to (-23,64,5)
ok   fill -22 50 3 -22 59 5 ashlar: filled 30 cells with ashlar from (-22,50,3) to (-22,59,5)
ok   fill -21 50 3 -21 58 5 ashlar: filled 27 cells with ashlar from (-21,50,3) to (-21,58,5)
ok   fill -23 64 1 -23 69 1 cloth_red: filled 6 cells with cloth_red from (-23,64,1) to (-23,69,1)
ok   fill -23 64 7 -23 69 7 cloth_red: filled 6 cells with cloth_red from (-23,64,7) to (-23,69,7)
ok   fill -37 62 -2 -31 78 4 ashlar outline: filled 447 cells with ashlar from (-37,62,-2) to (-31,78,4)
o… [2260 more characters]
```

### 12. `act`

```json
{
 "actions": "fill -3 60 -15 7 90 4 air\nfill -2 50 -14 6 59 -2 ashlar\nfill 0 50 -1 4 59 4 ashlar\nfill -2 60 -14 6 66 -2 marble\nfill -1 60 -13 5 66 -3 air\nfill -1 59 -13 5 59 -3 dark_planks\nfill -3 65 -15 -3 65 -2 slate\nfill 7 65 -15 7 65 -2 slate\nfill -2 66 -15 -2 66 -2 slate\nfill 6 66 -15 6 66 -2 slate\nfill -1 67 -14 5 67 -14 marble\nfill -1 67 -2 5 67 -2 marble\nfill 0 68 -14 4 68 -14 marble\nfill 0 68 -2 4 68 -2 marble\nfill 1 69 -14 3 69 -14 marble\nfill 1 69 -2 3 69 -2 marble\nfill -1 67 -15 -1 67 -2 slate\nfill 5 67 -15 5 67 -2 slate\nfill 0 68 -15 0 68 -2 slate\nfill 4 68 -15 4 68 -2 slate\nfill 1 69 -15 1 69 -2 slate\nfill 3 69 -15 3 69 -2 slate\nfill 2 70 -15 2 70 -2 slate\nfill 6 61 -12 6 63 -12 glass\nfill 6 61 -9 6 63 -9 glass\nfill 6 61 -6 6 63 -6 glass\nfill -2 61 -12 -2 63 -12 glass\nfill -2 61 -9 -2 63 -9 glass\nfill -2 61 -6 -2 63 -6 glass\nfill 1 62 -14 3 64 -14 glass\nfill 0 60 -1 4 77 3 marble\nfill 1 60 0 3 70 2 air\nfill 1 72 -1 3 76 3 air\nfill 0 72 0 4 76 2 air\nfill 2 60 -2 2 62 -1 air\nplace door 2 60 3\nplace glass 2 64 3\nplace glass 2 65 3\nplace glass 2 68 3\nplace glass 4 65 1\nplace glass 4 68 1\nplace lamp 1 60 0\nfill 0 71 -1 4 71 3 ashlar\nfill 0 77 -1 4 77 3 ashlar\nplace timber 2 76 1\nfill 1 75 0 3 75 2 hay\nfill 1 74 0 3 74 2 hay\nplace iron_ore 2 73 1\nfill -1 78 -2 5 78 4 tiles\nfill 0 79 -1 4 80 3 tiles\nfill 1 81 0 3 83 2 tiles\nfill 2 84 1 2 90 1 dark_planks\nfill 1 88 1 3 88 1 dark_planks\nplace marble 2 60 -13\nplace marble 2 61 -13\nplace lamp 0 60 -13\nplace lamp 4 60 -13\nplace lamp 5 60 -4\nfill 0 60 -11 1 60 -11 stairs\nfill 3 60 -11 4 60 -11 stairs\nfill 0 60 -9 1 60 -9 stairs\nfill 3 60 -9 4 60 -9 stairs\nfill 0 60 -7 1 60 -7 stairs\nfill 3 60 -7 4 60 -7 stairs"
}
```

Result:

```
ok   fill -3 60 -15 7 90 4 air: filled 68 cells with air from (-3,60,-15) to (7,90,4)
ok   fill -2 50 -14 6 59 -2 ashlar: filled 1170 cells with ashlar from (-2,50,-14) to (6,59,-2)
ok   fill 0 50 -1 4 59 4 ashlar: filled 300 cells with ashlar from (0,50,-1) to (4,59,4)
ok   fill -2 60 -14 6 66 -2 marble: filled 819 cells with marble from (-2,60,-14) to (6,66,-2)
ok   fill -1 60 -13 5 66 -3 air: filled 539 cells with air from (-1,60,-13) to (5,66,-3)
ok   fill -1 59 -13 5 59 -3 dark_planks: filled 77 cells with dark_planks from (-1,59,-13) to (5,59,-3)
ok   fill -3 65 -15 -3 65 -2 slate: filled 14 cells with slate from (-3,65,-15) to (-3,65,-2)
ok   fill 7 65 -15 7 65 -2 slate: filled 14 cells with slate from (7,65,-15) to (7,65,-2)
ok   fill -2 66 -15 -2 66 -2 slate: filled 14 cells with slate from (-2,66,-15) to (-2,66,-2)
ok   fill 6 66 -15 6 66 -2 slate: filled 14 cells with slate from (6,66,-15) to (6,66,-2)
ok   fill -1 67 -14 5 67 -14 marble: filled 7 cells with marble from (-1,67,-14) to (5,67,-14)
ok   fill -1 67 -2 5 67 -2 marble: filled 7 cells with marble from (-1,67,-2) to (5,67,-2)
ok   fill 0 68 -14 4 68 -14 marble: filled 5 cells with marble from (0,68,-14) to (4,68,-14)
ok   fill 0 68 -2 4 68 -2 marble: filled 5 cells with marble from (0,68,-2) to (4,68,-2)
ok   fill 1 69 -14 3 69 -14 marble: filled 3 cells with marble from (1,69,-14) to (3,69,-14)
ok   fill 1 69 -2 3 69 -2 marble: filled 3 cells with marble from (1,69,-2) to (3,69,-2)
ok   fill -1 67 -15 -1 67 -2 slate: filled 14 cells with slate from (-1,67,-15) to (-1,67,-2)
ok   fill 5 67 -15 5 67 -2 slate: filled 14 cells with slate from (5,67,-15) to (5,67,-2)
ok   fill 0 68 -15 0 68 -2 slate: filled 14 cells with slate from (0,68,-15) to (0,68,-2)
ok   fill 4 68 -15 4 68 -2 slate: filled 14 cells with slate from (4,68,-15) to (4,68,-2)
ok   fill 1 69 -15 1 69 -2 slate: filled 14 cells with slate from (1,69,-15) to (1,69,-2)
ok   fill 3 69 -15 3 69 -2 slate: filled 14 cells with slate from (3,69,-15) to (3,69,-2)
ok   fill 2 70 -15 2 70 -2 slate: filled 14 cells with slate from (2,70,-15) to (2,70,-2)
ok   fill 6 61 -12 6 63 -12 glass: filled 3 cells with glass from (6,61,-12) to (6,63,-12)
ok   fill 6 61 -9 6 63 -9 glass: filled 3 cells with glass from (6,61,-9) to (6,63,-9)
ok   fill 6 61 -6 6 63 -6 glass: filled 3 cells with glass from (6,61,-6) to (6,63,-6)
ok   fill -2 61 -12 -2 63 -12 glass: filled 3 cells with glass from (-2,61,-12) to (-2,63,-12)
ok   fill -2 61 -9 -2 63 -9 g… [2838 more characters]
```

### 13. `act`

```json
{
 "actions": "fill -14 58 5 5 70 14 air\nfill -14 48 5 5 56 14 ashlar\nfill -14 57 5 5 57 14 path\nfill 1 58 5 3 58 5 ashlar\nfill -14 58 14 5 58 14 ashlar\nfill 5 58 10 5 58 14 ashlar\nfill -13 58 14 -12 58 14 air\nfill -13 48 15 -12 56 15 ashlar\nfill -13 57 15 -12 60 15 air\nfill -13 48 16 -12 55 16 ashlar\nfill -13 56 16 -12 60 16 air\nfill 6 48 7 6 57 9 path\nfill 6 58 7 6 62 9 air\nfill -20 52 3 -15 60 5 path replace turf\nfill -13 48 -18 -12 60 4 path replace turf\nfill -13 48 17 -12 60 26 path replace turf\nfill -14 48 26 -11 60 28 path replace turf\nfill -14 48 26 -11 60 28 path replace sand\nfill -14 48 -4 -14 60 -2 path replace turf\nfill -11 48 -4 -11 60 -2 path replace turf\nfill -14 48 -14 -14 60 -12 path replace turf\nfill -11 48 -14 -11 60 -12 path replace turf\nfill -14 48 17 -14 55 19 ashlar\nfill -11 48 18 -11 53 20 ashlar\nfill -14 50 27 -14 53 29 ashlar\nfill -6 58 8 -4 58 10 rubble\nplace water -5 58 9\nplace timber -6 59 8\nplace timber -4 59 8\nplace timber -6 59 10\nplace timber -4 59 10\nplace timber -6 60 8\nplace timber -4 60 8\nplace timber -6 60 10\nplace timber -4 60 10\nfill -7 61 7 -3 61 11 tiles\nfill -6 62 8 -4 62 10 tiles\nplace tiles -5 63 9\nfill -11 58 7 -9 60 9 timber\nfill -11 58 8 -9 60 8 air\nfill -10 58 7 -10 60 9 air\nfill -11 58 9 -9 58 9 planks\nfill -11 61 7 -9 61 9 cloth_red\nfill -10 61 7 -10 61 9 cloth_white\nfill -1 58 10 1 60 12 timber\nfill -1 58 11 1 60 11 air\nfill 0 58 10 0 60 12 air\nfill -1 58 12 1 58 12 planks\nfill -1 61 10 1 61 12 cloth_blue\nfill 0 61 10 0 61 12 cloth_white\nfill -10 58 11 -8 60 13 timber\nfill -10 58 12 -8 60 12 air\nfill -9 58 11 -9 60 13 air\nfill -10 58 13 -8 58 13 hay\nfill -10 61 11 -8 61 13 hay\nfill -9 61 11 -9 61 13 cloth_white\nplace hay 3 58 13\nplace hay 4 58 13\nplace hay 4 59 13\nplace timber -14 59 14\nplace lamp -14 60 14\nplace timber 5 59 14\nplace lamp 5 60 14\nplace timber -11 59 14\nplace lamp -11 60 14\nplace timber -14 58 6\nplace timber -14 59 6\nplace lamp -14 60 6\nplace timber 5 59 10\nplace lamp 5 60 10"
}
```

Result:

```
ok   fill -14 58 5 5 70 14 air: filled 38 cells with air from (-14,58,5) to (5,70,14)
ok   fill -14 48 5 5 56 14 ashlar: filled 1800 cells with ashlar from (-14,48,5) to (5,56,14)
ok   fill -14 57 5 5 57 14 path: filled 200 cells with path from (-14,57,5) to (5,57,14)
ok   fill 1 58 5 3 58 5 ashlar: filled 3 cells with ashlar from (1,58,5) to (3,58,5)
ok   fill -14 58 14 5 58 14 ashlar: filled 20 cells with ashlar from (-14,58,14) to (5,58,14)
ok   fill 5 58 10 5 58 14 ashlar: filled 4 cells with ashlar from (5,58,10) to (5,58,14)
ok   fill -13 58 14 -12 58 14 air: filled 2 cells with air from (-13,58,14) to (-12,58,14)
ok   fill -13 48 15 -12 56 15 ashlar: filled 18 cells with ashlar from (-13,48,15) to (-12,56,15)
ok   fill -13 57 15 -12 60 15 air: filled 0 cells with air from (-13,57,15) to (-12,60,15)
ok   fill -13 48 16 -12 55 16 ashlar: filled 16 cells with ashlar from (-13,48,16) to (-12,55,16)
ok   fill -13 56 16 -12 60 16 air: filled 0 cells with air from (-13,56,16) to (-12,60,16)
ok   fill 6 48 7 6 57 9 path: filled 30 cells with path from (6,48,7) to (6,57,9)
ok   fill 6 58 7 6 62 9 air: filled 2 cells with air from (6,58,7) to (6,62,9)
ok   fill -20 52 3 -15 60 5 path replace turf: filled 18 cells with path from (-20,52,3) to (-15,60,5)
ok   fill -13 48 -18 -12 60 4 path replace turf: filled 46 cells with path from (-13,48,-18) to (-12,60,4)
ok   fill -13 48 17 -12 60 26 path replace turf: filled 20 cells with path from (-13,48,17) to (-12,60,26)
ok   fill -14 48 26 -11 60 28 path replace turf: filled 10 cells with path from (-14,48,26) to (-11,60,28)
ok   fill -14 48 26 -11 60 28 path replace sand: filled 0 cells with path from (-14,48,26) to (-11,60,28)
ok   fill -14 48 -4 -14 60 -2 path replace turf: filled 3 cells with path from (-14,48,-4) to (-14,60,-2)
ok   fill -11 48 -4 -11 60 -2 path replace turf: filled 3 cells with path from (-11,48,-4) to (-11,60,-2)
ok   fill -14 48 -14 -14 60 -12 path replace turf: filled 3 cells with path from (-14,48,-14) to (-14,60,-12)
ok   fill -11 48 -14 -11 60 -12 path replace turf: filled 3 cells with path from (-11,48,-14) to (-11,60,-12)
ok   fill -14 48 17 -14 55 19 ashlar: filled 24 cells with ashlar from (-14,48,17) to (-14,55,19)
ok   fill -11 48 18 -11 53 20 ashlar: filled 18 cells with ashlar from (-11,48,18) to (-11,53,20)
ok   fill -14 50 27 -14 53 29 ashlar: filled 12 cells with ashlar from (-14,50,27) to (-14,53,29)
ok   fill -6 58 8 -4 58 10 rubble: filled 9 cells with rubble from (-6,58,8) … [3180 more characters]
```

### 14. `act`

```json
{
 "actions": "fill -11 44 25 -10 51 29 ashlar\nfill -11 52 25 -10 60 29 air\nfill -9 51 25 -7 52 29 ashlar\nfill -6 52 25 -4 53 29 ashlar\nfill -3 53 25 7 54 29 ashlar\nfill 8 52 25 10 53 29 ashlar\nfill 11 51 25 13 52 29 ashlar\nfill 14 42 25 15 51 29 ashlar\nfill 16 42 25 17 50 29 path\nfill 14 52 25 17 60 29 air\nfill 16 51 25 17 51 29 air\nfill -6 38 25 -5 52 29 rubble\nfill 1 38 25 3 53 29 rubble\nfill 9 38 25 10 52 29 rubble\nfill -4 51 25 -4 51 29 ashlar\nfill 0 52 25 0 52 29 ashlar\nfill 4 52 25 4 52 29 ashlar\nfill 8 51 25 8 51 29 ashlar\nfill -9 53 25 -7 53 25 ashlar\nfill -9 53 29 -7 53 29 ashlar\nfill -6 54 25 -4 54 25 ashlar\nfill -6 54 29 -4 54 29 ashlar\nfill -3 55 25 7 55 25 ashlar\nfill -3 55 29 7 55 29 ashlar\nfill 8 54 25 10 54 25 ashlar\nfill 8 54 29 10 54 29 ashlar\nfill 11 53 25 13 53 25 ashlar\nfill 11 53 29 13 53 29 ashlar\nfill -9 52 26 -7 52 28 path\nfill -6 53 26 -4 53 28 path\nfill -3 54 26 7 54 28 path\nfill 8 53 26 10 53 28 path\nfill 11 52 26 13 52 28 path\nplace timber -9 54 25\nplace lamp -9 55 25\nplace timber -9 54 29\nplace lamp -9 55 29\nplace timber 2 56 25\nplace lamp 2 57 25\nplace timber 2 56 29\nplace lamp 2 57 29\nplace timber 13 54 25\nplace lamp 13 55 25\nplace timber 13 54 29\nplace lamp 13 55 29\nfill 3 48 36 7 48 38 dark_planks\nfill 2 49 36 8 49 38 dark_planks\nfill 3 49 37 7 49 37 air\nfill 5 49 37 5 55 37 trunk\nfill 5 52 38 5 54 39 cloth_white"
}
```

Result:

```
ok   fill -11 44 25 -10 51 29 ashlar: filled 80 cells with ashlar from (-11,44,25) to (-10,51,29)
ok   fill -11 52 25 -10 60 29 air: filled 0 cells with air from (-11,52,25) to (-10,60,29)
ok   fill -9 51 25 -7 52 29 ashlar: filled 30 cells with ashlar from (-9,51,25) to (-7,52,29)
ok   fill -6 52 25 -4 53 29 ashlar: filled 30 cells with ashlar from (-6,52,25) to (-4,53,29)
ok   fill -3 53 25 7 54 29 ashlar: filled 110 cells with ashlar from (-3,53,25) to (7,54,29)
ok   fill 8 52 25 10 53 29 ashlar: filled 30 cells with ashlar from (8,52,25) to (10,53,29)
ok   fill 11 51 25 13 52 29 ashlar: filled 30 cells with ashlar from (11,51,25) to (13,52,29)
ok   fill 14 42 25 15 51 29 ashlar: filled 100 cells with ashlar from (14,42,25) to (15,51,29)
ok   fill 16 42 25 17 50 29 path: filled 90 cells with path from (16,42,25) to (17,50,29)
ok   fill 14 52 25 17 60 29 air: filled 0 cells with air from (14,52,25) to (17,60,29)
ok   fill 16 51 25 17 51 29 air: filled 0 cells with air from (16,51,25) to (17,51,29)
ok   fill -6 38 25 -5 52 29 rubble: filled 150 cells with rubble from (-6,38,25) to (-5,52,29)
ok   fill 1 38 25 3 53 29 rubble: filled 240 cells with rubble from (1,38,25) to (3,53,29)
ok   fill 9 38 25 10 52 29 rubble: filled 150 cells with rubble from (9,38,25) to (10,52,29)
ok   fill -4 51 25 -4 51 29 ashlar: filled 5 cells with ashlar from (-4,51,25) to (-4,51,29)
ok   fill 0 52 25 0 52 29 ashlar: filled 5 cells with ashlar from (0,52,25) to (0,52,29)
ok   fill 4 52 25 4 52 29 ashlar: filled 5 cells with ashlar from (4,52,25) to (4,52,29)
ok   fill 8 51 25 8 51 29 ashlar: filled 5 cells with ashlar from (8,51,25) to (8,51,29)
ok   fill -9 53 25 -7 53 25 ashlar: filled 3 cells with ashlar from (-9,53,25) to (-7,53,25)
ok   fill -9 53 29 -7 53 29 ashlar: filled 3 cells with ashlar from (-9,53,29) to (-7,53,29)
ok   fill -6 54 25 -4 54 25 ashlar: filled 3 cells with ashlar from (-6,54,25) to (-4,54,25)
ok   fill -6 54 29 -4 54 29 ashlar: filled 3 cells with ashlar from (-6,54,29) to (-4,54,29)
ok   fill -3 55 25 7 55 25 ashlar: filled 11 cells with ashlar from (-3,55,25) to (7,55,25)
ok   fill -3 55 29 7 55 29 ashlar: filled 11 cells with ashlar from (-3,55,29) to (7,55,29)
ok   fill 8 54 25 10 54 25 ashlar: filled 3 cells with ashlar from (8,54,25) to (10,54,25)
ok   fill 8 54 29 10 54 29 ashlar: filled 3 cells with ashlar from (8,54,29) to (10,54,29)
ok   fill 11 53 25 13 53 25 ashlar: filled 3 cells with ashlar from (11,53,25) to (13,53,25)
ok   fill 11 53… [1657 more characters]
```

### 15. `build`

```json
{
 "blueprint": {
  "name": "crenels",
  "palette": {},
  "layers": [
   [
    "A.A.A.A.A.A.A.A",
    " . . . . . . . ",
    "A             A",
    " . . . . . . . ",
    "A             A",
    " . . . . . . . ",
    "A             A",
    " . . . . . . . ",
    "A             A",
    " . . . . . . . ",
    "A             A",
    " . . . . . . . ",
    "A             A",
    " . . . . . . . ",
    "A.A.A.A.A.A.A.A"
   ]
  ]
 },
 "at": [
  -39,
  68,
  -3
 ]
}
```

Result:

```
built 'crenels' 15x1x15 at (-39,68,-3)-(-25,68,11): 29 blocks changed
```

### 16. `build`

```json
{
 "blueprint": {
  "name": "keepcrown",
  "palette": {},
  "layers": [
   [
    "A.A.A.A.A",
    "         ",
    "A       A",
    "         ",
    "A       A",
    "         ",
    "A       A",
    "         ",
    "A.A.A.A.A"
   ]
  ]
 },
 "at": [
  -38,
  79,
  -3
 ]
}
```

Result:

```
built 'keepcrown' 9x1x9 at (-38,79,-3)-(-30,79,5): 16 blocks changed
```

### 17. `act`

```json
{
 "actions": "fill -42 73 -5 -36 73 -1 cloth_blue\nfill -41 73 -6 -37 73 0 cloth_blue\nfill -41 74 -4 -37 75 -2 cloth_blue\nfill -40 74 -5 -38 75 -1 cloth_blue\nfill -40 76 -4 -38 77 -2 cloth_blue\nfill -39 78 -3 -39 79 -3 cloth_blue\nfill -39 80 -3 -39 82 -3 timber\nfill -38 82 -3 -37 82 -3 cloth_red\nfill -42 73 9 -36 73 13 cloth_blue\nfill -41 73 8 -37 73 14 cloth_blue\nfill -41 74 10 -37 75 12 cloth_blue\nfill -40 74 9 -38 75 13 cloth_blue\nfill -40 76 10 -38 77 12 cloth_blue\nfill -39 78 11 -39 79 11 cloth_blue\nfill -39 80 11 -39 82 11 timber\nfill -38 82 11 -37 82 11 cloth_red\nfill -28 73 -5 -22 73 -1 cloth_blue\nfill -27 73 -6 -23 73 0 cloth_blue\nfill -27 74 -4 -23 75 -2 cloth_blue\nfill -26 74 -5 -24 75 -1 cloth_blue\nfill -26 76 -4 -24 77 -2 cloth_blue\nfill -25 78 -3 -25 79 -3 cloth_blue\nfill -25 80 -3 -25 82 -3 timber\nfill -24 82 -3 -23 82 -3 cloth_red\nfill -28 73 9 -22 73 13 cloth_blue\nfill -27 73 8 -23 73 14 cloth_blue\nfill -27 74 10 -23 75 12 cloth_blue\nfill -26 74 9 -24 75 13 cloth_blue\nfill -26 76 10 -24 77 12 cloth_blue\nfill -25 78 11 -25 79 11 cloth_blue\nfill -25 80 11 -25 82 11 timber\nfill -24 82 11 -23 82 11 cloth_red\nplace glass -23 69 -3\nplace glass -23 69 11\nplace glass -23 65 11\nplace glass -25 69 13\nplace glass -25 65 13\nplace glass -39 69 13\nplace glass -39 65 13\nfill -26 72 1 -24 72 1 ashlar\nfill -26 72 7 -24 72 7 ashlar\nplace air -25 72 1\nplace air -25 72 7\nplace ashlar -26 72 2\nplace ashlar -24 72 2\nplace ashlar -26 72 6\nplace ashlar -24 72 6\nplace ashlar -24 70 3\nplace ashlar -24 70 5"
}
```

Result (error):

```
ok   fill -42 73 -5 -36 73 -1 cloth_blue: filled 35 cells with cloth_blue from (-42,73,-5) to (-36,73,-1)
ok   fill -41 73 -6 -37 73 0 cloth_blue: filled 10 cells with cloth_blue from (-41,73,-6) to (-37,73,0)
ok   fill -41 74 -4 -37 75 -2 cloth_blue: filled 30 cells with cloth_blue from (-41,74,-4) to (-37,75,-2)
ok   fill -40 74 -5 -38 75 -1 cloth_blue: filled 12 cells with cloth_blue from (-40,74,-5) to (-38,75,-1)
ok   fill -40 76 -4 -38 77 -2 cloth_blue: filled 18 cells with cloth_blue from (-40,76,-4) to (-38,77,-2)
ok   fill -39 78 -3 -39 79 -3 cloth_blue: filled 2 cells with cloth_blue from (-39,78,-3) to (-39,79,-3)
ok   fill -39 80 -3 -39 82 -3 timber: filled 3 cells with timber from (-39,80,-3) to (-39,82,-3)
ok   fill -38 82 -3 -37 82 -3 cloth_red: filled 2 cells with cloth_red from (-38,82,-3) to (-37,82,-3)
ok   fill -42 73 9 -36 73 13 cloth_blue: filled 35 cells with cloth_blue from (-42,73,9) to (-36,73,13)
ok   fill -41 73 8 -37 73 14 cloth_blue: filled 10 cells with cloth_blue from (-41,73,8) to (-37,73,14)
ok   fill -41 74 10 -37 75 12 cloth_blue: filled 30 cells with cloth_blue from (-41,74,10) to (-37,75,12)
ok   fill -40 74 9 -38 75 13 cloth_blue: filled 12 cells with cloth_blue from (-40,74,9) to (-38,75,13)
ok   fill -40 76 10 -38 77 12 cloth_blue: filled 18 cells with cloth_blue from (-40,76,10) to (-38,77,12)
ok   fill -39 78 11 -39 79 11 cloth_blue: filled 2 cells with cloth_blue from (-39,78,11) to (-39,79,11)
ok   fill -39 80 11 -39 82 11 timber: filled 3 cells with timber from (-39,80,11) to (-39,82,11)
ok   fill -38 82 11 -37 82 11 cloth_red: filled 2 cells with cloth_red from (-38,82,11) to (-37,82,11)
ok   fill -28 73 -5 -22 73 -1 cloth_blue: filled 35 cells with cloth_blue from (-28,73,-5) to (-22,73,-1)
ok   fill -27 73 -6 -23 73 0 cloth_blue: filled 10 cells with cloth_blue from (-27,73,-6) to (-23,73,0)
ok   fill -27 74 -4 -23 75 -2 cloth_blue: filled 30 cells with cloth_blue from (-27,74,-4) to (-23,75,-2)
ok   fill -26 74 -5 -24 75 -1 cloth_blue: filled 12 cells with cloth_blue from (-26,74,-5) to (-24,75,-1)
ok   fill -26 76 -4 -24 77 -2 cloth_blue: filled 18 cells with cloth_blue from (-26,76,-4) to (-24,77,-2)
ok   fill -25 78 -3 -25 79 -3 cloth_blue: filled 2 cells with cloth_blue from (-25,78,-3) to (-25,79,-3)
ok   fill -25 80 -3 -25 82 -3 timber: filled 3 cells with timber from (-25,80,-3) to (-25,82,-3)
ok   fill -24 82 -3 -23 82 -3 cloth_red: filled 2 cells with cloth_red from (-24,82,-3) to (-23,82,-3)
ok   … [1640 more characters]
```

### 18. `build`

```json
{
 "blueprint": {
  "name": "tall",
  "palette": {
   "R": "cloth_blue"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " ccccccc ",
    " cH...xc ",
    " c.....c ",
    " c....lc ",
    " cccDccc ",
    "         "
   ],
   [
    "         ",
    " cGcccGc ",
    " cH....c ",
    " G.....G ",
    " c.....c ",
    " cGcDcGc ",
    "         "
   ],
   [
    "         ",
    " LLLLLLL ",
    " LHppppL ",
    " LpppppL ",
    " LpppppL ",
    " LLLLLLL ",
    "         "
   ],
   [
    "         ",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F....lF ",
    " LFFFFFL ",
    "         "
   ],
   [
    "         ",
    " LGFGFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFGFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -21,
  55,
  -17
 ],
 "rotate": 270
}
```

Result:

```
built 'tall' 7x11x9 at (-21,55,-17)-(-15,65,-9): 228 blocks changed
```

### 19. `build`

```json
{
 "blueprint": {
  "name": "tall",
  "palette": {
   "R": "hay"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " ccccccc ",
    " cH...xc ",
    " c.....c ",
    " c....lc ",
    " cccDccc ",
    "         "
   ],
   [
    "         ",
    " cGcccGc ",
    " cH....c ",
    " G.....G ",
    " c.....c ",
    " cGcDcGc ",
    "         "
   ],
   [
    "         ",
    " LLLLLLL ",
    " LHppppL ",
    " LpppppL ",
    " LpppppL ",
    " LLLLLLL ",
    "         "
   ],
   [
    "         ",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F....lF ",
    " LFFFFFL ",
    "         "
   ],
   [
    "         ",
    " LGFGFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFGFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -21,
  56,
  14
 ],
 "rotate": 270
}
```

Result:

```
built 'tall' 7x11x9 at (-21,56,14)-(-15,66,22): 228 blocks changed
```

### 20. `build`

```json
{
 "blueprint": {
  "name": "tall",
  "palette": {
   "R": "cloth_blue"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " ccccccc ",
    " cH...xc ",
    " c.....c ",
    " c....lc ",
    " cccDccc ",
    "         "
   ],
   [
    "         ",
    " cGcccGc ",
    " cH....c ",
    " G.....G ",
    " c.....c ",
    " cGcDcGc ",
    "         "
   ],
   [
    "         ",
    " LLLLLLL ",
    " LHppppL ",
    " LpppppL ",
    " LpppppL ",
    " LLLLLLL ",
    "         "
   ],
   [
    "         ",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F....lF ",
    " LFFFFFL ",
    "         "
   ],
   [
    "         ",
    " LGFGFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFGFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  7,
  57,
  4
 ],
 "rotate": 90
}
```

Result:

```
built 'tall' 7x11x9 at (7,57,4)-(13,67,12): 228 blocks changed
```

### 21. `build`

```json
{
 "blueprint": {
  "name": "cottage",
  "palette": {
   "R": "cloth_blue"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " LcccccL ",
    " c....xc ",
    " c.....c ",
    " cl....c ",
    " LccDccL ",
    "         "
   ],
   [
    "         ",
    " LGFFFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFDFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -10,
  53,
  15
 ],
 "rotate": 90
}
```

Result:

```
built 'cottage' 7x8x9 at (-10,53,15)-(-4,60,23): 150 blocks changed
```

### 22. `build`

```json
{
 "blueprint": {
  "name": "cottage",
  "palette": {
   "R": "tiles"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " LcccccL ",
    " c....xc ",
    " c.....c ",
    " cl....c ",
    " LccDccL ",
    "         "
   ],
   [
    "         ",
    " LGFFFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFDFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -10,
  55,
  -7
 ],
 "rotate": 90
}
```

Result:

```
built 'cottage' 7x8x9 at (-10,55,-7)-(-4,62,1): 150 blocks changed
```

### 23. `build`

```json
{
 "blueprint": {
  "name": "cottage",
  "palette": {
   "R": "cloth_red"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " LcccccL ",
    " c....xc ",
    " c.....c ",
    " cl....c ",
    " LccDccL ",
    "         "
   ],
   [
    "         ",
    " LGFFFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFDFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -21,
  54,
  24
 ],
 "rotate": 270
}
```

Result:

```
built 'cottage' 7x8x9 at (-21,54,24)-(-15,61,32): 150 blocks changed
```

### 24. `build`

```json
{
 "blueprint": {
  "name": "cottage",
  "palette": {
   "R": "thatch"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " LcccccL ",
    " c....xc ",
    " c.....c ",
    " cl....c ",
    " LccDccL ",
    "         "
   ],
   [
    "         ",
    " LGFFFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFDFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -10,
  55,
  -17
 ],
 "rotate": 90
}
```

Result:

```
built 'cottage' 7x8x9 at (-10,55,-17)-(-4,62,-9): 150 blocks changed
```

### 25. `build`

```json
{
 "blueprint": {
  "name": "cottage",
  "palette": {
   "R": "tiles"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " LcccccL ",
    " c....xc ",
    " c.....c ",
    " cl....c ",
    " LccDccL ",
    "         "
   ],
   [
    "         ",
    " LGFFFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFDFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -33,
  60,
  15
 ]
}
```

Result:

```
built 'cottage' 9x8x7 at (-33,60,15)-(-25,67,21): 150 blocks changed
```

### 26. `build`

```json
{
 "blueprint": {
  "name": "cottage",
  "palette": {
   "R": "cloth_blue"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " LcccccL ",
    " c....xc ",
    " c.....c ",
    " cl....c ",
    " LccDccL ",
    "         "
   ],
   [
    "         ",
    " LGFFFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFDFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  -30,
  59,
  25
 ]
}
```

Result:

```
built 'cottage' 9x8x7 at (-30,59,25)-(-22,66,31): 150 blocks changed
```

### 27. `build`

```json
{
 "blueprint": {
  "name": "cottage",
  "palette": {
   "R": "cloth_red"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " LcccccL ",
    " c....xc ",
    " c.....c ",
    " cl....c ",
    " LccDccL ",
    "         "
   ],
   [
    "         ",
    " LGFFFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFDFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  9,
  61,
  -12
 ]
}
```

Result:

```
built 'cottage' 9x8x7 at (9,61,-12)-(17,68,-6): 150 blocks changed
```

### 28. `build`

```json
{
 "blueprint": {
  "name": "cottage",
  "palette": {
   "R": "hay"
  },
  "layers": [
   [
    "         ",
    " ccccccc ",
    " cpppppc ",
    " cpppppc ",
    " cpppppc ",
    " ccccccc ",
    "         "
   ],
   [
    "         ",
    " LcccccL ",
    " c....xc ",
    " c.....c ",
    " cl....c ",
    " LccDccL ",
    "         "
   ],
   [
    "         ",
    " LGFFFGL ",
    " F.....F ",
    " G.....G ",
    " F.....F ",
    " LGFDFGL ",
    "         "
   ],
   [
    "RRRRRRRRR",
    " LFFFFFL ",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    " LFFFFFL ",
    "RRRRRRRRR"
   ],
   [
    "         ",
    "RRRRRRRRR",
    " F.....F ",
    " F.....F ",
    " F.....F ",
    "RRRRRRRRR",
    "         "
   ],
   [
    "         ",
    "         ",
    "RRRRRRbRR",
    " F.....F ",
    "RRRRRRRRR",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "RRRRRRRRR",
    "         ",
    "         ",
    "         "
   ],
   [
    "         ",
    "         ",
    "      b  ",
    "         ",
    "         ",
    "         ",
    "         "
   ]
  ]
 },
 "at": [
  18,
  50,
  24
 ],
 "rotate": 90
}
```

Result:

```
built 'cottage' 7x8x9 at (18,50,24)-(24,57,32): 150 blocks changed
```

### 29. `check`

```json
{}
```

### 30. `render`

```json
{
 "from": [
  -46,
  42,
  -20
 ],
 "to": [
  28,
  94,
  44
 ],
 "width": 1600,
 "height": 1200
}
```

Result:

```
voxyard check: FAIL  1 error, 7 warnings  (12 structures, region (-43,37,-19)-(25,92,40))
#1 house  35x49x41  (-21,42,-16)-(13,90,24)  7426 blocks, 4 doors, 8 rooms
  warning overhang          overhang of 9 blocks sticks out unsupported from (-10,56,15) to (-10,56,23) (limit 4)
          fix: fill -10 54 23 -10 55 23 cloth_blue keep
  warning overhang          overhang of 9 blocks sticks out unsupported from (-4,56,15) to (-4,56,23) (limit 4)
          fix: fill -4 54 23 -4 55 23 cloth_blue keep
  warning overhang          overhang of 5 blocks sticks out unsupported from (-7,61,11) to (-3,61,11) (limit 4)
          fix: fill -3 58 11 -3 60 11 tiles keep
#2 tower  22x42x21  (-42,50,-6)-(-21,91,14)  6828 blocks, 1 door, 2 rooms, tower walls (-39,50,-3)-(-25,91,11)
  warning overhang          2 overhangs of up to 8 blocks stick out unsupported between (-38,78,-3) and (-30,78,5) (limit 4)
          fix: fill -30 68 -3 -30 77 -3 ashlar keep; fill -38 62 5 -38 77 5 ashlar keep
  warning room_dim          room is dim: 1 of 25 floor cells are below light 7; darkest (-32,63,-1) has light 6
          fix: place torch -32 63 -1
#3 house  37x20x9  (-12,38,24)-(24,57,32)  1789 blocks, 1 door, 1 room
#4 house  18x21x9  (-30,46,24)-(-13,66,32)  1484 blocks, 2 doors, 2 rooms
  error   span_unsupported  bridge span unsupported over 9 blocks from (-21,57,24) to (-21,57,32) (limit 8); add a pillar under (-21,57,28)
          fix: fill -21 55 28 -21 56 28 cloth_red keep
#5 tower  7x21x9  (-21,46,-7)-(-15,66,1)  906 blocks, 1 door, 1 room, tower walls (-20,46,-6)-(-16,66,0)
#6 tower  7x20x9  (-21,46,-17)-(-15,65,-9)  843 blocks, 1 door, 1 room, tower walls (-20,46,-16)-(-16,65,-10)
#7 tower  7x17x9  (-10,46,-17)-(-4,62,-9)  765 blocks, 1 door, 1 room, tower walls (-9,46,-16)-(-5,62,-10)
  warning overhang          overhang of 9 blocks sticks out unsupported from (-4,58,-17) to (-4,58,-9) (limit 4)
          fix: fill -4 56 -9 -4 57 -9 thatch keep
#8 tower  7x17x9  (-10,46,-7)-(-4,62,1)  765 blocks, 1 door, 1 room, tower walls (-9,46,-6)-(-5,62,0)
#9 house  9x15x7  (9,54,-12)-(17,68,-6)  639 blocks, 1 door, 1 room
  warning overhang          overhang of 5 blocks sticks out unsupported from (13,54,-12) to (17,54,-12) (limit 4)
          fix: fill 17 43 -12 17 53 -11 rubble keep
#10 house  9x14x7  (-33,54,15)-(-25,67,21)  576 blocks, 1 door, 1 room
#11 structure  7x8x4  (2,48,36)-(8,55,39)  44 blocks
#12 path  2x2x2  (-13,52,-18)-(-12,53,-17)  4 blocks

```

Result: 1 image(s)

```
region (-46,42,-20)-(28,94,44); checks: 1 errors, 7 warnings
```

### 31. `act`

```json
{
 "actions": "fill -25 72 1 -25 72 1 air\nfill -25 72 7 -25 72 7 air\nfill -26 72 2 -26 72 2 ashlar\nfill -24 72 2 -24 72 2 ashlar\nfill -26 72 6 -26 72 6 ashlar\nfill -24 72 6 -24 72 6 ashlar\nfill -24 70 3 -24 70 3 ashlar\nfill -24 70 5 -24 70 5 ashlar\nfill -21 55 28 -21 56 28 timber\nfill -10 54 23 -10 55 23 timber\nfill -10 54 15 -10 55 15 timber\nfill -4 54 23 -4 55 23 timber\nfill -4 54 15 -4 55 15 timber\nfill -4 54 19 -4 55 19 timber\nfill -4 56 -13 -4 57 -13 timber\nfill -36 62 -1 -36 72 -1 ladder\nplace torch -32 63 -1\nfill -30 59 25 -22 66 31 thatch replace cloth_blue\nfill 7 57 4 13 67 12 cloth_red replace cloth_blue"
}
```

Result:

```
ok   fill -25 72 1 -25 72 1 air: filled 1 cells with air from (-25,72,1) to (-25,72,1)
ok   fill -25 72 7 -25 72 7 air: filled 1 cells with air from (-25,72,7) to (-25,72,7)
ok   fill -26 72 2 -26 72 2 ashlar: filled 1 cells with ashlar from (-26,72,2) to (-26,72,2)
ok   fill -24 72 2 -24 72 2 ashlar: filled 1 cells with ashlar from (-24,72,2) to (-24,72,2)
ok   fill -26 72 6 -26 72 6 ashlar: filled 1 cells with ashlar from (-26,72,6) to (-26,72,6)
ok   fill -24 72 6 -24 72 6 ashlar: filled 1 cells with ashlar from (-24,72,6) to (-24,72,6)
ok   fill -24 70 3 -24 70 3 ashlar: filled 1 cells with ashlar from (-24,70,3) to (-24,70,3)
ok   fill -24 70 5 -24 70 5 ashlar: filled 1 cells with ashlar from (-24,70,5) to (-24,70,5)
ok   fill -21 55 28 -21 56 28 timber: filled 2 cells with timber from (-21,55,28) to (-21,56,28)
ok   fill -10 54 23 -10 55 23 timber: filled 2 cells with timber from (-10,54,23) to (-10,55,23)
ok   fill -10 54 15 -10 55 15 timber: filled 2 cells with timber from (-10,54,15) to (-10,55,15)
ok   fill -4 54 23 -4 55 23 timber: filled 2 cells with timber from (-4,54,23) to (-4,55,23)
ok   fill -4 54 15 -4 55 15 timber: filled 2 cells with timber from (-4,54,15) to (-4,55,15)
ok   fill -4 54 19 -4 55 19 timber: filled 2 cells with timber from (-4,54,19) to (-4,55,19)
ok   fill -4 56 -13 -4 57 -13 timber: filled 2 cells with timber from (-4,56,-13) to (-4,57,-13)
ok   fill -36 62 -1 -36 72 -1 ladder: filled 11 cells with ladder from (-36,62,-1) to (-36,72,-1)
ok   place torch -32 63 -1: placed torch at (-32,63,-1)
ok   fill -30 59 25 -22 66 31 thatch replace cloth_blue: filled 62 cells with thatch from (-30,59,25) to (-22,66,31)
ok   fill 7 57 4 13 67 12 cloth_red replace cloth_blue: filled 62 cells with cloth_red from (7,57,4) to (13,67,12)
agent a at (8,62,-3), tick 0
```

### 32. `act`

```json
{
 "actions": "tp 21 50 21\ngoto 16 51 27\ngoto 2 55 27\ngoto -12 27\ngoto -12 58 10\ngoto 2 60 4\ngoto 2 60 1\ngoto 2 60 -5\ngoto 2 60 4\ngoto -12 58 5\ngoto -28 62 4\ngoto -34 62 1\ngoto -28 62 4\ngoto -8 58 5"
}
```

### 33. `check`

```json
{}
```

### 34. `render`

```json
{
 "from": [
  -46,
  42,
  -20
 ],
 "to": [
  28,
  94,
  44
 ],
 "width": 1600,
 "height": 1200,
 "show_issues": false,
 "path": "./town.png"
}
```

Result (error):

```
ok   tp 21 50 21: teleported to (21,50,21)
ok   goto 16 51 27: walked 11 steps to (16.6, 51.0, 27.5) [54t]
ok   goto 2 55 27: walked 14 steps to (2.5, 55.0, 27.5) [91t]
ok   goto -12 27: walked 14 steps to (-11.6, 53.0, 27.5) [71t]
ok   goto -12 58 10: walked 17 steps to (-11.5, 58.0, 10.6) [111t]
ok   goto 2 60 4: walked 20 steps to (2.5, 60.0, 4.4) [111t]
ok   goto 2 60 1: walked 3 steps to (2.5, 60.0, 1.6) [13t]
ok   goto 2 60 -5: walked 6 steps to (2.5, 60.0, -4.4) [28t]
ok   goto 2 60 4: walked 9 steps to (2.5, 60.0, 4.4) [41t]
ok   goto -12 58 5: walked 15 steps to (-11.4, 58.0, 5.5) [71t]
ok   goto -28 62 4: walked 17 steps to (-27.4, 62.0, 4.5) [111t]
FAIL goto -34 62 1: no walkable path from (-28,62,4) to (-34,63,1): blocked, too high to climb, or more than 3 blocks to drop
stopped: 2 remaining action(s) not run
agent a at (-28,62,4), tick 702
```

Result:

```
voxyard check: PASS  0 errors, 3 warnings  (12 structures, region (-43,37,-19)-(25,92,40))
#1 house  35x49x41  (-21,42,-16)-(13,90,24)  7436 blocks, 4 doors, 9 rooms
  warning overhang          overhang of 5 blocks sticks out unsupported from (-7,61,11) to (-3,61,11) (limit 4)
          fix: fill -3 58 11 -3 60 11 tiles keep
#2 tower  22x42x21  (-42,50,-6)-(-21,91,14)  6841 blocks, 1 door, 1 room, tower walls (-39,50,-3)-(-25,91,11)
  warning overhang          2 overhangs of up to 8 blocks stick out unsupported between (-38,78,-3) and (-30,78,5) (limit 4)
          fix: fill -30 68 -3 -30 77 -3 ashlar keep; fill -38 62 5 -38 77 5 ashlar keep
#3 house  37x20x9  (-12,38,24)-(24,57,32)  1789 blocks, 1 door, 1 room
#4 house  18x21x9  (-30,46,24)-(-13,66,32)  1486 blocks, 2 doors, 2 rooms
#5 tower  7x21x9  (-21,46,-7)-(-15,66,1)  906 blocks, 1 door, 1 room, tower walls (-20,46,-6)-(-16,66,0)
#6 tower  7x20x9  (-21,46,-17)-(-15,65,-9)  843 blocks, 1 door, 1 room, tower walls (-20,46,-16)-(-16,65,-10)
#7 tower  7x17x9  (-10,46,-17)-(-4,62,-9)  767 blocks, 1 door, 1 room, tower walls (-9,46,-16)-(-5,62,-10)
#8 tower  7x17x9  (-10,46,-7)-(-4,62,1)  765 blocks, 1 door, 1 room, tower walls (-9,46,-6)-(-5,62,0)
#9 house  9x15x7  (9,54,-12)-(17,68,-6)  639 blocks, 1 door, 1 room
  warning overhang          overhang of 5 blocks sticks out unsupported from (13,54,-12) to (17,54,-12) (limit 4)
          fix: fill 17 43 -12 17 53 -11 rubble keep
#10 house  9x14x7  (-33,54,15)-(-25,67,21)  576 blocks, 1 door, 1 room
#11 structure  7x8x4  (2,48,36)-(8,55,39)  44 blocks
#12 path  2x2x2  (-13,52,-18)-(-12,53,-17)  4 blocks

```

Result: 1 image(s)

```
wrote ./town.png; region (-46,42,-20)-(28,94,44)
```

The walk turned up a real fault: the floor just inside the keep's door is one block too high, so you can't get in. I'll fix that and walk it again.

### 35. `act`

```json
{
 "actions": "fill -32 63 -1 -32 63 -1 air\nfill -36 62 -1 -32 62 3 air replace ashlar\nplace torch -32 62 -1\ngoto -34 62 1\ngoto -36 62 0\ngoto -36 68 0\ngoto -34 62 1\ngoto -28 62 4\ngoto -8 58 5\ngoto 6 58 8\ngoto 9 58 8\ngoto 6 58 8\ngoto -14 57 -3\ngoto -18 57 -3"
}
```

### 36. `check`

```json
{}
```

Result (error):

```
ok   fill -32 63 -1 -32 63 -1 air: filled 1 cells with air from (-32,63,-1) to (-32,63,-1)
ok   fill -36 62 -1 -32 62 3 air replace ashlar: filled 23 cells with air from (-36,62,-1) to (-32,62,3)
ok   place torch -32 62 -1: placed torch at (-32,62,-1)
ok   goto -34 62 1: walked 9 steps to (-33.5, 62.0, 1.5) [41t]
ok   goto -36 62 0: walked 3 steps to (-35.4, 62.0, 0.5) [13t]
ok   goto -36 68 0: walked 7 steps to (-35.5, 68.0, 0.6) [60t]
ok   goto -34 62 1: walked 8 steps to (-33.5, 68.0, 1.4); ended at (-34,68,1), not at (-34,62,1) [60t]
FAIL goto -28 62 4: got stuck at (-31.3, 68.0, 1.5) on the way to (-28,62,4) (step 14 of 20) [119t]
stopped: 6 remaining action(s) not run
agent a at (-32,68,1), tick 995
```

Result:

```
voxyard check: PASS  0 errors, 3 warnings  (12 structures, region (-43,37,-19)-(25,92,40))
#1 house  35x49x41  (-21,42,-16)-(13,90,24)  7436 blocks, 4 doors, 9 rooms
  warning overhang          overhang of 5 blocks sticks out unsupported from (-7,61,11) to (-3,61,11) (limit 4)
          fix: fill -3 58 11 -3 60 11 tiles keep
#2 tower  22x42x21  (-42,50,-6)-(-21,91,14)  6818 blocks, 1 door, 1 room, tower walls (-39,50,-3)-(-25,91,11)
  warning overhang          2 overhangs of up to 8 blocks stick out unsupported between (-38,78,-3) and (-30,78,5) (limit 4)
          fix: fill -30 68 -3 -30 77 -3 ashlar keep; fill -38 62 5 -38 77 5 ashlar keep
#3 house  37x20x9  (-12,38,24)-(24,57,32)  1789 blocks, 1 door, 1 room
#4 house  18x21x9  (-30,46,24)-(-13,66,32)  1486 blocks, 2 doors, 2 rooms
#5 tower  7x21x9  (-21,46,-7)-(-15,66,1)  906 blocks, 1 door, 1 room, tower walls (-20,46,-6)-(-16,66,0)
#6 tower  7x20x9  (-21,46,-17)-(-15,65,-9)  843 blocks, 1 door, 1 room, tower walls (-20,46,-16)-(-16,65,-10)
#7 tower  7x17x9  (-10,46,-17)-(-4,62,-9)  767 blocks, 1 door, 1 room, tower walls (-9,46,-16)-(-5,62,-10)
#8 tower  7x17x9  (-10,46,-7)-(-4,62,1)  765 blocks, 1 door, 1 room, tower walls (-9,46,-6)-(-5,62,0)
#9 house  9x15x7  (9,54,-12)-(17,68,-6)  639 blocks, 1 door, 1 room
  warning overhang          overhang of 5 blocks sticks out unsupported from (13,54,-12) to (17,54,-12) (limit 4)
          fix: fill 17 43 -12 17 53 -11 rubble keep
#10 house  9x14x7  (-33,54,15)-(-25,67,21)  576 blocks, 1 door, 1 room
#11 structure  7x8x4  (2,48,36)-(8,55,39)  44 blocks
#12 path  2x2x2  (-13,52,-18)-(-12,53,-17)  4 blocks

```

### 37. `act`

```json
{
 "actions": "goto -36 68 0\nmove north 1\nmove down 6\ngoto -28 62 4\ngoto -8 58 5\ngoto 6 58 8\ngoto 9 58 8\ngoto 6 58 8\ngoto -14 57 -3\ngoto -18 57 -3\ngoto -14 57 -3\ngoto -8 56 -3\ngoto -14 57 -3\ngoto -18 56 -13\ngoto -8 56 -13\ngoto -12 54 18\ngoto -18 57 18\ngoto -8 54 19\ngoto -18 55 28\ngoto 21 51 28"
}
```

Result (error):

```
ok   goto -36 68 0: walked 5 steps to (-35.5, 68.0, 0.5) [23t]
ok   move north 1: moved 1 north to (-35.5, 67.9, -0.6) [5t]
FAIL move down 6: stopped after 5 of 6 blocks down at (-35.5, 62.0, -0.6) [76t]
stopped: 17 remaining action(s) not run
agent a at (-36,62,-1), tick 1099
```

### 38. `act`

```json
{
 "agent": "b",
 "actions": "tp -28 62 4\ngoto -29 61 18\ngoto -26 60 28\ngoto 13 62 -9\ngoto -5 58 6"
}
```

Result:

```
new agent b joined at (-1,60,0) next to the spawn point; agents: a, b
ok   tp -28 62 4: teleported to (-28,62,4)
ok   goto -29 61 18: walked 33 steps to (-28.5, 61.0, 18.5) [168t]
ok   goto -26 60 28: walked 27 steps to (-25.5, 60.0, 28.5) [123t]
ok   goto 13 62 -9: walked 82 steps to (13.5, 62.0, -8.4) [404t]
ok   goto -5 58 6: walked 33 steps to (-4.4, 58.0, 6.5) [153t]
agent b at (-5,58,6), tick 1947
```

### 39. `act`

```json
{
 "actions": "goto -28 62 4\ngoto 9 58 8\ngoto -18 57 -3\ngoto -8 56 -3\ngoto -18 56 -13\ngoto -8 56 -13\ngoto -18 57 18\ngoto -8 54 19\ngoto -18 55 28\ngoto 21 51 28\ngoto 2 55 27"
}
```

Result:

```
ok   goto -28 62 4: walked 13 steps to (-27.5, 62.0, 4.5) [60t]
ok   goto 9 58 8: walked 41 steps to (9.4, 58.0, 8.5) [196t]
ok   goto -18 57 -3: walked 38 steps to (-17.5, 57.0, -2.5) [170t]
ok   goto -8 56 -3: walked 10 steps to (-7.5, 56.0, -2.5) [56t]
ok   goto -18 56 -13: walked 20 steps to (-17.5, 56.0, -12.5) [88t]
ok   goto -8 56 -13: walked 16 steps to (-7.6, 56.0, -12.5) [76t]
ok   goto -18 57 18: walked 41 steps to (-17.5, 57.0, 18.5) [199t]
ok   goto -8 54 19: walked 11 steps to (-7.6, 54.0, 19.5) [53t]
ok   goto -18 55 28: walked 19 steps to (-17.4, 55.0, 28.5) [90t]
ok   goto 21 51 28: walked 39 steps to (21.4, 51.0, 28.5) [203t]
ok   goto 2 55 27: walked 20 steps to (2.5, 55.0, 27.5) [117t]
agent a at (2,55,27), tick 3255
```

### 40. `render`

```json
{
 "from": [
  -46,
  42,
  -20
 ],
 "to": [
  28,
  94,
  44
 ],
 "width": 1600,
 "height": 1200,
 "show_issues": false,
 "path": "./town.png"
}
```

Result: 1 image(s)

```
wrote ./town.png; region (-46,42,-20)-(28,94,44)
```

The town is built on the hill by the lake, and the picture is above. It's also saved at `./town.png`.

- **Castle:** it sits on the hilltop with four blue-roofed corner towers, battlements and a gate hung with red banners. Inside the walls is a taller keep, with ladders up to its upper floors.
- **Houses:** there are eleven timber-framed houses with red, blue, orange and yellow roofs. Most are on the slope and around the square, one is up on the east side, and one is across the water. Each has a door, windows, a light and a chimney.
- **Market square:** this is a paved terrace with a roofed well in the middle, three striped stalls and lampposts.
- **Church:** the walls are white marble with a slate roof, and there are pews and an altar inside. The open bell tower has a golden bell and a cross on top.
- **Bridge:** a stone bridge on three piers, with lamps, crosses the lake to the far cottage. I also added a small sailboat beside it.

I walked a character through the town, and the castle gate, keep, church, bridge and every house can be reached on foot. That walk caught a floor blocking the keep's entrance, which I fixed.

The final build check passes with no errors. It still gives three overhang warnings: the well's roof, the ledge around the keep's battlements, and the foundation edge of the east-side house. The first two are deliberate, and I left the third because it doesn't affect the house.
