# Menu-bar gallery

Each mark is drawn by the app’s tray-icon code. The sheet shows a green diamond when clones are clean and a gray diamond when repository work remains, on dark and light menu bars. Sample labels are fictional. The capture entry point does not start the production backend and blocks network requests.

## Regenerate only menu-bar previews

```bash
npm install
npm run build:electron
npx electron scripts/menu-screenshots.cjs
```

Run on macOS for the same renderer/font environment. `scripts/screenshots/menu.cjs` defines examples and calls production drawing functions; `menu-board.cjs` supplies presentation labels and backdrops. `docs/screenshots/menu-manifest.json` records the generated image dimensions. The regular full screenshot command also includes these menu previews.

## Menu Bar

Actual Repoes Sweep menu-bar marks: green diamond when clean, gray diamond when repository work remains.

![Actual Repoes Sweep menu-bar marks: green diamond when clean, gray diamond when repository work remains.](screenshots/menu-bar.png)
