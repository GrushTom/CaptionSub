# CaptionSub

By **GrushTom**. The livesub desktop application with caption styling and a transparent OBS output adapted from CaptionDuo.

[Download the latest release](https://github.com/GrushTom/CaptionSub/releases/latest)

## Quick start

Run `release/CaptionSub-Setup-0.5.6.exe` on Windows x64, or keep the entire `release/win-unpacked` directory and launch `CaptionSub.exe`.

1. Select Qwen (small, local) in Settings → Backends: **Qwen3-ASR 0.6B**. CaptionSub reuses the livesub model cache without downloading another copy.
2. Select microphone or system audio and Start. In Settings → Session, check the languages you want to caption. The monitor and pop-out show live drafts, and only segments that pass the language check enter translation and history. Under OBS language filter output, the default shows only checked captions. The live option shows drafts as text arrives and withdraws rejected segments. Leave the language list empty to use the Source language setting, which defaults to automatic detection. Choose the None translation backend for transcription only. Local translation requires language models, and cloud translation requires API credentials.
3. Open Settings → Caption style / OBS. Choose Classic mode for text designs or Bubble mode for speech bubbles and illustrated panels. Pick a preset, then adjust separate main and translation fonts, search installed fonts, change sizes, colors, stroke, background, line order, visibility, position, width, lines, history and hide delay, or add custom CSS. Changes save automatically and apply to the main window, pop-out and OBS.
4. Copy the OBS URL into an OBS Browser source at 1920 × 1080. The background is transparent. Reopening the source restores the current snapshot; dropped connections reconnect automatically.
5. Keep CaptionSub running. Stop or Clear removes the OBS captions. The latest started recognition session owns the OBS output.

Desktop settings live in `%APPDATA%/captionsub-desktop`. `captionsub-overlay.json` stores styles and the read-only output token; `desktop.json` stores the port. If another program occupies the saved port, copy the new OBS URL. The output token cannot control recognition, model downloads or API settings.

The supplied local Qwen model is already present in the standard livesub cache. To use another directory, set `QWEN_ASR_MODEL_DIR_SMALL` in the desktop settings folder's `.env` and restart the server. Qwen 1.7B, existing cloud backends and Voxtral configuration remain available; CaptionDuo's sherpa engine is not included.

## Development

Node.js >=22.15. Run `npm install`, then `npm run desktop` (desktop) or `npm start` (browser). Build a Windows installer with `npm run desktop:dist -- --win --x64`.

Validate with `npm run typecheck`, `node scripts/check-i18n.mjs`, `npm run build`, and `node scripts/check-overlay.mjs`.

The original `LIVESUB_*` environment variables and config formats remain compatible. Existing model caches are unchanged. Original licenses are retained: see [third-party notices](THIRD_PARTY_NOTICES.md).
