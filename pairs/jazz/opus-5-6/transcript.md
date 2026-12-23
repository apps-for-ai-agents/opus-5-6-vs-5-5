# A poster for a jazz night: Opus 5.6

**Prompt:** Design a poster for a jazz night at a small bar on Friday 14 March, doors 21:00

Model `claude-opus-5-6`, Claude Code 2.1.357. Total 74.5 s, model time 72.5 s, cost $0.471, 9 tool calls, 8207 output tokens.

Tool calls: render_design 4, list_assets 2, export_design 2, design_format 1

### 1. `design_format`

```json
{}
```

### 2. `list_assets`

```json
{
 "kind": "examples"
}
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

Result:

```
card-architect: business-card 85x55 mm (1004x650 px at 300 dpi), Northlight business card
flyer-yoga: flyer 148x210 mm (1748x2480 px at 300 dpi), Morning yoga flyer
ig-bakery: instagram-post 1080x1350 px, Bakery croissant post
ig-carousel: instagram-post 1080x1350 px, Pour-over guide carousel
ig-product: instagram-post 1080x1350 px, Serum launch post
ig-quote: instagram-square 1080x1080 px, Quote post
ig-sale: instagram-post 1080x1350 px, Summer sale post
invite-birthday: invitation 127x177.8 mm (1500x2100 px at 300 dpi), Mia birthday invitation
invite-wedding: invitation 127x177.8 mm (1500x2100 px at 300 dpi), Olivia and James wedding invitation
menu-bistro: menu 210x297 mm (2480x3508 px at 300 dpi), Osteria Lume dinner menu
poster-concert: a3 297x420 mm (3508x4961 px at 300 dpi), Maren Vale live poster
poster-exhibition: a3 297x420 mm (3508x4961 px at 300 dpi), Soft Matter exhibition poster
poster-type: a3 297x420 mm (3508x4961 px at 300 dpi), Grid Systems lecture poster
slides-pitch: slide 1920x1080 px, Northlight annual review
story-event: instagram-story 1080x1920 px, Rooftop cinema story
yt-cooking: youtube-thumbnail 1280x720 px, 15 minute pasta thumbnail
yt-keyboard: youtube-thumbnail 1280x720 px, Keyboard review thumbnail
```

### 3. `list_assets`

```json
{
 "kind": "art"
}
```

Result: 1 image(s)

```
60 illustrations, one flat style, vector in PDF and SVG.
food: taco burger pizza ramen sushi croissant bread cupcake cake ice-cream donut avocado chili lemon
drink: coffee takeaway-coffee wine champagne cocktail beer teapot juice
music: saxophone trumpet guitar microphone vinyl piano drum headphones
object: books camera laptop watch key envelope lightbulb scissors paintbrush gift calendar balloons
sport: rook king knight pawn football basketball tennis sneaker trophy bicycle
plant: monstera potted-plant olive-branch bouquet cactus tree lavender leaf
Use: svg art=<name> w=60%. Food and drink keep their own colours, the rest follow the palette; colors=natural|palette switches, color=accent draws it in tones of one colour.
[Image: source: <path>
```

### 4. `render_design`

```json
{
 "source": "affiche a3\ntitle \"Jazz Night, Friday 14 March\"\ntheme palette=butter type=condensed heading-font=\"Anton\" body-font=\"Archivo\" bg=#EFAE1E ink=#17120F muted=#3A2A12 accent=#C8301C accent2=#7D8F2B dark=#17120F light=#FBF0D9\n\npage justify=between\n  svg at=bleed w=303mm h=426mm\n    <svg viewBox=\"0 0 303 426\">\n      <circle cx=\"205\" cy=\"268\" r=\"118\" fill=\"dark\"/>\n      <g fill=\"none\" stroke=\"light/20%\" stroke-width=\"0.45\">\n        <circle cx=\"205\" cy=\"268\" r=\"113\"/><circle cx=\"205\" cy=\"268\" r=\"108\"/><circle cx=\"205\" cy=\"268\" r=\"103\"/><circle cx=\"205\" cy=\"268\" r=\"98\"/>\n        <circle cx=\"205\" cy=\"268\" r=\"88\"/><circle cx=\"205\" cy=\"268\" r=\"83\"/><circle cx=\"205\" cy=\"268\" r=\"78\"/><circle cx=\"205\" cy=\"268\" r=\"73\"/><circle cx=\"205\" cy=\"268\" r=\"68\"/>\n        <circle cx=\"205\" cy=\"268\" r=\"58\"/><circle cx=\"205\" cy=\"268\" r=\"53\"/>\n      </g>\n      <path d=\"M205 268 L109.5 208.5 A112.5 112.5 0 0 1 135 180 Z\" fill=\"light/13%\"/>\n      <path d=\"M205 268 L300.5 327.5 A112.5 112.5 0 0 1 275 356 Z\" fill=\"light/13%\"/>\n      <circle cx=\"205\" cy=\"268\" r=\"46\" fill=\"light\"/>\n      <g transform=\"rotate(-50 205 268)\">\n        <line x1=\"163\" y1=\"268\" x2=\"318\" y2=\"268\" stroke=\"dark\" stroke-width=\"5.4\" stroke-linecap=\"round\"/>\n        <line x1=\"163\" y1=\"268\" x2=\"318\" y2=\"268\" stroke=\"light\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <circle cx=\"321\" cy=\"268\" r=\"7\" fill=\"accent\"/>\n        <ellipse cx=\"205\" cy=\"268\" rx=\"33\" ry=\"26\" fill=\"accent2\"/>\n        <path d=\"M173 274 C180 300 230 300 237 274 C226 288 188 289 173 274 Z\" fill=\"dark/25%\"/>\n        <path d=\"M184 256 C191 247 206 245 216 248 C206 249 194 252 188 259 Z\" fill=\"light/55%\"/>\n        <ellipse cx=\"229\" cy=\"268\" rx=\"7\" ry=\"10.5\" fill=\"accent\"/>\n      </g>\n    </svg>\n  stack gap=s w=100%\n    text display \"JAZZ\" fit=fill w=100% leading=0.95\n    text headline \"NIGHT\" size=92pt leading=1\n  row justify=between align=end w=100%\n    text headline \"Friday 14 March\" size=92pt leading=1 case=upper wrap=none\n    text h2 \"Doors 21:00\" size=46pt leading=1 case=upper wrap=none\n"
}
```

Result: 1 image(s)

```
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 7 items, 59 ms (layout 10, preview 32)
check: clean
[Image: source: <path>
```

### 5. `render_design`

```json
{
 "source": "affiche a3\ntitle \"Jazz Night, Friday 14 March\"\ntheme palette=butter type=condensed heading-font=\"Anton\" body-font=\"Archivo\" bg=#EFAE1E ink=#17120F muted=#3A2A12 accent=#C8301C accent2=#7D8F2B dark=#17120F light=#FBF0D9\n\npage justify=between\n  svg at=bleed w=303mm h=426mm\n    <svg viewBox=\"0 0 303 426\">\n      <g transform=\"translate(214 266) scale(0.885) translate(-205 -268)\">\n      <circle cx=\"205\" cy=\"268\" r=\"118\" fill=\"dark\"/>\n      <g fill=\"none\" stroke=\"light/20%\" stroke-width=\"0.5\">\n        <circle cx=\"205\" cy=\"268\" r=\"113\"/><circle cx=\"205\" cy=\"268\" r=\"108\"/><circle cx=\"205\" cy=\"268\" r=\"103\"/><circle cx=\"205\" cy=\"268\" r=\"98\"/>\n        <circle cx=\"205\" cy=\"268\" r=\"88\"/><circle cx=\"205\" cy=\"268\" r=\"83\"/><circle cx=\"205\" cy=\"268\" r=\"78\"/><circle cx=\"205\" cy=\"268\" r=\"73\"/><circle cx=\"205\" cy=\"268\" r=\"68\"/>\n        <circle cx=\"205\" cy=\"268\" r=\"58\"/><circle cx=\"205\" cy=\"268\" r=\"53\"/>\n      </g>\n      <path d=\"M205 268 L109.5 208.5 A112.5 112.5 0 0 1 135 180 Z\" fill=\"light/13%\"/>\n      <path d=\"M205 268 L300.5 327.5 A112.5 112.5 0 0 1 275 356 Z\" fill=\"light/13%\"/>\n      <circle cx=\"205\" cy=\"268\" r=\"46\" fill=\"light\"/>\n      <g transform=\"rotate(-50 205 268)\">\n        <line x1=\"163\" y1=\"268\" x2=\"318\" y2=\"268\" stroke=\"dark\" stroke-width=\"5.4\" stroke-linecap=\"round\"/>\n        <line x1=\"163\" y1=\"268\" x2=\"318\" y2=\"268\" stroke=\"light\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <circle cx=\"321\" cy=\"268\" r=\"7\" fill=\"accent\"/>\n        <ellipse cx=\"205\" cy=\"268\" rx=\"33\" ry=\"26\" fill=\"accent2\"/>\n        <path d=\"M173 274 C180 300 230 300 237 274 C226 288 188 289 173 274 Z\" fill=\"dark/25%\"/>\n        <path d=\"M184 256 C191 247 206 245 216 248 C206 249 194 252 188 259 Z\" fill=\"light/55%\"/>\n        <ellipse cx=\"229\" cy=\"268\" rx=\"7\" ry=\"10.5\" fill=\"accent\"/>\n      </g>\n      </g>\n    </svg>\n  stack gap=0 w=100%\n    text display \"JAZZ\" fit=fill w=100% leading=0.95\n    text headline \"NIGHT\" size=120pt leading=1\n  row justify=between align=end w=100%\n    text headline \"Friday 14 March\" size=76pt leading=1 case=upper wrap=none\n    text headline \"Doors 21:00\" size=76pt leading=1 case=upper wrap=none\n",
 "out_path": "jazz-night-poster.png"
}
```

Result: 1 image(s)

```
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 7 items, 538 ms (layout 4, preview 34)
wrote ./jazz-night-poster.png (1105 KB)
check: clean
[Image: source: <path>
```

The date and doors time read as one phrase, so I'm separating them, then exporting.

### 6. `export_design`

```json
{
 "out_path": "jazz-night-poster.pdf",
 "source": "affiche a3\ntitle \"Jazz Night, Friday 14 March\"\ntheme palette=butter type=condensed heading-font=\"Anton\" body-font=\"Archivo\" bg=#EFAE1E ink=#17120F muted=#3A2A12 accent=#C8301C accent2=#7D8F2B dark=#17120F light=#FBF0D9\n\npage justify=between\n  svg at=bleed w=303mm h=426mm\n    <svg viewBox=\"0 0 303 426\">\n      <g transform=\"translate(214 266) scale(0.885) translate(-205 -268)\">\n      <circle cx=\"205\" cy=\"268\" r=\"118\" fill=\"dark\"/>\n      <g fill=\"none\" stroke=\"light/20%\" stroke-width=\"0.5\">\n        <circle cx=\"205\" cy=\"268\" r=\"113\"/><circle cx=\"205\" cy=\"268\" r=\"108\"/><circle cx=\"205\" cy=\"268\" r=\"103\"/><circle cx=\"205\" cy=\"268\" r=\"98\"/>\n        <circle cx=\"205\" cy=\"268\" r=\"88\"/><circle cx=\"205\" cy=\"268\" r=\"83\"/><circle cx=\"205\" cy=\"268\" r=\"78\"/><circle cx=\"205\" cy=\"268\" r=\"73\"/><circle cx=\"205\" cy=\"268\" r=\"68\"/>\n        <circle cx=\"205\" cy=\"268\" r=\"58\"/><circle cx=\"205\" cy=\"268\" r=\"53\"/>\n      </g>\n      <path d=\"M205 268 L109.5 208.5 A112.5 112.5 0 0 1 135 180 Z\" fill=\"light/13%\"/>\n      <path d=\"M205 268 L300.5 327.5 A112.5 112.5 0 0 1 275 356 Z\" fill=\"light/13%\"/>\n      <circle cx=\"205\" cy=\"268\" r=\"46\" fill=\"light\"/>\n      <g transform=\"rotate(-50 205 268)\">\n        <line x1=\"163\" y1=\"268\" x2=\"318\" y2=\"268\" stroke=\"dark\" stroke-width=\"5.4\" stroke-linecap=\"round\"/>\n        <line x1=\"163\" y1=\"268\" x2=\"318\" y2=\"268\" stroke=\"light\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <circle cx=\"321\" cy=\"268\" r=\"7\" fill=\"accent\"/>\n        <ellipse cx=\"205\" cy=\"268\" rx=\"33\" ry=\"26\" fill=\"accent2\"/>\n        <path d=\"M173 274 C180 300 230 300 237 274 C226 288 188 289 173 274 Z\" fill=\"dark/25%\"/>\n        <path d=\"M184 256 C191 247 206 245 216 248 C206 249 194 252 188 259 Z\" fill=\"light/55%\"/>\n        <ellipse cx=\"229\" cy=\"268\" rx=\"7\" ry=\"10.5\" fill=\"accent\"/>\n      </g>\n      </g>\n    </svg>\n  stack gap=0 w=100%\n    text display \"JAZZ\" fit=fill w=101.5% leading=0.95\n    text headline \"NIGHT\" size=120pt leading=1\n  row justify=between align=end w=100%\n    text headline \"Friday 14 March\" size=63pt leading=1 case=upper wrap=none\n    text headline \"Doors 21:00\" size=63pt leading=1 case=upper wrap=none\n"
}
```

Result:

```
wrote ./jazz-night-poster.pdf (12 KB), and the source as ./jazz-night-poster.af (open it in the editor with `affiche serve jazz-night-poster.af`)
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 7 items
check: clean
```

### 7. `render_design`

```json
{
 "path": "jazz-night-poster.af",
 "out_path": "jazz-night-poster.png"
}
```

Result: 1 image(s)

```
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 7 items, 519 ms (layout 3, preview 33)
wrote ./jazz-night-poster.png (1105 KB)
check: clean
[Image: source: <path>
```

The gap is still too tight, so I'll make one more size correction.

### 8. `export_design`

```json
{
 "out_path": "jazz-night-poster.pdf",
 "source": "affiche a3\ntitle \"Jazz Night, Friday 14 March\"\ntheme palette=butter type=condensed heading-font=\"Anton\" body-font=\"Archivo\" bg=#EFAE1E ink=#17120F muted=#3A2A12 accent=#C8301C accent2=#7D8F2B dark=#17120F light=#FBF0D9\n\npage justify=between\n  svg at=bleed w=303mm h=426mm\n    <svg viewBox=\"0 0 303 426\">\n      <g transform=\"translate(214 266) scale(0.885) translate(-205 -268)\">\n      <circle cx=\"205\" cy=\"268\" r=\"118\" fill=\"dark\"/>\n      <g fill=\"none\" stroke=\"light/20%\" stroke-width=\"0.5\">\n        <circle cx=\"205\" cy=\"268\" r=\"113\"/><circle cx=\"205\" cy=\"268\" r=\"108\"/><circle cx=\"205\" cy=\"268\" r=\"103\"/><circle cx=\"205\" cy=\"268\" r=\"98\"/>\n        <circle cx=\"205\" cy=\"268\" r=\"88\"/><circle cx=\"205\" cy=\"268\" r=\"83\"/><circle cx=\"205\" cy=\"268\" r=\"78\"/><circle cx=\"205\" cy=\"268\" r=\"73\"/><circle cx=\"205\" cy=\"268\" r=\"68\"/>\n        <circle cx=\"205\" cy=\"268\" r=\"58\"/><circle cx=\"205\" cy=\"268\" r=\"53\"/>\n      </g>\n      <path d=\"M205 268 L109.5 208.5 A112.5 112.5 0 0 1 135 180 Z\" fill=\"light/13%\"/>\n      <path d=\"M205 268 L300.5 327.5 A112.5 112.5 0 0 1 275 356 Z\" fill=\"light/13%\"/>\n      <circle cx=\"205\" cy=\"268\" r=\"46\" fill=\"light\"/>\n      <g transform=\"rotate(-50 205 268)\">\n        <line x1=\"163\" y1=\"268\" x2=\"318\" y2=\"268\" stroke=\"dark\" stroke-width=\"5.4\" stroke-linecap=\"round\"/>\n        <line x1=\"163\" y1=\"268\" x2=\"318\" y2=\"268\" stroke=\"light\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <circle cx=\"321\" cy=\"268\" r=\"7\" fill=\"accent\"/>\n        <ellipse cx=\"205\" cy=\"268\" rx=\"33\" ry=\"26\" fill=\"accent2\"/>\n        <path d=\"M173 274 C180 300 230 300 237 274 C226 288 188 289 173 274 Z\" fill=\"dark/25%\"/>\n        <path d=\"M184 256 C191 247 206 245 216 248 C206 249 194 252 188 259 Z\" fill=\"light/55%\"/>\n        <ellipse cx=\"229\" cy=\"268\" rx=\"7\" ry=\"10.5\" fill=\"accent\"/>\n      </g>\n      </g>\n    </svg>\n  stack gap=0 w=100%\n    text display \"JAZZ\" fit=fill w=101.5% leading=0.95\n    text headline \"NIGHT\" size=120pt leading=1\n  row justify=between align=end w=100%\n    text headline \"Friday 14 March\" size=54pt leading=1 case=upper wrap=none\n    text headline \"Doors 21:00\" size=54pt leading=1 case=upper wrap=none\n"
}
```

Result:

```
wrote ./jazz-night-poster.pdf (12 KB), and the source as ./jazz-night-poster.af (open it in the editor with `affiche serve jazz-night-poster.af`)
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 7 items
check: clean
```

### 9. `render_design`

```json
{
 "path": "jazz-night-poster.af",
 "out_path": "jazz-night-poster.png"
}
```

Result: 1 image(s)

```
1 page, a3 297x420 mm (3508x4961 px at 300 dpi), 7 items, 435 ms (layout 1, preview 16)
wrote ./jazz-night-poster.png (1099 KB)
check: clean
[Image: source: <path>
```

The jazz night poster is done, at A3 size and saved as both PNG and PDF. The main image is a vinyl record with a martini olive as its label and the cocktail pick as the tonearm, so it says jazz and bar at once. It's black on mustard, with a huge "JAZZ" to read from across the street and the date and door time along the bottom. Affiche's design check came back clean.

**Before you print:**
- **Check the date:** 14 March falls on a Sunday in 2027, the next one coming up. It was last a Friday in 2025. Friday would be 12 March 2027, so either the day or the date may need changing.
- **Add the bar's name and address:** you didn't mention them, so they aren't on the poster. There's room on the left, below "NIGHT", and a band name or entry price could go there too.

Send me the correct date and the bar details, and I'll add them and export both files again.

Files are in <tmp>
- jazz-night-poster.png (300 dpi)
- jazz-night-poster.pdf (vector, with 3 mm bleed for the printer)
- jazz-night-poster.af (editable source)
