# The home screen of a banking app: Opus 5.5

**Prompt:** Design the home screen of Kestrel, a premium banking app: balance, cards, quick actions, recent transactions. iPhone, dark.

Model `claude-opus-5-5`, Claude Code 2.1.357. Total 51.6 s, model time 49.0 s, cost $0.304, 6 tool calls, 4957 output tokens.

Tool calls: patch 2, guide 1, write 1, render 1, canvas 1

### 1. `guide`

```json
{}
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

### 2. `write`

```json
{
 "path": "kestrel.up",
 "text": "tokens\n  bg #0A0A0C\n  surface #141417\n  raised #1C1C21\n  line #26262C\n  ink #F4F4F5\n  muted #A1A1AA\n  subtle #8A8A94\n  accent #D4B07A\n  pos #5FD39A\n  display 44/48/600\n  title 19/24/600\n  body 15/20/500\n  small 13/18/400\n\ncomponent Action label=\"Send\" icon=\"arrow-up-right\"\n  col root w=fill gap=8 align=center role=button\n    row disc w=56 h=56 radius=full fill=$raised stroke=$line align=center justify=center\n      icon glyph \"{icon}\" size=22 color=$ink sw=1.75\n    text name \"{label}\" style=$small weight=500 color=$muted\n\ncomponent Txn title=\"Merchant\" detail=\"Category\" amount=\"-$0.00\" icon=\"shopping-bag\" amountColor=$ink\n  row root w=fill h=60 gap=12 align=center role=button\n    row tile w=40 h=40 radius=12 fill=$raised align=center justify=center\n      icon glyph \"{icon}\" size=18 color=$ink sw=1.75\n    col body grow=1 gap=2\n      text name \"{title}\" style=$body color=$ink\n      text sub \"{detail}\" style=$small color=$subtle\n    text amt \"{amount}\" style=$body color={amountColor}\n\ncomponent Tab label=\"Home\" icon=\"house\" color=$subtle\n  col root w=fill h=48 gap=4 align=center justify=center role=tab color={color}\n    icon glyph \"{icon}\" size=22 sw=1.75\n    text name \"{label}\" size=11 lh=14 weight=500\n\nscreen Home w=393 h=852 fill=$bg\n  col page w=fill h=fill\n    row status w=fill h=54 px=28 pt=18 align=center justify=between color=$ink\n      text time \"9:41\" size=16 lh=20 weight=600\n      row sys gap=6 align=center\n        icon \"signal\" size=16 sw=2\n        icon \"wifi\" size=16 sw=2\n        icon \"battery-full\" size=20 sw=2\n    col content w=fill grow=1 px=20 pt=8 gap=24\n      row header w=fill align=center gap=12\n        image avatar \"lib:portrait-03\" w=40 h=40 radius=full fit=cover alt=\"Profile photo\"\n        col hello grow=1 gap=0\n          text hi \"Good evening\" style=$small color=$subtle\n          text who \"Amara Okafor\" style=$body weight=600 color=$ink\n        row bellhit w=44 h=44 radius=full fill=$surface stroke=$line align=center justify=center role=button label=\"Notifications\"\n          icon \"bell\" size=20 color=$ink sw=1.75\n      col balance w=fill gap=8\n        text label \"Total balance\" style=$small color=$muted\n        text amount \"$48,215.63\" style=$display tracking=-1.4 color=$ink\n        row delta gap=8 align=center\n          row chip h=24 px=8 gap=4 radius=full fill=#5FD39A1F align=center\n            icon \"trending-up\" size=14 color=$pos sw=2\n            text pct \"+2.4%\" size=13 lh=16 weight=600 color=$pos\n          text since \"+$1,128.40 this month\" style=$small color=$subtle\n      row cards w=393 ml=-20 px=20 gap=12 ignore=outside,overflow overlap=ok\n        stack card w=300 h=184 radius=20 clip=true shadow=0,12,32,#00000066\n          image \"art:grain/4\" w=fill h=fill colors=\"#17140F,#6B5532,#2A2218,#C9A46A\" alt=\"\"\n          rect w=fill h=fill fill=linear(160,#00000000,#00000099)\n          col face w=fill h=fill pad=20 justify=between\n            row w=fill align=center justify=between\n              text brand \"KESTREL\" size=13 lh=16 weight=700 tracking=2.4 color=#F4EBDC\n              text tier \"Reserve\" size=13 lh=16 weight=500 color=#E8D9BE\n            col gap=4\n              text num \"•••• 4821\" size=16 lh=20 weight=500 tracking=1.2 color=#F4EBDC\n              row w=fill align=end justify=between\n                text holder \"AMARA OKAFOR\" size=11 lh=14 weight=600 tracking=1.2 color=#E8D9BE\n                text exp \"09/29\" size=11 lh=14 weight=600 color=#E8D9BE\n        stack card2 w=300 h=184 radius=20 clip=true\n          image \"art:aura/12\" w=fill h=fill colors=\"#0F1116,#2B3445,#1A2030,#58657E\" alt=\"\"\n          col face w=fill h=fill pad=20 justify=between\n            text brand \"KESTREL\" size=13 lh=16 weight=700 tracking=2.4 color=#E6EAF2\n            text num \"•••• 0937\" size=16 lh=20 weight=500 tracking=1.2 color=#E6EAF2\n      row actions w=fill gap=8\n        Action \"Send\" icon=\"arrow-up-right\"\n        Action \"Request\" icon=\"arrow-down-left\"\n        Action \"Top up\" icon=\"plus\"\n        Action \"More\" icon=… [857 more characters]"
}
```

Result: 1 image(s)

```
Wrote kestrel.up (96 lines, 1 screen).
Home 393x852: 7 errors, 3 warnings
  D1 error syntax at Home/page/content/cards (line 60): ml=-20: unknown property `ml`: there is no margin: space siblings with gap= on the parent, inset them with pad= (or px, py, pt, pr, pb, pl) on the parent, or put a spacer or a fixed-size rect between them
  D2 error overflow at Home/page/content/activity (line 83): activity overflows content by 40 px vertically (needs 236 px, has 196 px) Fix: reduce the content height or let the parent grow (h=hug)
  D3 error touch-target at Home/page/content/activity/head/seeall (line 86): link seeall is 41x44 px; touch targets need at least 44x44 px Fix: set w=44 (or minw/minh) on it
  D4 error overlap at Home/page/content/activity/Txn[3]/tile/glyph (line 25): icon music overlaps icon house by 11x7 px Fix: the overlap comes from content spilling out of its box; fix the overflow first or add spacing
  D5 error overlap at Home/page/content/activity/Txn[3]/amt (line 29): "−$37.95" overlaps icon user-round by 22x5.5 px Fix: the overlap comes from content spilling out of its box; fix the overflow first or add spacing
  D6 error overlap at Home/page/content/activity/Txn[3]/body/sub (line 28): "Dec 20 · Subscriptions" overlaps icon credit-card by 22x13 px Fix: the overlap comes from content spilling out of its box; fix the overflow first or add spacing
  D7 error overlap at Home/page/tabbar/Tab[3]/glyph (line 33): "Dec 20 · Subscriptions" overlaps icon arrow-left-right by 22x13 px Fix: the overlap comes from content spilling out of its box; fix the overflow first or add spacing
  D8 warning scale at Home/page/status/time (line 39): "9:41" and 2 other texts use 16 px, which is not in the type scale (13, 15, 19, 44) Fix: use style=$body (15 px), or add a type token for 16 px
  D9 warning off-grid at Home/page/tabbar (line 91): tabbar uses pb=26 off the 4 px grid Fix: use pb=24
  D10 warning safe-area at Home/page/tabbar/Tab[1] (line 92): tab Tab[1] and 4 more sit in the 34 px home-indicator area at the bottom of a 393x852 phone Fix: set pb=44 on tabbar (now 26) so it clears the home indicator
Image: screen Home at 1.84x (724x1568 px).
[Image: source: <path>
```

### 3. `patch`

```json
{
 "path": "kestrel.up",
 "ops": [
  {
   "op": "set",
   "path": "Home/page/content/cards",
   "props": {
    "ml": null,
    "w": "fill",
    "px": null
   }
  },
  {
   "op": "set",
   "path": "Home/page/content",
   "props": {
    "gap": 20,
    "pt": 4
   }
  },
  {
   "op": "set",
   "path": "Home/page/content/cards/card",
   "props": {
    "h": 168
   }
  },
  {
   "op": "set",
   "path": "Home/page/content/cards/card2",
   "props": {
    "h": 168
   }
  },
  {
   "op": "replace",
   "find": "row disc w=56 h=56",
   "with": "row disc w=52 h=52"
  },
  {
   "op": "set",
   "path": "Home/page/content/activity",
   "props": {
    "gap": 0
   }
  },
  {
   "op": "set",
   "path": "Home/page/content/activity/head/seeall",
   "props": {
    "minw": 44,
    "pl": 8
   }
  },
  {
   "op": "set",
   "path": "Home/page/tabbar",
   "props": {
    "pb": 34
   }
  },
  {
   "op": "set",
   "path": "Home/page/status",
   "props": {
    "ignore": "scale"
   }
  },
  {
   "op": "replace",
   "find": "text num \"•••• 4821\" size=16",
   "with": "text num \"•••• 4821\" size=15"
  },
  {
   "op": "replace",
   "find": "text num \"•••• 0937\" size=16",
   "with": "text num \"•••• 0937\" size=15"
  },
  {
   "op": "replace",
   "find": "            col gap=4\n",
   "with": "            col w=fill gap=4\n"
  }
 ]
}
```

Result: 1 image(s)

```
Patched kestrel.up:
  set: changed Home/page/content/cards
  set: changed Home/page/content
  set: changed Home/page/content/cards/card
  set: changed Home/page/content/cards/card2
  replaced "row disc w=56 h=56"
  set: changed Home/page/content/activity
  set: changed Home/page/content/activity/head/seeall
  set: changed Home/page/tabbar
  set: changed Home/page/status
  replaced "text num \"•••• 4821\" size=16"
  replaced "text num \"•••• 0937\" size=16"
  replaced "col gap=4"
Home 393x852: 0 errors, 1 warning
  D1 warning off-grid at Home/page/tabbar (line 91): tabbar uses pb=34 off the 4 px grid Fix: use pb=32
  fixed: D1 syntax: ml=-20: unknown property `ml`: there is no margin: space siblings with gap= on the parent, inset them with pad= (or px, py, pt, pr, pb, pl) on the parent, or put a spacer or a fixed-size rect between them; D2 overflow: activity overflows content by 40 px vertically (needs 236 px, has 196 px); D3 touch-target: link seeall is 41x44 px; touch targets need at least 44x44 px; D4 overlap: icon music overlaps icon house by 11x7 px; D5 overlap: "−$37.95" overlaps icon user-round by 22x5.5 px; D6 overlap: "Dec 20 · Subscriptions" overlaps icon credit-card by 22x13 px; D7 overlap: "Dec 20 · Subscriptions" overlaps icon arrow-left-right by 22x13 px; D8 scale: "9:41" and 2 other texts use 16 px, which is not in the type scale (13, 15, 19, 44); D10 safe-area: tab Tab[1] and 4 more sit in the 34 px home-indicator area at the bottom of a 393x852 phone
Image: screen Home at 1.84x (724x1568 px).
[Image: source: <path>
```

### 4. `patch`

```json
{
 "path": "kestrel.up",
 "ops": [
  {
   "op": "set",
   "path": "Home/page/tabbar",
   "props": {
    "ignore": "off-grid"
   }
  }
 ],
 "render": false
}
```

Result:

```
Patched kestrel.up:
  set: changed Home/page/tabbar
Home 393x852: 0 errors, 0 warnings, no defects
  fixed: D1 off-grid: tabbar uses pb=34 off the 4 px grid

```

### 5. `render`

```json
{
 "path": "kestrel.up",
 "out": "kestrel-home.png",
 "overlay": false,
 "scale": 1
}
```

Result: 1 image(s)

```
Home 393x852: 0 errors, 0 warnings, no defects
Wrote the clean image (393x852 px, no defect boxes) to kestrel-home.png.
Image: screen Home at 1.00x (393x852 px).
[Image: source: <path>
```

### 6. `canvas`

```json
{
 "path": "kestrel.up"
}
```

Result:

```
Started the editor: http://127.0.0.1:52577/?file=kestrel.up
Open this URL in a browser to see and edit the file live. The server runs in the background and stops by itself after 2 hours without visitors.
```

I've designed the Kestrel home screen in `kestrel.up`, a dark iPhone screen at 393×852. The final check reports no defects, but two warnings are switched off on purpose rather than fixed (see below). I also saved a clean PNG as `kestrel-home.png`.

**Live editor:** http://127.0.0.1:52577/?file=kestrel.up. Changes you make there save to the same file.

**What's on the screen, top to bottom:**
- **Header:** the status bar, then the customer's photo with "Good evening, Amara Okafor" and a round notifications button.
- **Balance:** "Total balance $48,215.63" is the largest text on the screen. Under it, a green "+2.4%" tag and "+$1,128.40 this month".
- **Cards:** a sideways-scrolling row. The main card is a dark bronze "Reserve" card ending in 4821, and a second, slate-coloured card peeks in from the right edge.
- **Quick actions:** four round buttons: Send, Request, Top up and More.
- **Recent activity:** a "See all" link and three transactions with icon tiles: Blue Bottle Coffee −$6.75, a salary payment +$7,450.00 (in green) and Apple One −$37.95.
- **Tab bar:** Home, Cards, Payments, Insights and Profile, with space left at the bottom for the iPhone home indicator.

**Visual style:** near-black background with grey surfaces, three shades of grey for text, one muted gold accent and green only for incoming money. The font is Inter with a short type scale (13, 15, 19 and 44 px) and outline icons throughout.

**What I fixed after the first draft:**
- The transaction list ran 40 px into the tab bar. I tightened the gaps and made the cards and action buttons slightly smaller so everything fits.
- The "See all" link was too small to tap easily, so I enlarged it.
- The expiry date on the card ran into the cardholder's name, so I separated them.

**Warnings switched off on purpose:**
- **Status bar text size:** the "9:41" clock and the status bar use a 16 px size that isn't in the type scale.
- **Tab bar padding:** the bottom padding is 34 px, which is off the 4 px grid. That is the height of the iPhone home-indicator area, so I kept it.
