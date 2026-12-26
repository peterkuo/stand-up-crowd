# Stand Up Crowd

[Open Stand Up Crowd](https://peterkuo.github.io/stand-up-crowd/) · [More free offline tools](https://peterkuo.github.io/webApps/)

**Stand Up Crowd** (`v002 · Beta`) is a 100% offline, projector-ready oversized cue-card host tool for 5-minute crowd icebreakers — built for orientations, clubs, banquets, friend dinners, and multi-generational family gatherings. Zero accounts, zero guest phones, zero internet required.

## Key features

- **3-second setup:** Pick an event deck (**All Mixed**, **Icebreaker**, **Banquet & Work**, **Friends Dinner**, **All Ages Family** — 112 zero-awkwardness prompts per language across Traditional Chinese and English, plus **Custom Deck** pasted locally in **?**).
- **Two modes:**
  - **Last Standing (Elimination):** Everyone starts standing. Flip high-contrast cards, tap **−5 / −1 / +1** or click the big survivor counter to track remaining guests with Undo, and trigger a **Showdown** finale card when 1–5 finalists remain.
  - **Stand-Up Bingo:** Nobody gets eliminated — guests stand up for +1 point whenever a card matches them, with optional 2× Showdown cards.
- **Projector-grade clarity:** High-contrast broadsheet card design with both **Day Stage** and **Dark Stage** themes, tabular non-jittering numbers, and automatic font scaling for large halls.
- **Live host rhythm:** WebAudio-synthesized snare rolls, chimes, showdown chords, and victory applause (zero external audio files). Hit **Skip** to quietly replace an awkward prompt without recording it in the **History** drawer.
- **Keyboard & presenter clicker shortcuts:** `Space / Enter / → / PgDn` flip next (`Enter` starts on setup) · `← / PgUp` previous card · `S` quiet skip · `↑ / ↓` or `+ / −` survivor count · `F` showdown card · `H` history drawer · `M` mute · `Esc` close.

## Privacy & offline use

- All custom prompts and preferences stay solely in your browser’s `localStorage`. Shared recaps contain only mode, deck label, and numeric counts — never custom prompt text.
- On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/stand-up-crowd/` with a fixed title and random cache buster, excluding query strings, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.
- Use **?** → **Download offline HTML** (or `Ctrl+S` / `⌘S`) to save a single portable HTML file. Installed Home Screen apps update only when you tap **Check for updates and install**; browser tabs check on launch.

## Languages

Full prompt decks are curated in **English** (`en`) and **Traditional Chinese** (`zh-TW`). Shell chrome, controls, update notices, and public directory labels cover all 18 languages (with automatic fallback to English when a browser’s primary language is unsupported).

## Development

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

After release verification, `node tools/publish.mjs` verifies the preview version, archives prior releases, runs tests, and pushes to `main`.

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
