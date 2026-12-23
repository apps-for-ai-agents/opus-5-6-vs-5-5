# The home screen of a banking app: Opus 5.6

**Prompt:** Design the home screen of Kestrel, a premium banking app: balance, cards, quick actions, recent transactions. iPhone, dark.

Model `claude-opus-5-6`, Claude Code 2.1.357. Total 91.8 s, model time 87.2 s, cost $0.606, 13 tool calls, 9942 output tokens.

Tool calls: patch 4, guide 3, render 3, kit 1, write 1, canvas 1

### 1. `guide`

```json
{}
```

### 2. `guide`

```json
{
 "topic": "taste"
}
```

Result:

```
# underpaint screen format (for agents)

Write a screen as an indented `.up` file, then run `underpaint check file.up --json` (or the MCP `check` tool).
Fix every `error`, re-check, repeat. Each defect has a node `path`, a source `line`, a `rect`, a `message` and a `fix`.
Render it (`underpaint render file.up -o shot.png --scale 2`) and look at the picture before you call it done.

## File shape

'''
tokens                                  // optional: name value, used as $name
  bg #F7F7F8
  ink #0B0B0F
  muted #5D5D66
  accent #2457D6
  title 28/34/700                       // type style: size/line-height/weight
  body 16/24

component Row title="Title" detail="" icon="circle"   // params with defaults
  row root w=fill h=64 gap=12 align=center role=button
    row tile w=40 h=40 radius=12 fill=#EDEDF0 align=center justify=center
      icon glyph "{icon}" size=20 color=$ink
    col body grow=1 gap=2
      text name "{title}" style=$body weight=500 color=$ink
      text sub "{detail}" size=13 lh=18 color=$muted

screen Settings w=393 h=852 fill=$bg    // one file may hold several screens
  col page w=fill h=fill px=20 gap=8
    text heading "Settings" style=$title color=$ink
    Row "Notifications" detail="Push, email" icon="bell"     // one line per row
    Row "Privacy" detail="Face ID, passcode" icon="scan-face"
'''

A line is `kind [name] ["text"] key=value ...`. Children are indented two spaces under their parent.
Quote values with spaces: `alt="Team photo"`. Comments start with `//`. `use "design.up"` imports tokens and components.
Name the nodes you will want to find later (`text title ...`); paths in reports look like `Settings/page/title`.

## Node kinds

| kind | what it is |
|---|---|
| `screen` | the frame you are designing; needs `w` and `h` (`h=hug` for a scrolling page) |
| `row`, `col` | auto-layout frames (horizontal, vertical) |
| `stack` | children sit on top of each other (photo + caption, badge on avatar); `align` is vertical, `justify` horizontal |
| `frame` | like `col`; `dir=row` makes it a row |
| `rect` | a plain shape; `spacer` takes the free space |
| `divider` | a 1 px line: horizontal in a `col`, vertical in a `row` |
| `text "..."` | text; `\n` breaks a line |
| `image "..."` | a local PNG/JPEG, a library image `lib:name` or generated art `art:name/seed` (see Images); always give `alt` |
| `icon "name"` | 2,204 Lucide and 1,512 Phosphor icons (see Icons) |
| `Capitalized` | an instance of a `component` |

## Layout (a flexbox… [12168 more characters]
```

Result:

```
# Taste: the rules the showcase was judged by

A screen passes `check` when nothing overflows and every label can be read. That makes it correct, not good.
These rules are what separates the showcase screens (`kit/showcase/*.up`) from a bland first draft. Read them
before you write, and walk the checklist at the end before you call a screen done.

## Start from a reference, not from a blank file

Pick the product your screen should feel like and name it in your head: Revolut or Monzo for money, Apple Music
or Spotify for players, Airbnb for listings, Linear or Vercel for developer tools, Stripe for dashboards, Things
for to-do lists, Oura for health. Borrow its structure: what is biggest, where the actions sit, how dense the
lists are. Do not borrow its logo or name.

## Hierarchy: one big thing

- Every screen has exactly one element that is clearly the largest: a balance, a cover, a title, a hero photo.
  Make it big (40 to 72 px numbers, 33 to 57 px display titles) and give it room.
- Then two or three steps down: a headline (19 to 23 px), body (16 px), footnotes and captions (13 and 11 px).
  Steps are about 1.2x apart. Anything between steps reads as a mistake.
- Large text wants negative tracking: about -2 % of the size (48 px at `tracking=-1`, 72 px at `tracking=-2.4`).
  Small caps labels (`case=upper`, 11 to 12 px) want positive tracking around 0.6.
- Weight carries hierarchy as much as size: 600 for titles and values, 500 for row titles, 400 for body,
  never more than three weights on one screen.
- Numbers that line up (prices, times, table columns) are right-aligned in their column.

## Colour: neutral first, one accent

- Build the screen in neutrals (background, surface, ink, muted, subtle, line) and add one accent colour for the
  primary action and the active state. Two accents compete; three look like a toy.
- Text greys: ink for content, muted (#5D5D66 on light, #A1A1AB on dark) for secondary lines, subtle only for
  placeholders and disabled states. Check every grey for 4.5:1 on its real background.
- Status colours (success, warning, danger) appear only where they mean something: a delta, a badge, an error.
- Tints of the accent (8 to 12 % opacity) make soft badges and icon tiles; pure saturated fills are for one button.
- Dark screens are not inverted light screens: the background is near-black (#08080A to #0E0E12), surfaces step
  up by 4 to 6 % lightness, lines are white at 6 to 12 % opacity, and the accent is brighter than in light … [3462 more characters]
```

### 3. `guide`

```json
{
 "topic": "reference"
}
```

### 4. `kit`

```json
{}
```

Result:

```
# The `.up` format, version 2 (contract)

This is the reference every part of Underpaint builds against: the parser and printer, the editor, the
exporters, the checker, the built-in kit and the agent guide. It extends the version 1 format (the
`tests/corpus-*` screens must keep parsing and keep their meaning). The agent guide (`AGENTS.md`, printed by
`underpaint guide`) is a shorter teaching version of this file.

A document is a text file. Indentation is two spaces. `//` starts a comment. A line is

'''
kind [name] ["content"] key=value key="value with spaces" ...
'''

Values never contain spaces unless quoted (spaces inside `{...}` expressions are fine). Numbers are pixels; a
`px`, `pt`, `dp` or `sp` suffix is accepted and ignored. Lists inside a value use `,`; several paints or effects in one
value are separated by `;`.

## 1. Top-level blocks

'''
use "kit.up"                       // import tokens, styles and components (path relative to this file)
use "underpaint:kit"               // the built-in kit (section 9)

tokens modes=light,dark            // modes are optional; without them each token has one value
  bg        #FFFFFF  #0B0B0C       // one value per mode, in the order of modes=
  ink       #0B0B0C  #F4F4F5
  accent    #5B5BD6               // one value: same in every mode (derived per mode over a kit, see below)
  space.4   16                     // numbers
  radius.lg 16
  h1        32/40/700              // type shorthand size/line-height/weight (version 1)

styles                             // named prop bundles; applied with style=name or style=a,b
  title  font="Instrument Serif" size=40 lh=44 tracking=-0.8
  card   fill=$surface radius=20 pad=20 shadow=$shadow.2
  label  size=13 weight=500 color=$muted case=upper tracking=0.6

component Button label="Button" variant=primary|secondary|ghost size=md|sm|lg icon=none
  row root h=44 px=18 gap=8 radius=12 fill=$accent align=center justify=center role=button
    icon lead "{icon}" size=18 color=$onAccent visible={icon!=none}
    text label "{label}" size=15 weight=600 color=$onAccent
  when variant=secondary
    root.fill=$surface2 label.color=$ink lead.color=$ink
  when variant=ghost
    root.fill=transparent label.color=$accent
  when size=sm
    root.h=32 root.px=12 label.size=13

page "Mobile" bg=#E9E9EC
  screen Home w=393 h=852 x=0 y=0 fill=$bg
    ...
  screen Settings w=393 h=852 x=473 y=0
    ...
'''

- `screen` blocks written outside any `page` belong to a page named `Page 1` (ve… [18226 more characters]
```

Result:

```
use "underpaint:kit" (graphite) or use "underpaint:kit/THEME"; themes:
  graphite  neutral, precise, monochrome accent; Inter
  linen     warm editorial paper, terracotta accent; Instrument Serif titles, Inter text
  onyx      dark premium fintech, lime accent, pill controls; Geist
  pop       playful bright, ink outlines and hard shadows; Space Grotesk and Plus Jakarta Sans
  sage      calm green wellness, soft shadows, round corners; Fraunces and DM Sans
  coral     bright consumer and travel, coral accent; Manrope
Components (instance: Name "first text" key=value; variants after |, first is the default):
  StatusBar time="9:41" tone=auto|light|dark island=false|true
  HomeIndicator tone=auto|light|dark
  Button label="Continue" variant=primary|secondary|outline|ghost|danger size=md|sm|lg icon=none trail=none
  IconButton icon="plus" label="Add" variant=ghost|soft|outline|solid|glass|float size=md|sm|lg
  Input label="Email" text="name@example.com" icon=none hint=none state=empty|filled|focus|error|disabled
  Search text="Search" shortcut=none variant=soft|outline|glass
  Select label="Country" text="Portugal" icon=none state=default|open|disabled
  Checkbox label="Remember me" checked=false|true
  Radio label="Monthly" selected=false|true
  Switch label="Notifications" on=true|false
  Segmented
  Segment label="Week" active=false|true
  Tabs
  Tab label="Overview" active=false|true count=none
  Chip label="Design" icon=none selected=false|true size=md|sm
  Badge label="New" tone=neutral|accent|success|warning|danger variant=soft|solid|outline dot=false|true
  Avatar src="lib:portrait-01" initials="AK" kind=photo|initials size=md|xs|sm|lg|xl ring=false|true
  AvatarGroup
  Card variant=raised|outline|flat|tinted
  SectionHeader title="Recent" action="See all"
  ListRow title="Title" detail=none icon=none value=none trail="chevron-right" tone=default|accent|danger divider=false|true
  NavBar title="Settings" lead="chevron-left" action=none variant=inline|large
  TabBar
  TabItem icon="house" label="Home" active=false|true
  SidebarItem icon="house" label="Home" active=false|true count=none
  TableHeader
  TableRow
  Stat label="Revenue" value="$48,210" delta="+12.4%" trend=up|down|flat
  Progress value=64 tone=accent|success|warning|danger size=md|sm|lg
  Slider value=40 label="Volume"
  Toast message="Changes saved" icon="circle-check" action=none tone=neutral|success|danger
  Sheet title="Share" detail=none
  EmptyState icon="inbox" title="Nothing here … [515 more characters]
```

### 5. `write`

```json
{
 "path": "kestrel.up",
 "text": "use \"underpaint:kit\"\n\ntokens\n  night #0B0D11\n  slate #161A21\n  slate.hi #20252E\n  bone #F4F1EB\n  ash #9CA3AF\n  rufous #E58D5C\n  onRufous #1E0E05\n  gain #8CCBA4\n  hairline #FFFFFF12\n\ncomponent Action label=\"Send\" icon=\"ph:arrow-up-right\" bg=$slate fg=$bone\n  col root grow=1 h=72 radius=20 gap=8 fill={bg} align=center justify=center role=button\n    icon glyph \"{icon}\" size=20 color={fg}\n    text name \"{label}\" font=\"Geist\" size=13 lh=16 weight=500 color={fg}\n\ncomponent BankCard name=\"Metal\" digits=\"4417\" from=#B4603A to=#7E3A20 feather=#2A0F06\n  stack root w=264 h=168 radius=20 clip=true fill=linear(135,{from},{to}) overlap=ok role=button\n    path f5 d=\"M284 -30 C253.4 44.6 241.9 176.1 264.9 189.1 C289.7 180.3 301.2 48.8 284 -30 Z\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill={feather} opacity=0.62\n    path f4 d=\"M284 -30 C238.3 33.2 199 154.1 218.5 171.6 C244.6 168.9 283.9 48 284 -30 Z\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill={feather} opacity=0.5\n    path f3 d=\"M284 -30 C226.6 18.8 163.6 123.7 178.9 144.8 C204.8 148.5 267.8 43.6 284 -30 Z\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill={feather} opacity=0.4\n    path f2 d=\"M284 -30 C221 0.6 142.6 81.7 153.3 105.2 C177.2 115.1 255.6 34 284 -30 Z\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill={feather} opacity=0.3\n    path f1 d=\"M284 -30 C221 -17.7 135.4 37.9 141.4 62.7 C161.6 78.1 247.2 22.5 284 -30 Z\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill={feather} opacity=0.2\n    col face w=fill h=fill pad=20 justify=between\n      text brand \"Kestrel\" font=\"Geist\" size=16 lh=20 weight=600 tracking=-0.2 color=$bone\n      col info gap=4\n        text kind \"{name}\" font=\"Geist\" size=16 lh=20 weight=500 color=$bone\n        text num \"•••• {digits}\" font=\"Geist\" size=13 lh=16 tabular=true color=$bone\n\ncomponent Txn title=\"Title\" meta=\"\" amount=\"\" icon=\"ph:receipt\" photo=none tint=$bone\n  row root w=fill h=60 gap=12 align=center role=button\n    row tile w=40 h=40 radius=full fill=$slate.hi align=center justify=center visible={photo==none}\n      icon glyph \"{icon}\" size=20 color=$bone\n    image face \"{photo}\" w=40 h=40 radius=full fit=cover alt=\"\" visible={photo!=none}\n    col body grow=1 gap=4\n      text name \"{title}\" font=\"Geist\" size=16 lh=20 weight=500 color=$bone\n      text sub \"{meta}\" font=\"Geist\" size=13 lh=16 color=$ash\n    text sum \"{amount}\" font=\"Geist\" size=16 lh=20 weight=500 tabular=true color={tint}\n\ncomponent Tab label=\"Home\" icon=\"ph:house\" tone=$ash\n  col root grow=1 h=48 gap=4 align=center justify=center role=tab\n    icon glyph \"{icon}\" size=24 color={tone}\n    text name \"{label}\" font=\"Geist\" size=11 lh=12 weight=500 color={tone}\n\nscreen Home w=393 h=852 fill=$night mode=dark\n  col page w=fill h=fill\n    StatusBar tone=light island=true\n    row header w=fill h=44 px=20 align=center justify=between\n      row profile w=44 h=44 align=center role=button label=\"Profile\"\n        image avatar \"lib:portrait-04\" w=36 h=36 radius=full fit=cover alt=\"Your profile photo\"\n      row tools gap=4 align=center\n        row search w=44 h=44 align=center justify=center role=button label=\"Search\"\n          icon glyph \"ph:magnifying-glass\" size=24 color=$bone\n        row alerts w=44 h=44 align=center justify=center role=button label=\"Notifications\"\n          icon glyph \"ph:bell\" size=24 color=$bone\n    col balance w=fill px=20 pt=16 gap=4\n      text label \"Total balance\" font=\"Geist\" size=16 lh=20 color=$ash\n      text amount \"$48,216\" font=\"Geist\" size=57 lh=64 weight=500 tracking=-2.4 color=$bone\n        span \".40\" color=$ash\n      text delta \"+$1,180.25\" font=\"Geist\" size=13 lh=16 weight=500 color=$gain\n        span \" in December\" color=$ash weight=400\n    row actions w=fill px=20 pt=24 gap=8\n      Action \"Send\" icon=\"ph:arrow-up-right\" bg=$rufous fg=$onRufous\n      Action \"Request\" icon=\"ph:arrow-down-left\"\n      Action \"Exchange\" icon=\"ph:arrows-left-right\"\n      Action \"Add money\" icon=\"ph:plus\"\n    row cards w=fill h=192 pl=20 pt=24 gap=12 clip=true ignore=overflow,outside,cli… [992 more characters]"
}
```

Result: 1 image(s)

```
Wrote kestrel.up (86 lines, 1 screen).
Home 393x852: 2 errors, 0 warnings
  D1 error contrast at Home/page/cards/BankCard[1]/face/brand (line 27): "Kestrel" has contrast 4.3:1 where 4.5:1 is needed (text #F4F1EB on #AD5B37) Fix: color=#F9F8F5 gives 4.6:1
  D2 error touch-target at Home/page/recent/head/all (line 75): button all is 41x44 px; touch targets need at least 44x44 px Fix: set w=44 (or minw/minh) on it
Image: screen Home at 1.84x (724x1568 px).
[Image: source: <path>
```

### 6. `patch`

```json
{
 "path": "kestrel.up",
 "ops": [
  {
   "op": "replace",
   "find": "feather=#2A0F06\n",
   "with": "feather=#2A0F06 bar=#E9A67F\n"
  },
  {
   "op": "replace",
   "find": "from=#B4603A to=#7E3A20",
   "with": "from=#A85732 to=#7A371E"
  },
  {
   "op": "replace",
   "find": "    col face w=fill h=fill pad=20 justify=between",
   "with": "    path barring d=\"M212.7 16.3 L158.5 51.5 M218.7 37.6 L169 89 M231.5 57.4 L191.5 123.8 M251.2 70.8 L226.4 147.4 M274.4 79.6 L267.2 162.8\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill=transparent stroke=16,{bar},center dash=3,9 cap=butt opacity=0.38\n    path quills d=\"M284 -30 L141.4 62.7 M284 -30 L153.3 105.2 M284 -30 L178.9 144.8 M284 -30 L218.5 171.6 M284 -30 L264.9 189.1\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill=transparent stroke=1,{bar},center opacity=0.5\n    col face w=fill h=fill pad=20 justify=between"
  },
  {
   "op": "replace",
   "find": "digits=\"0926\" from=#4A5A70 to=#2A3444 feather=#0A0F17",
   "with": "digits=\"2926\" from=#4A5A70 to=#2A3444 feather=#0A0F17 bar=#A9BBD4"
  },
  {
   "op": "replace",
   "find": "\"Add money\"",
   "with": "\"Top up\""
  },
  {
   "op": "set",
   "path": "Home/page/header",
   "props": {
    "pr": 10,
    "pl": 20,
    "px": null
   }
  },
  {
   "op": "set",
   "path": "Home/page/recent/head/all",
   "props": {
    "minw": 44,
    "justify": "end"
   }
  }
 ]
}
```

Result (error):

```
Nothing was changed. op 4 (replace): "find" matched 0 times. Closest lines:
  line 73:       BankCard "Virtual" digits=926 from=#4A5A70 to=#2A3444 feather=#0A0F17
```

### 7. `render`

```json
{
 "path": "kestrel.up",
 "screen": "Home",
 "node": "Home/page/cards"
}
```

Result: 1 image(s)

```
Home 393x852: 2 errors, 0 warnings
  D1 error contrast at Home/page/cards/BankCard[1]/face/brand (line 27): "Kestrel" has contrast 4.3:1 where 4.5:1 is needed (text #F4F1EB on #AD5B37) Fix: color=#F9F8F5 gives 4.6:1
  D2 error touch-target at Home/page/recent/head/all (line 75): button all is 41x44 px; touch targets need at least 44x44 px Fix: set w=44 (or minw/minh) on it
Image: Home/page/cards at 2.00x, box x=0 y=320 w=393 h=192.
[Image: source: <path>
```

### 8. `patch`

```json
{
 "path": "kestrel.up",
 "ops": [
  {
   "op": "replace",
   "find": "feather=#2A0F06\n",
   "with": "feather=#2A0F06 bar=#E9A67F\n"
  },
  {
   "op": "replace",
   "find": "from=#B4603A to=#7E3A20",
   "with": "from=#A85732 to=#7A371E"
  },
  {
   "op": "replace",
   "find": "    col face w=fill h=fill pad=20 justify=between",
   "with": "    path barring d=\"M212.7 16.3 L158.5 51.5 M218.7 37.6 L169 89 M231.5 57.4 L191.5 123.8 M251.2 70.8 L226.4 147.4 M274.4 79.6 L267.2 162.8\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill=transparent stroke=16,{bar},center dash=3,9 cap=butt opacity=0.38\n    path quills d=\"M284 -30 L141.4 62.7 M284 -30 L153.3 105.2 M284 -30 L178.9 144.8 M284 -30 L218.5 171.6 M284 -30 L264.9 189.1\" vw=264 vh=168 w=264 h=168 pos=abs x=0 y=0 fill=transparent stroke=1,{bar},center opacity=0.5\n    col face w=fill h=fill pad=20 justify=between"
  },
  {
   "op": "replace",
   "find": "digits=926 from=#4A5A70 to=#2A3444 feather=#0A0F17",
   "with": "digits=2926 from=#4A5A70 to=#2A3444 feather=#0A0F17 bar=#A9BBD4"
  },
  {
   "op": "replace",
   "find": "\"Add money\"",
   "with": "\"Top up\""
  },
  {
   "op": "set",
   "path": "Home/page/header",
   "props": {
    "pr": 10,
    "pl": 20,
    "px": null
   }
  },
  {
   "op": "set",
   "path": "Home/page/recent/head/all",
   "props": {
    "minw": 44,
    "justify": "end"
   }
  }
 ]
}
```

Result: 1 image(s)

```
Patched kestrel.up:
  replaced "feather=#2A0F06"
  replaced "from=#B4603A to=#7E3A20"
  replaced "col face w=fill h=fill pad=20 justify=between"
  replaced "digits=926 from=#4A5A70 to=#2A3444 feather=#0A0F17"
  replaced "\"Add money\""
  set: changed Home/page/header
  set: changed Home/page/recent/head/all
Home 393x852: 0 errors, 1 warning
  D1 warning scale at Home/page/header (line 52): header uses pr=10 off the spacing scale (4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96) Fix: use the spacing tokens: pr=$space.2 (8)
  fixed: D1 contrast: "Kestrel" has contrast 4.3:1 where 4.5:1 is needed (text #F4F1EB on #AD5B37); D2 touch-target: button all is 41x44 px; touch targets need at least 44x44 px
  new: D1 scale: header uses pr=10 off the spacing scale (4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96)
Image: screen Home at 1.84x (724x1568 px).
[Image: source: <path>
```

### 9. `patch`

```json
{
 "path": "kestrel.up",
 "ops": [
  {
   "op": "replace",
   "find": "stroke=16,{bar},center dash=3,9 cap=butt opacity=0.38",
   "with": "stroke=24,{feather},center dash=6,8 cap=butt opacity=0.42"
  },
  {
   "op": "replace",
   "find": "stroke=1,{bar},center opacity=0.5",
   "with": "stroke=1,{bar},center opacity=0.4"
  },
  {
   "op": "set",
   "path": "Home/page/header",
   "props": {
    "pr": 8
   }
  }
 ]
}
```

### 10. `render`

```json
{
 "path": "kestrel.up",
 "screen": "Home",
 "node": "Home/page/cards"
}
```

Result: 1 image(s)

```
Patched kestrel.up:
  replaced "stroke=16,{bar},center dash=3,9 cap=butt opacity=0.38"
  replaced "stroke=1,{bar},center opacity=0.5"
  set: changed Home/page/header
Home 393x852: 0 errors, 0 warnings, no defects
  fixed: D1 scale: header uses pr=10 off the spacing scale (4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96)
Image: screen Home at 1.84x (724x1568 px).
[Image: source: <path>
```

Result: 1 image(s)

```
Home 393x852: 0 errors, 0 warnings, no defects
Image: Home/page/cards at 2.00x, box x=0 y=320 w=393 h=192.
[Image: source: <path>
```

The screen is nearly finished: I'm cleaning up one stray line in the card's feather art, then saving the final image and opening the editor.

### 11. `patch`

```json
{
 "path": "kestrel.up",
 "ops": [
  {
   "op": "replace",
   "find": "L169 89",
   "with": "L171 87"
  }
 ],
 "render": false
}
```

### 12. `canvas`

```json
{
 "path": "kestrel.up"
}
```

Result:

```
Patched kestrel.up:
  replaced "L169 89"
Home 393x852: 0 errors, 0 warnings, no defects

```

Result:

```
Started the editor: http://127.0.0.1:52457/?file=kestrel.up
Open this URL in a browser to see and edit the file live. The server runs in the background and stops by itself after 2 hours without visitors.
```

### 13. `render`

```json
{
 "path": "kestrel.up",
 "screen": "Home",
 "out": "kestrel-home.png"
}
```

Result: 1 image(s)

```
Home 393x852: 0 errors, 0 warnings, no defects
Wrote the clean image (786x1704 px, no defect boxes) to kestrel-home.png.
Image: screen Home at 1.84x (724x1568 px).
[Image: source: <path>
```

The Kestrel home screen is done, in dark mode at iPhone size (393 × 852). Underpaint's final check found no layout, contrast or touch-target problems.

- **Look:** the colours come from the bird. The background is near-black, the one accent is the kestrel's rufous orange, and the second card is slate blue. Orange is kept for Send and the active tab, and green appears only on money coming in.
- **Balance:** $48,216.40 is by far the largest thing on the screen. The cents are dimmed, and the change for December sits underneath.
- **Quick actions:** Send, Request, Exchange and Top up. Send is highlighted as the main one.
- **Cards:** the Metal card has a fan of barred kestrel feathers, drawn for this design. The Virtual card shows at the right edge to suggest swiping.
- **Recent transactions:** three rows with a name, time and amount. Merchants get an icon and people get a photo.
- **Tabs:** Home, Cards, Insights and Savings. I chose these, so change them if your app is organised differently.

The names, amounts and photos are all placeholders.

You can edit the screen live at http://127.0.0.1:52457/?file=kestrel.up. The editor stops after two hours without visitors.

Files are in ./kestrel/work:
- kestrel.up
- kestrel-home.png
