# G-Shock Sync — two builds, one afternoon

Two implementations of a browser-based BLE companion app for Casio G-Shock watches, built side by side to compare a mainstream-LLM orchestrated build vs. a small self-hosted model (JCC, deepseek-v4.1-flash on home hardware).

## JC build (`jc-build/`)
Based on [izivkov/gshock-smart-sync-webapp](https://github.com/izivkov/gshock-smart-sync-webapp) (MIT). Upstream repo was missing its vite config and a `Utils` module — both reconstructed here. Full Casio protocol stack: model detection, time sync, alarms, reminders, settings, battery. React + Material Design.

## JCC build (`jcc-build/`)
Single 153-line HTML file written from scratch by a small self-hosted model. Connect + service discovery + battery read + generic time write. Notable failure mode: on first attempt the model burned its entire output budget on CSS and shipped a UI shell calling functions that didn't exist; it only completes code when the task is chunked into ~40-line pieces.

## Screenshots
`shots/comparison.png` — top: JC build, bottom: JCC build.

## Status
Neither has been tested against a physical watch yet. Web Bluetooth requires a secure context — serve over HTTPS or localhost.

Built Nov 26 2026 for the JC Dream group chat.
