# Savora

Zero-waste pantry tracker and recipe matcher. It is a Progressive Web App (PWA): one codebase that installs on iPhone, iPad, Android, Windows and macOS.

## What's in the folder

| File | Purpose |
| --- | --- |
| `index.html` | App shell, ingredient and recipe data, pantry, scanner, feedback |
| `features.js` | Dark mode, My Shelf, shelf life, allergens, recipes, TheMealDB, favorites |
| `calories.js` | Daily calorie counter, food table and week, month and year history |
| `sacora.js` | The chefs (Savora and Savore): sprite animations, welcome screen, guided tour, small reactions |
| `features.css` | Design layer: glass surfaces, toolbar, cards, sheets, tour |
| `manifest.webmanifest` | App name, colors and icons used when installing |
| `sw.js` | Service worker that caches the app files |
| `icons/` | Home-screen, desktop and favicon icons |
| `icons/savora-*.png`, `icons/chef-*.png` | Sprite sheets for Savora and Savore, 4x4 cells of 160 px. The top row of the moody sheet is not used |

## Run it locally

```powershell
python -m http.server 5173 --directory savora
```

Then open http://localhost:5173. Opening `index.html` by double-click also works, but install and caching need it served over http(s).

## Put it online (needed for iPhone install)

iPhone and iPad can only install a web app from an HTTPS address, so the folder has to be hosted. Any static host works. GitHub Pages is free:

1. Create a repository and push the contents of this folder to it.
2. In the repository: Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The app is live at `https://<user>.github.io/<repo>/` within a minute or two.

## Install

- **iPhone / iPad:** open the HTTPS link in Safari, tap Share, then "Add to Home Screen".
- **Windows / Mac (Chrome or Edge):** open the link, click the install icon at the right end of the address bar.
- **Mac (Safari 17+):** File, then "Add to Dock".
- The app also has an "Install App" card at the top of the Pro tab that walks through these steps.

## Updating an installed copy

After changing any file, bump `CACHE` in `sw.js` (for example `savora-v2.0.1`). Installed copies fetch the new page on next launch and clear the old cache.

## Testing on real phone simulators

[mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers) runs AI testers on iOS simulators and Android emulators in GitHub Actions. For a web app it uses the "test a website on phones" mode, which needs the app at a public URL (the GitHub Pages link above).

```powershell
gh repo create savora-testers --public --template pierridotite/mobile-agent-testers --clone
cd savora-testers
.\setup.ps1
gh workflow run agent-testers.yml -f web_personas=all -f web_url=https://<user>.github.io/<repo>/ -f android_personas=none -f ios_personas=none
```

The `android_personas=none` / `ios_personas=none` flags are meant to skip the native-app testers; confirm in that repo's docs that `none` is accepted for them before running. Reports come back as screenshots and bug write-ups per persona; see that repo's README for `scripts/collect.sh` and the dashboard. Each tester costs roughly $0.15 to $0.55 in model usage.

## Receiving feedback

Users submit anonymous feedback inside the app (Preferences button in the header, the card in the Pro tab, and a thumbs up/down prompt after a recipe is marked cooked). The app posts the answers straight to the owner's Google Form in the background; users never see the form. Responses appear in the form's Responses tab and its linked Google Sheet.

The form's question IDs live in `FEEDBACK_CONFIG` in `index.html`. Rules for editing the form:

- Don't delete or retype existing questions: each has a hidden ID the app sends to.
- Multiple-choice and checkbox option text must match `FEEDBACK_FREQUENCY` / `FEEDBACK_FEATURES` in `index.html` exactly, or Google silently drops the whole response.
- New questions can be added at the end; the app ignores them until their ID is added to the config.
- To store comments in their own column, add a Paragraph question named "Message", then put its entry ID in `fields.message`. Until then, comments are appended to the Type column ("idea: comment text").

Feedback written offline is saved on the device and submitted automatically when the connection returns.

## Photo scanner

The camera button in the Pantry tab sends a shrunk photo to a small Google Apps Script (`scanner/Code.gs`) owned by the app owner. The script holds the Gemini API key, asks Gemini which of Savora's catalog items are in the photo, and returns their IDs. The user ticks or unticks the list before anything is added.

Setup:

1. Get a free API key at aistudio.google.com (no billing needed).
2. At script.google.com create a project and paste `scanner/Code.gs` into it.
3. Project Settings, Script Properties, add `GEMINI_KEY` with the key.
4. Deploy, New deployment, type Web app, execute as Me, access Anyone. Copy the URL ending in `/exec`.
5. Put that URL in `SCANNER_CONFIG.url` in `index.html` and bump `CACHE` in `sw.js`.

Limits: free users get 3 scans per rolling 7 days, Pro gets 10 (`SCANNER_CONFIG` in `index.html`). The script also caps each device at 10 a week and everyone together at 60 a day; change those with the Script Properties `WEEKLY_DEVICE` and `DAILY_CAP`. The script tries `GEMINI_MODEL` first if set, then a fallback list of Flash models, so a retired model name does not break scanning. After editing the script, use Deploy, Manage deployments, edit, New version, so the URL stays the same.

## Recipes, shelf life and allergens

The Cook tab mixes the built-in offline catalog with recipes from the free [TheMealDB](https://www.themealdb.com) API (test key `1`). Fetched recipes are cached on the device. For a commercial release, check TheMealDB's terms: the test key is meant for development and education.

Shelf-life days (`SHELF_LIFE_DAYS`) and allergen flags (`ALLERGEN_IDS`, `ALLERGEN_WORDS`) in `features.js` are estimates. They are not food-safety or medical advice.

## Data

Everything is stored in the browser's localStorage on the device (key `savora_offline_state_v1`). The pantry is never uploaded. To find matching recipes, the Cook tab sends the names of up to five stocked ingredients (and any recipe search of 3+ letters) to TheMealDB. The only other things sent out are feedback a user chooses to submit and photos a user chooses to scan (to Google Gemini, through the owner's script, with a random device ID for the weekly limit). Pro tab, "Export Pantry JSON" copies a backup to the clipboard.
