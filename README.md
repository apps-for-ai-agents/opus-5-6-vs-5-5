# Opus 5.6 vs Opus 5.5: the same sentence, the same tool

**Given the same sentence and the same tool eight times, Opus 5.6 added design of its own in seven pairs and cost 1.12× as much as Opus 5.5 overall, from 0.58× to 2.2× per task.**

![The same kart racing sentence given to Opus 5.5 and Opus 5.6 with Playset: 5.5 used the engine's preset oval, 5.6 drew its own circuit around a volcano](site/media/readme-kart.jpg)

[**Open the side-by-side page**](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/): drag the sliders, play both versions of each game, hear both tracks and walk around both towns.

| Task | Tool | Opus 5.5 | Opus 5.6 | Cost ratio | What changed |
|---|---|---|---|---|---|
| [Kart racer](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/#kart) | Playset | 30 s, $0.25, 14 calls | 1 min 2 s, $0.56, 35 calls | 2.24× | 5.6 drew its own circuit around a volcano; 5.5 used the preset oval. |
| [Twin-stick shooter](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/#skeleton) | Playset | 3 min 4 s, $1.25, 58 calls | 1 min 48 s, $0.72, 43 calls | 0.58× | 5.6 added a banner to defend, three enemy types and a boss, and cost less. |
| [Bunny bop](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/#bunny) | Playset | 1 min 10 s, $0.45, 26 calls | 1 min 30 s, $0.58, 42 calls | 1.30× | 5.6 added golden bunnies that replant carrots and a streak; it cost 1.3×. |
| [Jazz night poster](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/#jazz) | Affiche | 24 s, $0.26, 6 calls | 1 min 12 s, $0.47, 9 calls | 1.81× | 5.6 drew an olive-and-record image; 5.5 used the saxophone clip art. |
| [Voxel town](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/#town) | voxyard | 3 min 56 s, $1.18, 30 calls | 4 min, $1.29, 40 calls | 1.10× | About the same cost; 5.6 joined the bridge to the town and walked it to check every door. |
| [Lo-fi beat](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/#lofi) | earful | 50 s, $0.29, 4 calls | 1 min 7 s, $0.40, 4 calls | 1.37× | Both land in the range of lo-fi records on 6 of 6 measures; 5.6 cost more. |
| [Banking app screen](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/#kestrel) | Underpaint | 49 s, $0.30, 6 calls | 1 min 27 s, $0.61, 13 calls | 1.99× | 5.6 took its accent colour and card art from the kestrel; it cost 2×. |
| [Platformer level](https://apps-for-ai-agents.github.io/opus-5-6-vs-5-5/#tower) | Ledge | 1 min 35 s, $0.39, 8 calls | 52 s, $0.26, 6 calls | 0.67× | 5.6 made five storeys with an enemy and proved all 9 coins, for less. |
| **All 8** | | **12.3 min, $4.37, 152 calls** | **13.0 min, $4.88, 192 calls** | **1.12×** | 5.6 was cheaper in 2 of 8 |

Times are model time, the time spent waiting on the model. Costs are what Claude Code reports for each session. One run per model per sentence, on 23 December 2026; the page gives total time too, with what each model made.

## How each pair was run

Each sentence went to `claude -p` (Claude Code 2.1.357) once with `--model claude-opus-5-5` and once with `--model claude-opus-5-6`, at the default effort, in a new empty folder with only the tool's MCP server: no built-in tools, settings, memory, skills or CLAUDE.md. Both sides of a pair used the same build of the tool. Every number comes from the `result` line of the session's stream-json transcript. No run was retried for this page. For the kart, shooter, bunny and poster pairs the 5.5 side is a run that already existed and the 5.6 side is its first attempt; the 5.5 shooter is the one Playset's gallery shows, picked from several earlier runs, which favours 5.5.

## Run one yourself

Every pair on the page has its command. In an empty folder, with the tool on your PATH, run it as is for Opus 5.6 and with `claude-opus-5-5` for Opus 5.5. The tools: [voxyard](https://github.com/apps-for-ai-agents/voxyard) (Minecraft-like voxel world), [earful](https://github.com/apps-for-ai-agents/earful) (Ableton-like DAW), [Affiche](https://github.com/apps-for-ai-agents/affiche) (Canva-like posters); Playset (Unity-like 3D games), Underpaint (Figma-like app screens) and Ledge (Godot-like 2D levels) are not released yet.

```sh
CLAUDE_CODE_DISABLE_CLAUDE_MDS=1 claude -p "Use playset to make a kart racing game on a tropical island where I race five rivals over three laps, then export it as a web page." --model claude-opus-5-6 --tools "" --allowedTools mcp__playset --strict-mcp-config --mcp-config '{"mcpServers":{"playset":{"command":"playset","args":["mcp"]}}}' --setting-sources ""
```

## What is in this repository

- `data/pairs.json`: every number on the page and where it came from.
- `pairs/<pair>/opus-5-5/` and `pairs/<pair>/opus-5-6/`: each session's transcript as Markdown and what it made (game source, level, track, screen, poster file).
- `site/`: the page, served by GitHub Pages; `tools/build.py` writes it and this README from `data/pairs.json`.

Independent measurements; not affiliated with Anthropic.
