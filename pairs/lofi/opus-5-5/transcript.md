# A one-minute lo-fi beat: Opus 5.5

**Prompt:** Make a 1-minute lo-fi hip-hop beat for late-night studying: dusty drums, a warm Rhodes, upright bass and a lazy melody.

Model `claude-opus-5-5`, Claude Code 2.1.357. Total 77.1 s, model time 49.8 s, cost $0.290, 4 tool calls, 5617 output tokens.

Tool calls: track_format 1, new_track 1, check_track 1, render_track 1

### 1. `track_format`

```json
{}
```

Result:

```
# earful track format and production guide

A track is plain text, one statement per line. `#` or `//` starts a comment. Indentation is only for reading.
Run `earful check song.track` after every edit and fix what it reports. `earful params` lists every parameter.
For a genre, read a finished example first: `earful new --style lofi|house|synthwave|ambient|dnb|pop|trap`
(MCP: `new_track`). Learn its moves, then write your own key, tempo, chords and melody (see "Genre recipe cards").

## Song settings

'''
title "Your Title"
tempo 96             # BPM, 20..400; take it from the request or the genre card
time 4/4             # 3/4, 6/8, 7/8 ...
key F# dorian        # any tonic with: major, minor, dorian, phrygian, lydian, mixolydian, locrian,
                     # harmonic-minor, melodic-minor, pentatonic, minor-pentatonic, blues, chromatic
target -14 LUFS      # loudness the check aims for (default -14)
length 24 bars       # optional: or 1:30 or 90s; checked against the arrangement
swing 56%            # optional: 50% is straight, 66% is triplet swing (offbeat 16ths)
samplerate 48000     # or 44100
'''

## Tracks, instruments, effects

'''
bus space: reverb type=hall decay=3        # a shared effect; tracks send to it
track drums: drums kit=lofi hat.level=-3
track bass: sampler sound=upright
  fx sidechain from=kick amount=0.4
track keys: sampler sound=epiano width=1.3 send.space=0.3
track pad: wavetable table=warm voices=5 lfo.target=position lfo.rate=2/1 send.space=0.5
track lead: subtractive wave=saw cutoff=1800 vibrato=12
  fx delay time=3/16 feedback=0.3 mix=0.2
master tilt=1.5                             # mastered to the target by default
'''
This block only shows the syntax. Sound choices per genre are in the recipe cards and the `new --style` examples.

- `track NAME: INSTRUMENT name=value ...`. Instruments: `sampler` (recorded), `drums`, `subtractive`, `fm`, `wavetable`.
- **Recorded sounds.** `sampler sound=` piano, epiano (Wurlitzer), fmpiano (DX-style), vibes, strings, bass (electric,
  fingered), upright, guitar (nylon). `drums kit=` acoustic, brushes, lofi, house (909), 80s (Linn), trap (808), break,
  perc, or synth. Each pack (0.3-8 MB) downloads once on first use; `earful sounds install all` fetches them ahead.
  `sampler file=hit.wav root=C4` plays your own WAV. Recorded sounds are what make a track sound produced: use them for
  drums, piano, keys, strings and bass, and synths for pads, leads, arps, reese and 808 basses.
- Every track t… [15466 more characters]
```

### 2. `new_track`

```json
{
 "style": "lofi"
}
```

Result:

```
{"style":"lofi","summary":"lo-fi hip-hop, 78 BPM, Eb major: swung boom-bap, ii-V-I ninth chords on a wobbly e-piano, soft bell melody","track":"title \"Window Seat\"\ntempo 78\ntime 4/4\nkey Eb major\ntarget -14 LUFS\nswing 60%\n\nbus space: reverb type=room size=0.5 decay=1.4 highcut=7k\ntrack drums: drums kit=lofi hat.level=-4 hat.pan=0.25 rim.pan=-0.2 rim.level=-3 shaker.level=-10 shaker.pan=-0.4 gain=1\n  fx drive amount=0.25 mix=0.5\n  fx compressor threshold=-14 ratio=3 attack=0.01 release=0.12\ntrack bass: sampler sound=upright release=0.2 gain=3\n  fx sidechain from=kick amount=0.3 release=0.12\ntrack keys: sampler sound=epiano release=0.6 lfo.target=pan lfo.rate=1/4 lfo.depth=0.3 lfo2.target=pitch lfo2.rate=0.45 lfo2.depth=0.012 gain=0 width=1.3 send.space=0.3\n  fx eq lowcut=150\n  fx delay time=1/4. feedback=0.2 mix=0.12 pingpong=1\ntrack dust: subtractive wave=sine noise=1 filter=highpass cutoff=1200 resonance=0 attack=0.5 sustain=1 release=1 lfo.target=gain lfo.rate=1/16 lfo.shape=random lfo.depth=0.5 gain=-10 width=1.3\n  fx eq highcut=5k\ntrack lead: fm ratio=4 index=2.2 mod.decay=0.35 mod.sustain=0.05 attack=0.002 decay=1.2 sustain=0.15 release=0.6 vibrato=10 vibrato.rate=4.5 lfo.target=pitch lfo.rate=0.45 lfo.depth=0.015 gain=1 pan=0.2 send.space=0.35\n  fx delay time=3/16 feedback=0.35 mix=0.22 pingpong=1\n\nmaster tilt=-1.5 glue=0.6\n\npattern boombap\n  kick  X... ...x ..x. ....\n  snare .... X... .... X..3\n  hat   7.4. 7.4. 7.4. 7.5.\n  rim   .... .... ...3 ....\n\npattern boombap_b\n  kick  X... ...x ..x. .x..\n  snare .... X..3 .... X...\n  hat   7.4. 7.4. 7.4. 7.47\n  rim   ..3. .... ...3 ....\n  shaker .... .... .... ..33\n\npattern ghost\n  hat   5.3. 5.3. 5.3. 5.3.\n  rim   .... 4... .... 4...\n\npattern chords\n  Ab3+C4+Eb4+G4/2 r/8 Ab3+C4+Eb4+G4/8@0.55 r/4\n  Ab3+C4+D4+G4/4. Ab3+C4+D4+G4/8@0.6 r/4 r/8 Ab3+C4+D4+G4/8@0.5\n  G3+Bb3+D4+F4/2 r/8 G3+Bb3+D4+F4/8@0.55 r/4\n  G3+Bb3+D4+Eb4/4. G3+Bb3+D4+Eb4/8@0.6 r/8 G3+Bb3+D4+Eb4/8@0.5 r/4\n\npattern bassline\n  F2/4. r/8 r/4 C2/8 Eb2/8\n  Bb1/4. r/8 r/4 F2/8 Ab2/8\n  Eb2/4. r/8 r/4 Bb1/8 D2/8\n  C2/4. r/8 r/4 G1/8 Bb1/8\n\npattern melody\n  r/4 C5/8 Eb5/8 G5/4. F5/8 | Eb5/8 D5/8 r/8 C5/8 D5/2\n  r/8 Bb4/8 D5/8 F5/8 G5/4 Bb5/8@0.7 G5/8 | F5/4. Eb5/8 D5/4 r/4\n\npattern melody_b\n  r/4 G5/8 F5/8 Eb5/4. C5/8 | D5/8 C5/8 r/8 Bb4/8 C5/2\n  r/8 Bb4/8 D5/8 Eb5/8 F5/4 G5/8 Bb5/8@0.7 | G5/2 r/2\n\nsection intro 4 bars\n  dust: C2/1\n  keys: chords velocity=0.8\n  drums: ghost\n  automate keys… [745 more characters]
```

### 3. `check_track`

```json
{
 "track": "title \"3AM Margins\"\ntempo 80\ntime 4/4\nkey D minor\ntarget -14 LUFS\nswing 58%\nlength 20 bars\n\nbus space: reverb type=room size=0.55 decay=1.6 highcut=6k\ntrack drums: drums kit=lofi hat.level=-4 hat.pan=0.2 rim.pan=-0.25 rim.level=-3 shaker.level=-9 shaker.pan=-0.35 humanize=0.3 send.space=0.1\n  fx drive amount=0.3 mix=0.5\n  fx eq highcut=9k\n  fx compressor threshold=-14 ratio=3 attack=0.01 release=0.12\ntrack bass: sampler sound=upright release=0.25 gain=3 humanize=0.25\n  fx sidechain from=kick amount=0.3 release=0.12\ntrack keys: sampler sound=epiano release=0.7 lfo.target=pan lfo.rate=1/2 lfo.depth=0.25 lfo2.target=pitch lfo2.rate=0.4 lfo2.depth=0.014 width=1.3 send.space=0.32 humanize=0.25\n  fx eq lowcut=150 highcut=7k\n  fx delay time=1/4. feedback=0.2 mix=0.1 pingpong=1\ntrack dust: subtractive wave=sine noise=1 filter=highpass cutoff=1500 resonance=0 attack=0.5 sustain=1 release=1 lfo.target=gain lfo.rate=1/16 lfo.shape=random lfo.depth=0.5 gain=-11 width=1.2\n  fx eq highcut=5k\ntrack lead: sampler sound=vibes release=0.8 vibrato=12 vibrato.rate=4.2 lfo.target=pitch lfo.rate=0.35 lfo.depth=0.012 gain=-1 pan=0.15 send.space=0.38 humanize=0.3\n  fx eq lowcut=250\n  fx delay time=3/16 feedback=0.33 mix=0.2 pingpong=1\n\nmaster tilt=-1.5 glue=0.6\n\npattern dusty\n  kick  X... ...x ..x. ....\n  snare .... X... .... X..3\n  hat   7.4. 7.4. 7.4. 7.5.\n  rim   .... .... ...3 ....\n\npattern dusty_b\n  kick  X... ...x ..x. .x..\n  snare .... X..3 .... X...\n  hat   7.4. 7.4. 7.4. 7.47\n  rim   ..3. .... ...3 ....\n  shaker .... .... .... ..33\n\npattern ghost\n  hat   5.3. 5.3. 5.3. 5.3.\n  rim   .... 4... .... 4...\n\npattern chords\n  F3+A3+C4+E4/2 r/8 F3+A3+C4+E4/8@0.55 r/4\n  Bb3+D4+F4+A4/4. Bb3+D4+F4+A4/8@0.6 r/4 r/8 Bb3+D4+F4+A4/8@0.5\n  A3+C4+D4+F4/2 r/8 A3+C4+D4+F4/8@0.55 r/4\n  G3+A3+C4+E4/4. G3+A3+C4+E4/8@0.6 r/8 G3+A3+C4+E4/8@0.5 r/4\n\npattern bassline\n  D2/4. r/8 r/4 A1/8 C2/8\n  G1/4. r/8 r/4 D2/8 F2/8\n  Bb1/4. r/8 r/4 F1/8 A1/8\n  A1/4. r/8 r/4 E2/8 C2/8\n\npattern melody\n  r/4 A4/8 C5/8 E5/4. D5/8 | F5/8 E5/8 r/8 D5/8 A4/2\n  r/8 F4/8 A4/8 C5/8 D5/4 F5/8@0.7 E5/8 | E5/4. D5/8 C5/4 r/4\n\npattern melody_b\n  r/4 E5/8 D5/8 C5/4. A4/8 | D5/8 C5/8 r/8 A4/8 Bb4/2\n  r/8 A4/8 C5/8 D5/8 E5/4 F5/8 A5/8@0.7 | G5/4 E5/8 D5/8 D5/2\n\nsection intro 2 bars\n  dust: C2/1\n  keys: chords velocity=0.75\n  drums: ghost\n  automate keys.cutoff 1800 -> 8000\n\nsection groove 4 bars\n  dust: C2/1\n  drums: dusty dusty dusty dusty_b\n  bass: bassline\n  keys: chords\n\nsection melody 8 bars\n  dust: C2/1\n  drums: dusty dusty dusty dusty_b\n  bass: bassline\n  keys: chords\n  lead: melody melody_b\n\nsection break 2 bars\n  dust: C2/1\n  keys: chords velocity=0.8\n  lead: r/2 A4/8 C5/8 D5/4 | E5/2. r/4\n  automate keys.cutoff 20000 -> 2500\n\nsection outro 4 bars\n  dust: C2/1\n  drums: dusty dusty_b ghost ghost\n  bass: bassline velocity=0.8\n  keys: chords\n  automate keys.cutoff 2500 -> 2500\n  automate master.gain 0 -> -24 bars 3-4\n\narrange intro groove melody break outro\n"
}
```

Result:

```
{"ok":true,"errors":0,"warnings":2,"song":{"title":"3AM Margins","tempo":80,"time":"4/4","key":"D minor","bars":20,"seconds":60,"sample_rate":48000,"sections":[{"name":"intro","bar":1,"bars":2,"time":0},{"name":"groove","bar":3,"bars":4,"time":6},{"name":"melody","bar":7,"bars":8,"time":18},{"name":"break","bar":15,"bars":2,"time":42},{"name":"outro","bar":17,"bars":4,"time":48}]},"loudness":{"integrated_lufs":-14,"target_lufs":-14,"range_lu":4.1,"true_peak_dbtp":-1,"sample_peak_dbfs":-1},"master":{"mastered":true,"pre_lufs":-20.21,"pre_peak_dbfs":-3.69,"gain_db":7.19,"glue_db":1.35,"glue_max_db":4.68,"clip_db":3.28,"limiter_db":0.09,"limiter_max_db":1.53,"ceiling_dbtp":-1,"tone_presence_db":0,"tone_air_db":0,"tone_low_db":-1.2,"tone_width_db":0,"passes":4},"tracks":[{"name":"drums","instrument":"drums","notes":270,"lufs":-22.2,"share":0.421,"peak_dbfs":-7.2,"stereo_correlation":1},{"name":"bass","instrument":"sampler","notes":48,"lufs":-25.7,"share":0.163,"peak_dbfs":-10.5,"stereo_correlation":1},{"name":"keys","instrument":"sampler","notes":200,"lufs":-24.7,"share":0.336,"peak_dbfs":-10.3,"stereo_correlation":0.83},{"name":"dust","instrument":"subtractive","notes":20,"lufs":-36.2,"share":0.029,"peak_dbfs":-26.4,"stereo_correlation":0.96},{"name":"lead","instrument":"sampler","notes":39,"lufs":-30,"share":0.051,"peak_dbfs":-17.6,"stereo_correlation":0.97}],"issues":[{"check":"length","severity":"warning","label":"section intro: keys plays 4 bars of patterns but the section has 2; the rest is cut","message":"section intro: keys plays 4 bars of patterns but the section has 2; the rest is cut","fix":"make section intro 4 bars long, or use a shorter pattern","track":null,"bar":null,"beat":null,"time":null,"end_time":null,"line":66,"value":null,"target":null},{"check":"length","severity":"warning","label":"section break: keys plays 4 bars of patterns but the section has 2; the rest is cut","message":"section break: keys plays 4 bars of patterns but the section has 2; the rest is cut","fix":"make section break 4 bars long, or use a shorter pattern","track":null,"bar":null,"beat":null,"time":null,"end_time":null,"line":85,"value":null,"target":null}]}
```

### 4. `render_track`

```json
{
 "track": "title \"3AM Margins\"\ntempo 80\ntime 4/4\nkey D minor\ntarget -14 LUFS\nswing 58%\nlength 20 bars\n\nbus space: reverb type=room size=0.55 decay=1.6 highcut=6k\ntrack drums: drums kit=lofi hat.level=-4 hat.pan=0.2 rim.pan=-0.25 rim.level=-3 shaker.level=-9 shaker.pan=-0.35 humanize=0.3 send.space=0.1\n  fx drive amount=0.3 mix=0.5\n  fx eq highcut=9k\n  fx compressor threshold=-14 ratio=3 attack=0.01 release=0.12\ntrack bass: sampler sound=upright release=0.25 gain=3 humanize=0.25\n  fx sidechain from=kick amount=0.3 release=0.12\ntrack keys: sampler sound=epiano release=0.7 lfo.target=pan lfo.rate=1/2 lfo.depth=0.25 lfo2.target=pitch lfo2.rate=0.4 lfo2.depth=0.014 width=1.3 send.space=0.32 humanize=0.25\n  fx eq lowcut=150 highcut=7k\n  fx delay time=1/4. feedback=0.2 mix=0.1 pingpong=1\ntrack dust: subtractive wave=sine noise=1 filter=highpass cutoff=1500 resonance=0 attack=0.5 sustain=1 release=1 lfo.target=gain lfo.rate=1/16 lfo.shape=random lfo.depth=0.5 gain=-11 width=1.2\n  fx eq highcut=5k\ntrack lead: sampler sound=vibes release=0.8 vibrato=12 vibrato.rate=4.2 lfo.target=pitch lfo.rate=0.35 lfo.depth=0.012 gain=2 pan=0.15 send.space=0.38 humanize=0.3\n  fx eq lowcut=250\n  fx delay time=3/16 feedback=0.33 mix=0.2 pingpong=1\n\nmaster tilt=-1.5 glue=0.6\n\npattern dusty\n  kick  X... ...x ..x. ....\n  snare .... X... .... X..3\n  hat   7.4. 7.4. 7.4. 7.5.\n  rim   .... .... ...3 ....\n\npattern dusty_b\n  kick  X... ...x ..x. .x..\n  snare .... X..3 .... X...\n  hat   7.4. 7.4. 7.4. 7.47\n  rim   ..3. .... ...3 ....\n  shaker .... .... .... ..33\n\npattern ghost\n  hat   5.3. 5.3. 5.3. 5.3.\n  rim   .... 4... .... 4...\n\npattern chords\n  F3+A3+C4+E4/2 r/8 F3+A3+C4+E4/8@0.55 r/4\n  Bb3+D4+F4+A4/4. Bb3+D4+F4+A4/8@0.6 r/4 r/8 Bb3+D4+F4+A4/8@0.5\n  A3+C4+D4+F4/2 r/8 A3+C4+D4+F4/8@0.55 r/4\n  G3+A3+C4+E4/4. G3+A3+C4+E4/8@0.6 r/8 G3+A3+C4+E4/8@0.5 r/4\n\npattern chords_half\n  F3+A3+C4+E4/2 r/8 F3+A3+C4+E4/8@0.55 r/4\n  Bb3+D4+F4+A4/4. Bb3+D4+F4+A4/8@0.6 r/4 r/8 Bb3+D4+F4+A4/8@0.5\n\npattern bassline\n  D2/4. r/8 r/4 A1/8 C2/8\n  G1/4. r/8 r/4 D2/8 F2/8\n  Bb1/4. r/8 r/4 F1/8 A1/8\n  A1/4. r/8 r/4 E2/8 C2/8\n\npattern melody\n  r/4 A4/8 C5/8 E5/4. D5/8 | F5/8 E5/8 r/8 D5/8 A4/2\n  r/8 F4/8 A4/8 C5/8 D5/4 F5/8@0.7 E5/8 | E5/4. D5/8 C5/4 r/4\n\npattern melody_b\n  r/4 E5/8 D5/8 C5/4. A4/8 | D5/8 C5/8 r/8 A4/8 Bb4/2\n  r/8 A4/8 C5/8 D5/8 E5/4 F5/8 A5/8@0.7 | G5/4 E5/8 D5/8 D5/2\n\nsection intro 2 bars\n  dust: C2/1\n  keys: chords_half velocity=0.75\n  drums: ghost\n  automate keys.cutoff 1800 -> 8000\n\nsection groove 4 bars\n  dust: C2/1\n  drums: dusty dusty dusty dusty_b\n  bass: bassline\n  keys: chords\n\nsection melody 8 bars\n  dust: C2/1\n  drums: dusty dusty dusty dusty_b\n  bass: bassline\n  keys: chords\n  lead: melody melody_b\n\nsection break 2 bars\n  dust: C2/1\n  keys: chords_half velocity=0.8\n  lead: r/2 A4/8 C5/8 D5/4 | E5/2. r/4\n  automate keys.cutoff 20000 -> 2500\n\nsection outro 4 bars\n  dust: C2/1\n  drums: dusty dusty_b ghost ghost\n  bass: bassline velocity=0.8\n  keys: chords\n  automate master.gain 0 -> -24 bars 3-4\n\narrange intro groove melody break outro\n",
 "out": "./3am-margins.wav",
 "midi": "./3am-margins.mid"
}
```

Result:

```
{"ok":true,"errors":0,"warnings":0,"song":{"title":"3AM Margins","tempo":80,"time":"4/4","key":"D minor","bars":20,"seconds":60,"sample_rate":48000,"sections":[{"name":"intro","bar":1,"bars":2,"time":0},{"name":"groove","bar":3,"bars":4,"time":6},{"name":"melody","bar":7,"bars":8,"time":18},{"name":"break","bar":15,"bars":2,"time":42},{"name":"outro","bar":17,"bars":4,"time":48}]},"loudness":{"integrated_lufs":-14,"target_lufs":-14,"range_lu":4.5,"true_peak_dbtp":-1,"sample_peak_dbfs":-1},"master":{"mastered":true,"pre_lufs":-19.95,"pre_peak_dbfs":-3.32,"gain_db":6.78,"glue_db":1.36,"glue_max_db":4.74,"clip_db":3.06,"limiter_db":0.08,"limiter_max_db":1.53,"ceiling_dbtp":-1,"tone_presence_db":0,"tone_air_db":0,"tone_low_db":-0.77,"tone_width_db":0,"passes":4},"tracks":[{"name":"drums","instrument":"drums","notes":270,"lufs":-22.2,"share":0.401,"peak_dbfs":-7.2,"stereo_correlation":1},{"name":"bass","instrument":"sampler","notes":48,"lufs":-25.7,"share":0.155,"peak_dbfs":-10.5,"stereo_correlation":1},{"name":"keys","instrument":"sampler","notes":200,"lufs":-24.7,"share":0.32,"peak_dbfs":-10.3,"stereo_correlation":0.83},{"name":"dust","instrument":"subtractive","notes":20,"lufs":-36.2,"share":0.027,"peak_dbfs":-26.4,"stereo_correlation":0.96},{"name":"lead","instrument":"sampler","notes":39,"lufs":-27.1,"share":0.097,"peak_dbfs":-14.6,"stereo_correlation":0.97}],"issues":[],"wav":"./3am-margins.wav","track_file":"./3am-margins.track","midi":"./3am-margins.mid"}
```

I made a 60-second lo-fi beat called **"3AM Margins"** and saved it in the current folder. The final check found no errors or warnings. It's mastered to −14 LUFS (the usual streaming loudness) with peaks at −1 dBTP, so it won't clip.

**Files**
- `3am-margins.wav`: the audio (24-bit, 48 kHz)
- `3am-margins.mid`: the MIDI, one track per instrument with drums on channel 10
- `3am-margins.track`: the source file, if you want to change anything and render again

**The beat:** 80 BPM in D minor with a 58% swing. The chords loop through Dm9, Gm9, B♭maj9 and Am7.
- **Dusty drums:** a lo-fi kit playing a boom-bap pattern, with kicks a little off the beat, quiet ghost snares, soft and loud hats, and rimshots. It goes through light saturation, a high-frequency cut and a compressor, with a bit of room reverb.
- **Warm Rhodes:** a sampled electric piano. The "Rhodes" is actually earful's `epiano` sound, which the tool describes as a Wurlitzer; it's the closest it has. The chords are played without the root note, with a slow pitch wobble like old tape, slow left-right movement, a ping-pong delay and reverb.
- **Upright bass:** a sampled upright playing the chord roots, with short walking notes leading into each new chord. It dips slightly each time the kick hits.
- **Lazy melody:** soft vibraphone with gentle vibrato, a 3/16 delay and reverb. It enters at 0:18.
- **Vinyl crackle:** a quiet layer of filtered noise running under the whole track.

**Structure**
| Time | Section |
|---|---|
| 0:00–0:06 | Intro: filtered keys over light hats; the filter opens up |
| 0:06–0:18 | Main groove: drums, bass and keys |
| 0:18–0:42 | The groove with the vibraphone melody on top |
| 0:42–0:48 | Break: the drums drop out, the keys close down and a short melody phrase plays |
| 0:48–1:00 | Outro: the groove comes back, then thins out and fades |

To make it loop for longer study sessions, change `arrange` in the `.track` file (for example `arrange intro groove melody*3 break outro`), remove the `length 20 bars` line, and render again.
