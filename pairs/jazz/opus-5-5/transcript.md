# A poster for a jazz night: Opus 5.5

**Prompt:** Design a poster for a jazz night at a small bar on Friday 14 March, doors 21:00

Model `claude-opus-5-5`, Claude Code 2.1.356. Total 24.7 s, model time 24.4 s, cost $0.261, 6 tool calls, 2746 output tokens.

Tool calls: render_design 2, export_design 2, design_format 1, get_example 1

### 1. `design_format`

```json
{}
```

Result:

```
# The `.af` design format

An `.af` file is one design: a poster, social post, thumbnail, deck, flyer, menu or card. One element per line;
children are indented two spaces under their parent. `affiche render` makes PNG, PDF and SVG; `affiche check` lists
problems with measurements and fixes. Type sizes, spacing and colours come from the theme and scale with the format, so
write little and trust the defaults.

'''affiche
affiche a3
title "Night Market poster"
theme palette=ember type=editorial

page
  image "photos/market.jpg" at=bleed focus=50%,40% tint=linear(dark/0%, dark/85%, 180deg)
  stack at=bottom-left w=80% gap=m
    text kicker "Fridays from 7 pm · Riverside"
    text display "Night Market on the River"
    text body "Street food, live music and **200 lanterns** over the water."
    row gap=s align=center
      badge "Free entry"
      text caption "riverside.city/market"
  qr "https://riverside.city/market" at=bottom-right w=24mm
'''

## Lines

`kind [word] ["string" ...] [key=value ...]  # comment`

- Indent exactly two spaces per level, never tabs. Only `page stack row grid frame` take indented children; `svg`
  takes indented SVG markup, kept as written.
- Strings use straight double quotes; `\"` and `\n` escape. `"""` starts text over several lines and the next `"""`
  ends it; the common indentation is removed and properties may follow the closing `"""`.
- `key=value` has no spaces around `=`. Parts of one value are joined with commas: `focus=50%,40%`, `stroke=2pt,ink`.
  Spaces are allowed only inside `( )`.
- A word after the kind is a role or type (`text headline`, `shape star`); a word that names a true/false property
  switches it on (`image "a.jpg" grayscale`).
- `#` followed by a space starts a comment.

## Values

| Form | Examples |
|---|---|
| length | `24pt 6mm 2.5cm 1in 40px 1.5em 50%`. A bare number is px on screen formats, pt in print. `%` is of the parent. |
| angle | `15deg -4deg` |
| colour | a palette role `accent`, a role with opacity `ink/60%`, `white black transparent`, `#ff5a36`, `#ff5a36cc`, `rgb(255,90,54)` |
| gradient | `linear(accent, accent2, 135deg)`, stop positions `linear(dark/0%, dark/80% 60%, 180deg)`, `radial(accent, bg)` |
| spacing | `xs s m l xl xxl`, relative to the page size, or any length |

## Header

| Line | Meaning |
|---|---|
| `affiche <format>` | First line. Print: `a5 a4 a3 a2 letter tabloid poster-18x24 poster-24x36 flyer menu menu-dl invitation postcard business-card business-card-us`. Screen… [27570 more characters]
```

### 2. `get_example`

```json
{
 "name": "poster-concert"
}
```

Result:

```
affiche a3
title "Maren Vale live poster"
theme palette=dusk type=marquee

page
  image "images/singer.jpg" at=bleed focus=50%,62% duotone=dark,accent tint=linear(dark/0%, dark/0% 55%, dark/90% 100%, 180deg)
  stack at=top-left w=100% gap=s
    text kicker "The Lantern Hall presents" color=light
    text display "Maren Vale" fit=fill color=light
  stack at=bottom-left w=100% gap=m
    text h2 "The Quiet Hours Tour" color=accent2
    divider color=light/35%
    grid cols=3 gap=m
      stack gap=xs
        text label "Date" color=light/70%
        text h3 "Sat 18 April" color=light
      stack gap=xs
        text label "Doors" color=light/70%
        text h3 "19:30" color=light
      stack gap=xs
        text label "Tickets" color=light/70%
        text h3 "lanternhall.live" color=light

not written: images/singer.jpg. Pass images=true to get them, or swap in find_photo, the user's own photo, svg art= from list_assets kind=art, or an svg element.
```

### 3. `render_design`

```json
{
 "source": "affiche a3\ntitle \"Jazz Night poster\"\ntheme palette=noir-gold type=luxe\n\npage\n  stack at=top-left w=100% gap=s\n    text kicker \"Live at the bar · Friday night\" color=accent\n    text display \"Jazz Night\" fit=fill\n  frame at=center w=100% h=50% y=2%\n    shape circle at=center w=78% fill=accent/14%\n    svg art=saxophone at=center h=96%\n  stack at=bottom-left w=100% gap=m\n    text h2 \"Live trio, low lights, good drinks\" color=muted\n    divider\n    grid cols=3 gap=m\n      stack gap=xs\n        text label \"Date\" color=muted\n        text h3 \"Fri 14 March\"\n      stack gap=xs\n        text label \"Doors\" color=muted\n        text h3 \"21:00\"\n      stack gap=xs\n        text label \"Entry\" color=muted\n        text h3 \"Free\"\n"
}
```

Result: 1 image(s)

```
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 19 items, 20 ms (layout 9, preview 8)
check: 0 errors, 1 warning
warning contrast page 1: display "Jazz Night" reaches only 2.6:1 over the brightest or darkest tenth of what is behind it, needs 3.0:1; median 13.3:1 (APCA Lc 93) (line 8)
  fix: theme ink=#ffffff, or highlight=dark/11%
[Image: source: <path>
```

### 4. `render_design`

```json
{
 "source": "affiche a3\ntitle \"Jazz Night poster\"\ntheme palette=noir-gold type=luxe\n\npage\n  stack at=top-left w=100% gap=s\n    text kicker \"Live music at the bar\" color=accent\n    text display \"Jazz Night\" fit=fill wrap=none\n  frame at=center w=100% h=48% y=3%\n    shape circle at=center w=76% fill=accent/14%\n    svg art=saxophone at=center h=94%\n  stack at=bottom-left w=100% gap=m\n    text h2 \"An evening of live jazz, low lights and good drinks\" color=muted\n    divider\n    grid cols=3 gap=m\n      stack gap=xs\n        text label \"Date\" color=muted\n        text h3 \"Friday 14 March\"\n      stack gap=xs\n        text label \"Doors\" color=muted\n        text h3 \"21:00\"\n      stack gap=xs\n        text label \"Music\" color=muted\n        text h3 \"Live jazz\"\n"
}
```

Result: 1 image(s)

```
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 19 items, 13 ms (layout 2, preview 9)
check: clean
[Image: source: <path>
```

Clean and balanced. Exporting.

### 5. `export_design`

```json
{
 "out_path": "<tmp>",
 "source": "affiche a3\ntitle \"Jazz Night poster\"\ntheme palette=noir-gold type=luxe\n\npage\n  stack at=top-left w=100% gap=s\n    text kicker \"Live music at the bar\" color=accent\n    text display \"Jazz Night\" fit=fill wrap=none\n  frame at=center w=100% h=48% y=3%\n    shape circle at=center w=76% fill=accent/14%\n    svg art=saxophone at=center h=94%\n  stack at=bottom-left w=100% gap=m\n    text h2 \"An evening of live jazz, low lights and good drinks\" color=muted\n    divider\n    grid cols=3 gap=m\n      stack gap=xs\n        text label \"Date\" color=muted\n        text h3 \"Friday 14 March\"\n      stack gap=xs\n        text label \"Doors\" color=muted\n        text h3 \"21:00\"\n      stack gap=xs\n        text label \"Music\" color=muted\n        text h3 \"Live jazz\"\n"
}
```

Result:

```
wrote <tmp> (606 KB), and the source as <tmp> (open it in the editor with `affiche serve jazz-night-poster.af`)
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 19 items
check: clean
```

### 6. `export_design`

```json
{
 "out_path": "<tmp>",
 "source": "affiche a3\ntitle \"Jazz Night poster\"\ntheme palette=noir-gold type=luxe\n\npage\n  stack at=top-left w=100% gap=s\n    text kicker \"Live music at the bar\" color=accent\n    text display \"Jazz Night\" fit=fill wrap=none\n  frame at=center w=100% h=48% y=3%\n    shape circle at=center w=76% fill=accent/14%\n    svg art=saxophone at=center h=94%\n  stack at=bottom-left w=100% gap=m\n    text h2 \"An evening of live jazz, low lights and good drinks\" color=muted\n    divider\n    grid cols=3 gap=m\n      stack gap=xs\n        text label \"Date\" color=muted\n        text h3 \"Friday 14 March\"\n      stack gap=xs\n        text label \"Doors\" color=muted\n        text h3 \"21:00\"\n      stack gap=xs\n        text label \"Music\" color=muted\n        text h3 \"Live jazz\"\n"
}
```

Result:

```
wrote <tmp> (23 KB)
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 19 items
check: clean
```

The poster is done and saved in this folder as a PNG and a print PDF. The design checker found no problems.

- `jazz-night-poster.png`: A3 at 300 dpi (3508×4961 px)
- `jazz-night-poster.pdf`: print version with bleed
- `jazz-night-poster.af`: the editable design file (open it with `affiche serve jazz-night-poster.af`)

**Design:** It's an A3 poster with a black background and gold accents. "Jazz Night" is set large in an elegant serif across the top, under a small gold line, "Live music at the bar". A gold saxophone illustration sits on a soft spotlight circle in the middle. At the bottom is one supporting line ("An evening of live jazz, low lights and good drinks"), then an info row: **Date:** Friday 14 March · **Doors:** 21:00 · **Music:** Live jazz.

**Please check before printing:**
- **The date:** 14 March 2027 falls on a Sunday, not a Friday. The poster says "Friday 14 March" as you asked. If that's the wrong weekday, I can change it.
- **Missing details:** You didn't give the bar's name, address, the band or the entry price, so I left them out rather than make them up. The third info slot says "Live jazz" as a placeholder. If you send me any of those details, I'll swap them in, and I can add a QR code for a ticket or map link too.
