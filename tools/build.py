import json, html, pathlib, re, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
DATA = json.loads((ROOT / "data" / "pairs.json").read_text())
URL = DATA["url"]
E = html.escape


def fmt_t(s):
    s = round(s)
    if s < 60:
        return f"{s} s"
    m, s = divmod(s, 60)
    return f"{m} min {s} s" if s else f"{m} min"


def fmt_c(c):
    return f"${c:.2f}"


def ratio(b, a):
    return f"{b / a:.2f}\u00d7"


def tool_link(key):
    t = DATA["tools"][key]
    if t["public"]:
        return f'<a href="{E(t["repo"])}">{E(t["name"])}</a>'
    return E(t["name"])


def card(side, r, label):
    return f'''<div class="card c{side}"><h3><i></i>{label}</h3><dl>
<dt>Total time</dt><dd>{fmt_t(r["wall_s"])}</dd><dt>Model time</dt><dd>{fmt_t(r["api_s"])}</dd><dt>Cost</dt><dd>{fmt_c(r["cost"])}</dd><dt>Tool calls</dt><dd>{r["calls"]}</dd></dl>
<p>{E(r["made"])}</p></div>'''


def srcset(path, w):
    small = path.rsplit(".", 1)[0] + "-800." + path.rsplit(".", 1)[1]
    if (SITE / small).exists():
        return f' srcset="{E(small)} 800w, {E(path)} {w}w" sizes="(max-width: 900px) 100vw, 1130px"'
    return ""


def compare(p):
    m = p["media"]
    return f'''<div class="cmp" style="max-width:{m.get("maxw", "none")}"><img src="{E(m["b"])}"{srcset(m["b"], m["w"])} width="{m["w"]}" height="{m["h"]}" alt="{E(m["alt_b"])}" loading="lazy" decoding="async">
<div class="cmp-a"><img src="{E(m["a"])}"{srcset(m["a"], m["w"])} width="{m["w"]}" height="{m["h"]}" alt="{E(m["alt_a"])}" loading="lazy" decoding="async"></div>
<span class="lab la">Opus 5.5</span><span class="lab lb">Opus 5.6</span>
<div class="cmp-h" role="slider" tabindex="0" aria-label="Drag to compare Opus 5.5 and Opus 5.6" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></div></div>'''


PLAY = '<svg class="pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg><svg class="ps" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>'


def stage(p):
    kind = p["kind"]
    if kind == "audio":
        out = []
        for side, lab in (("a", "Opus 5.5"), ("b", "Opus 5.6")):
            au = p["audio"][side]
            out.append(f'''<div class="aud {side}" data-src="{E(au["src"])}" data-dur="{au["dur"]}" data-peaks="{E(json.dumps(au["peaks"]))}">
<div class="aud-top"><button class="aud-b" type="button" aria-label="Play {lab}'s track">{PLAY}</button><div class="aud-n">{lab}: {E(au["name"])}<small>{E(au["sub"])}</small></div></div>
<canvas aria-hidden="true"></canvas><span class="aud-t">0:00 / {int(au["dur"] // 60)}:{int(au["dur"] % 60):02d}</span></div>''')
        return f'<div class="stage"><div class="auds">{"".join(out)}</div></div>'
    portrait = p["media"]["h"] > p["media"]["w"]
    if "play" not in p:
        cls = "stage portrait" if portrait else "stage"
        pad = '<div class="stagepad">' if portrait else "<div>"
        return f'<div class="{cls}">{pad}{compare(p)}</div></div>'
    pl = p["play"]
    verb = pl.get("verb", "Play")
    ar = pl.get("ar", "16/9")
    tabs = [f'<button class="tab" type="button" data-view="cmp" aria-selected="true">Compare</button>']
    panes = [f'<div class="pane is-on" data-view="cmp">{compare(p)}</div>']
    for side, lab in (("a", "Opus 5.5"), ("b", "Opus 5.6")):
        tabs.append(f'<button class="tab" type="button" data-view="{side}" aria-selected="false">{verb} {lab}\u2019s <small>{E(pl["size"][side])}</small></button>')
        panes.append(f'<div class="pane" data-view="{side}" data-src="{E(pl[side])}" data-title="{E(pl["title"][side])}" style="--ar:{ar}" aria-hidden="true"></div>')
    tabs.append('<button class="full" type="button">Full screen</button>')
    return f'<div class="stage"><div class="tabs" role="tablist">{"".join(tabs)}</div><div class="panes">{"".join(panes)}</div></div>'


def pair_html(i, p):
    a, b = p["runs"]["a"], p["runs"]["b"]
    t = DATA["tools"][p["tool"]]
    cmd = E(p["cmd"])
    note = f'<p class="note">{E(p["note"])}</p>' if p.get("note") else ""
    return f'''<section class="pair rv" id="{p["id"]}" aria-labelledby="h-{p["id"]}">
<div class="pair-head"><div><p class="kicker">{i:02d} \u00b7 {E(p["label"])}</p><h2 id="h-{p["id"]}">{E(p["title"])}</h2><p class="say">{E(p["sentence"])}</p></div>
<div class="tool">Made with <b>{tool_link(p["tool"])}</b><br>{E(t["what"])}</div></div>
{stage(p)}
<div class="stats">{card("a", a, "Opus 5.5")}{card("b", b, "Opus 5.6")}</div>
<p class="verdict">{p["verdict_html"]}</p>
<div class="cmd"><code>{cmd}</code><button class="copy" type="button">Copy</button></div>
{note}</section>'''


def summary_rows():
    rows = []
    for p in DATA["pairs"]:
        a, b = p["runs"]["a"], p["runs"]["b"]
        rows.append(f'''<tr><td><a href="#{p["id"]}">{E(p["short"])}</a></td><td>{E(DATA["tools"][p["tool"]]["name"])}</td>
<td class="num"><span class="va">{fmt_t(a["api_s"])}</span> \u2192 <span class="vb">{fmt_t(b["api_s"])}</span></td>
<td class="num"><span class="va">{fmt_c(a["cost"])}</span> \u2192 <span class="vb">{fmt_c(b["cost"])}</span> <span style="color:var(--dim)">({ratio(b["cost"], a["cost"])})</span></td>
<td class="num"><span class="va">{a["calls"]}</span> \u2192 <span class="vb">{b["calls"]}</span></td>
<td class="w">{E(p["one_line"])}</td></tr>''')
    return "".join(rows)


def totals():
    pa = DATA["pairs"]
    ca = sum(p["runs"]["a"]["cost"] for p in pa)
    cb = sum(p["runs"]["b"]["cost"] for p in pa)
    ma = sum(p["runs"]["a"]["api_s"] for p in pa)
    mb = sum(p["runs"]["b"]["api_s"] for p in pa)
    cheaper = sum(1 for p in pa if p["runs"]["b"]["cost"] < p["runs"]["a"]["cost"])
    return ca, cb, ma, mb, cheaper


def faq_html():
    return "".join(f'<details><summary>{E(q["q"])}</summary><p>{q["a_html"]}</p></details>' for q in DATA["faq"])


def strip(s):
    return re.sub(r"<[^>]+>", "", s)


def jsonld():
    ca, cb, ma, mb, cheaper = totals()
    g = [
        {"@type": "TechArticle", "@id": URL + "#article", "headline": DATA["title"], "description": DATA["description"],
         "datePublished": DATA["published"], "dateModified": DATA["updated"], "inLanguage": "en", "url": URL,
         "image": URL + "og.png", "author": {"@type": "Person", "name": "mikamika06", "url": "https://github.com/mikamika06"},
         "about": [{"@type": "SoftwareApplication", "name": "Claude Opus 5.6", "applicationCategory": "Large language model"},
                   {"@type": "SoftwareApplication", "name": "Claude Opus 5.5", "applicationCategory": "Large language model"}]},
        {"@type": "Dataset", "name": "Opus 5.6 vs Opus 5.5: paired runs with real tools", "description": DATA["dataset_description"],
         "url": URL, "distribution": {"@type": "DataDownload", "encodingFormat": "application/json", "contentUrl": URL + "pairs.json"},
         "creator": {"@type": "Person", "name": "mikamika06"}, "temporalCoverage": "2026-12-23",
         "variableMeasured": ["wall-clock time", "model time", "cost in USD", "tool calls", "output tokens"]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q["q"], "acceptedAnswer": {"@type": "Answer", "text": strip(q["a_html"])}} for q in DATA["faq"]]},
    ]
    return json.dumps({"@context": "https://schema.org", "@graph": g}, ensure_ascii=False, separators=(",", ":"))


FAVICON = ("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#040907'/>"
           "<path d='M16 5v22' stroke='#86d9b0' stroke-width='2.4'/><circle cx='16' cy='16' r='5' fill='none' stroke='#e8ede8' stroke-width='2'/></svg>\n")
INDEXNOW_KEY = "f9cdde74790528e2bd5bb389225d287d"


def mincss():
    c = (ROOT / "tools" / "site.css").read_text()
    c = re.sub(r"/\*.*?\*/", "", c, flags=re.S)
    c = re.sub(r"\s+", " ", c)
    c = re.sub(r"\s*([{}:;,>])\s*", r"\1", c)
    return c.replace(";}", "}").strip()


def notfound():
    home = "/opus-5-6-vs-5-5/"
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found: Opus 5.6 vs 5.5</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#040907">
<link rel="icon" href="{home}favicon.svg" type="image/svg+xml">
<style>{mincss()}.nf{{min-height:100vh;display:flex;flex-direction:column;justify-content:center;gap:18px}}.nf p{{color:var(--mut);max-width:46ch}}.nf .links{{display:flex;gap:22px;flex-wrap:wrap}}</style>
<script data-goatcounter="https://mikamika06.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</head>
<body>
<div class="beam" aria-hidden="true"></div>
<main class="wrap nf">
<p class="kicker">404 \u00b7 opus 5.6 vs 5.5</p>
<h1>This page does not exist</h1>
<p>The comparison of Opus 5.6 and Opus 5.5 on the same sentences, with games you can play and every number measured, is on the home page.</p>
<div class="links"><a class="btn" href="{home}">Open the comparison</a><a href="{home}#faq">FAQ</a><a href="https://github.com/apps-for-ai-agents/opus-5-6-vs-5-5">The repository</a></div>
</main>
</body>
</html>
'''


def page():
    css = mincss()
    pairs = "".join(pair_html(i + 1, p) for i, p in enumerate(DATA["pairs"]))
    ca, cb, ma, mb, cheaper = totals()
    n = len(DATA["pairs"])
    facts = "".join(f"<div><b>{E(v)}</b><span>{E(k)}</span></div>" for v, k in DATA["facts"])
    hero = DATA["hero"]
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(DATA["title"])}</title>
<meta name="description" content="{E(DATA["description"])}">
<link rel="canonical" href="{URL}">
<meta name="theme-color" content="#040907">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Opus 5.6 vs 5.5">
<meta property="og:title" content="{E(DATA["og_title"])}">
<meta property="og:description" content="{E(DATA["description"])}">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="{URL}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{E(DATA["og_alt"])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{E(DATA["og_title"])}">
<meta name="twitter:description" content="{E(DATA["description"])}">
<meta name="twitter:image" content="{URL}og.png">
<meta name="twitter:image:alt" content="{E(DATA["og_alt"])}">
<link rel="icon" href="/opus-5-6-vs-5-5/favicon.svg" type="image/svg+xml">
<link rel="preload" as="image" href="{E(hero["img"])}" fetchpriority="high">
<style>{css}</style>
<script>document.documentElement.classList.add("js")</script>
<script type="application/ld+json">{jsonld()}</script>
<script data-goatcounter="https://mikamika06.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</head>
<body>
<div class="beam" aria-hidden="true"></div>
<header class="wrap"><nav class="top" aria-label="Main"><a class="mark" href="./">opus 5.6 vs 5.5</a><a href="#pairs">Pairs</a><a class="opt" href="#method">Method</a><a href="#faq">FAQ</a></nav></header>
<main>
<section class="wrap hero">
<div><h1>Opus 5.6 vs Opus&nbsp;5.5 <span>on the same sentence, with real tools</span></h1>
<p class="lede">{DATA["lede_html"]}</p>
<a class="btn" href="#pairs">Compare {n} pairs</a><a class="ghost" href="#method">How it was measured</a></div>
<figure class="hero-art"><img src="{E(hero["img"])}" width="{hero["w"]}" height="{hero["h"]}" alt="{E(hero["alt"])}" fetchpriority="high" decoding="async"><figcaption>{E(hero["caption"])}</figcaption></figure>
</section>
<div class="wrap"><div class="facts">{facts}</div></div>
<section class="wrap sec rv" id="pairs" aria-labelledby="h-pairs"><p class="kicker">At a glance</p><h2 id="h-pairs">{n} sentences, two models, the same tool each time</h2>
<p class="intro">{DATA["glance_html"]}</p>
<div class="tbl"><table><thead><tr><th>Task</th><th>Tool</th><th>Model time</th><th>Cost</th><th>Tool calls</th><th>What changed</th></tr></thead><tbody>{summary_rows()}</tbody></table></div></section>
<div class="wrap">{pairs}</div>
<section class="wrap sec method rv" id="method" aria-labelledby="h-method"><p class="kicker">Method</p><h2 id="h-method">How each pair was run</h2>{DATA["method_html"]}</section>
<section class="wrap sec faq rv" id="faq" aria-labelledby="h-faq"><p class="kicker">FAQ</p><h2 id="h-faq">Opus 5.6 vs 5.5: what people ask</h2>{faq_html()}</section>
</main>
<footer><div class="wrap"><span>{DATA["footer_html"]}</span><span>Measured {E(DATA["measured"])} \u00b7 <a href="pairs.json">pairs.json</a> \u00b7 <a href="llms.txt">llms.txt</a></span></div></footer>
<script src="assets/site.js" defer></script>
</body>
</html>
'''


def llms():
    ca, cb, ma, mb, cheaper = totals()
    lines = [f"# {DATA['title']}", "", f"> {strip(DATA['lede_html'])}", "", DATA["dataset_description"], "",
             "## Pairs", ""]
    for p in DATA["pairs"]:
        a, b = p["runs"]["a"], p["runs"]["b"]
        lines.append(f"- [{p['title']}]({URL}#{p['id']}) ({DATA['tools'][p['tool']]['name']}): \"{p['sentence']}\" "
                     f"Opus 5.5: {fmt_t(a['wall_s'])} total, {fmt_t(a['api_s'])} model time, {fmt_c(a['cost'])}, {a['calls']} tool calls; {a['made']} "
                     f"Opus 5.6: {fmt_t(b['wall_s'])} total, {fmt_t(b['api_s'])} model time, {fmt_c(b['cost'])}, {b['calls']} tool calls; {b['made']}")
    lines += ["", "## FAQ", ""]
    for q in DATA["faq"]:
        lines.append(f"- {q['q']} {strip(q['a_html'])}")
    lines += ["", "## Data", "", f"- [pairs.json]({URL}pairs.json): every measured number on this page", ""]
    return "\n".join(lines)


def readme():
    ca, cb, ma, mb, cheaper = totals()
    n = len(DATA["pairs"])
    rows = []
    for p in DATA["pairs"]:
        a, b = p["runs"]["a"], p["runs"]["b"]
        rows.append(f"| [{p['short']}]({URL}#{p['id']}) | {DATA['tools'][p['tool']]['name']} | {fmt_t(a['api_s'])}, {fmt_c(a['cost'])}, {a['calls']} calls "
                    f"| {fmt_t(b['api_s'])}, {fmt_c(b['cost'])}, {b['calls']} calls | {ratio(b['cost'], a['cost'])} | {p['one_line']} |")
    rows.append(f"| **All {n}** | | **{ma / 60:.1f} min, {fmt_c(ca)}, {sum(p['runs']['a']['calls'] for p in DATA['pairs'])} calls** "
                f"| **{mb / 60:.1f} min, {fmt_c(cb)}, {sum(p['runs']['b']['calls'] for p in DATA['pairs'])} calls** | **{ratio(cb, ca)}** | 5.6 was cheaper in {cheaper} of {n} |")
    r = DATA["readme"]
    return "\n".join([
        f"# {DATA['readme_title']}", "",
        f"**{r['headline']}**", "",
        f"![{r['img_alt']}]({r['img']})", "",
        f"[**Open the side-by-side page**]({URL}): drag the sliders, play both versions of each game, hear both tracks and walk around both towns.", "",
        "| Task | Tool | Opus 5.5 | Opus 5.6 | Cost ratio | What changed |",
        "|---|---|---|---|---|---|",
        *rows, "",
        r["under_table"], "",
        "## How each pair was run", "",
        r["method"], "",
        "## Run one yourself", "",
        r["rerun"], "",
        "```sh", DATA["pairs"][0]["cmd"], "```", "",
        "## What is in this repository", "",
        r["files"], "",
        r["footer"], ""])


def main():
    (SITE / "index.html").write_text(page())
    (SITE / "llms.txt").write_text(llms())
    (SITE / "pairs.json").write_text(json.dumps({"measured": DATA["measured"], "tools": DATA["tools"], "pairs": [
        {k: v for k, v in p.items() if k in ("id", "tool", "title", "sentence", "runs", "one_line", "cmd")} for p in DATA["pairs"]]}, indent=1, ensure_ascii=False))
    (SITE / "404.html").write_text(notfound())
    (SITE / "favicon.svg").write_text(FAVICON)
    (SITE / f"{INDEXNOW_KEY}.txt").write_text(INDEXNOW_KEY + "\n")
    (SITE / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>{URL}</loc><lastmod>{DATA["updated"]}</lastmod></url>\n</urlset>\n')
    (SITE / ".nojekyll").write_text("")
    (ROOT / "README.md").write_text(readme())


main()
