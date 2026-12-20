# content-automation

A fully automated, zero-cost pipeline that researches, writes, voices, animates and publishes animated history Shorts to three YouTube channels, twice a day each, with no human in the loop.

| Channel | Format | Language |
|---|---|---|
| [History Got Worse](https://www.youtube.com/@HistoryGotWorse) | Funny true history: "True stories. Terrible decisions." | English |
| [History Rerolled](https://www.youtube.com/@HistoryRerolledShorts) | Real turning point, then a plausible alternate timeline | English |
| [La Historia Salió Mal](https://www.youtube.com/@LaHistoriaSalioMal) | Automatic Spanish dub of History Got Worse | Spanish |

Everything is generated in code: no stock footage, no paid APIs, no image or video models. Each frame is drawn procedurally on a 2D canvas, and voices come from open-weight TTS running on free CI runners.

## How it works

```mermaid
flowchart LR
    A[Scheduled Claude Code agent<br/>cloud, 2x a day per channel] -->|research, fact-check,<br/>script| B[episodes/ep.json]
    B -->|push to claude/ branch| C[voice.yml<br/>Qwen3-TTS + faster-whisper]
    C -->|voice/ep.wav + word timings| A
    A -->|animate src/ep.js,<br/>review frames| D[publish/ep.json]
    D --> E[publish.yml<br/>render, mix, QA gate]
    E -->|YouTube Data API,<br/>scheduled release| F[(YouTube)]
    E -->|merge| G[main]
    B -.->|translate| H[episodes/ep_es.json]
    H -->|voice.yml then publish.yml,<br/>no agent needed| F
```

1. **Write.** A scheduled Claude Code agent picks a story, verifies it against at least two independent sources, and writes a 14–17 line script with a hook, cast lines and a punchline (`episodes/<ep>.json`), plus title and description.
2. **Voice.** `voice.yml` clones the channel's narrator and character voices with Qwen3-TTS (0.6B, CPU), then aligns every word with faster-whisper. That produces line cues and word timestamps the animation cuts on.
3. **Animate.** The agent writes `src/<ep>.js`: shots keyed to spoken words (`w('line','word')`), drawn with a small toon library (characters, mouths driven by voice amplitude, props, cameras). It renders contact sheets and reviews its own frames before publishing.
4. **Render, check, publish.** `publish.yml` renders 1080x1920 at 60 fps (node canvas piped into ffmpeg) and synthesises music and sound effects in numpy. It masters to -14 LUFS, then runs a QA gate: resolution, length, A/V sync, loudness, black frames, and a Whisper transcript that must match at least 85% of the script. Only then does it upload, scheduled for the channel's next slot.
5. **Dub.** For the Spanish channel, the agent only translates: spoken lines, plus a `ui` map of every on-screen string (dumped with `DUB_DUMP=1`). The renderer swaps text at the canvas level, fitting each string to the original's width. It retimes word-anchored cuts proportionally onto the new voice track, so one animation serves every language.

## Repository layout

```
CLAUDE.md            instructions the scheduled agents follow (the "spec" for an episode)
channels.json        channels: id, login secret, narrator, posting hours and time zones
episodes/            scripts (.json), descriptions (.md), upload metadata (.meta.json)
src/
  lib.js  kit.js     renderer, timing, captions, dub text swapping
  toon.js  rr.js     character rig and drawing helpers, alternate-timeline look
  <ep>.js            one animation per episode
  voices_cloud.py    Qwen3-TTS voice cloning (CI)
  voice.py           word alignment with faster-whisper
  mix.py             music and SFX synthesis, ducking, loudness mastering
  check.py           QA gate before upload
  slot.py            next free posting slot per channel
  yt.py  publish.py  YouTube Data API uploader, locked to the channel it is signed in to
voice/cast/          reference clips for the designed voices (en, es/)
publish/ published/  release queue and upload receipts
site/                uploader web app, privacy policy and terms (Netlify)
.github/workflows/   voice.yml, publish.yml
```

## Running locally

```bash
npm ci
python -m venv .venv && .venv/bin/pip install -r requirements.txt

STILLS=0.5,2,3.5 node src/moon.js          # contact sheet -> out/moon_sheet.png
node src/moon.js && .venv/bin/python src/mix.py moon && .venv/bin/python src/check.py moon
DUB=es node src/moon.js                     # Spanish version of the same animation
DUB_DUMP=1 node src/moon.js                 # list on-screen strings for translation
python3 src/slot.py hgw                     # next posting slot (UTC)
```

Uploading needs a Google OAuth client in `secrets/` and a signed-in channel (`CH=hgw .venv/bin/python src/yt.py login`). In CI, the login tokens live only in GitHub Actions secrets (`YT_TOKEN`, `YT_TOKEN_RR`, `YT_TOKEN_ES`).

## Design choices

- **Code-drawn animation** keeps each episode deterministic and reviewable as a diff, at no cost per video.
- **Agent writes, CI executes.** The agent never holds upload credentials and can't edit workflows or checks. CI uploads only what passes the QA gate.
- **Accuracy rules.** Every fact is checked on two sources. Disputed details are marked as such in the narration and description. Descriptions say that dialogue is dramatized and that narration and animation are made with the help of AI.
- **Quota-aware.** Posting slots are research-based peak hours in each audience's time zone. Uploads stay within YouTube's default daily API quota.

## Credits

[Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) · [faster-whisper](https://github.com/SYSTRAN/faster-whisper) · [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) · [FFmpeg](https://ffmpeg.org) · [Poppins](https://fonts.google.com/specimen/Poppins) (SIL OFL) · [Claude Code](https://claude.com/claude-code)

© All rights reserved. The code is public to read; the channels, characters and episodes are not licensed for reuse.
