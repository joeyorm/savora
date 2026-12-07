# Savora

Offline, zero-waste pantry tracker and recipe matcher. It is a Progressive Web App (PWA): one codebase that installs on iPhone, iPad, Android, Windows and macOS and runs with no internet connection after the first visit.

## What's in the folder

| File | Purpose |
| --- | --- |
| `index.html` | The whole app (UI, data, logic) |
| `manifest.webmanifest` | App name, colors and icons used when installing |
| `sw.js` | Service worker that caches the app for offline use |
| `icons/` | Home-screen, desktop and favicon icons |

## Run it locally

```powershell
python -m http.server 5173 --directory savora
```

Then open http://localhost:5173. Opening `index.html` by double-click also works, but install and offline mode need it served over http(s).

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

## Receiving feedback (owner setup, about 5 minutes)

Users send anonymous feedback from the speech-bubble button in the header, the "Send Feedback" card in the Pro tab, and a thumbs up/down prompt after they mark a recipe as cooked. Until an inbox is connected, entries are saved on each device and sent automatically once it is.

To collect everything in a Google Sheet:

1. Go to forms.google.com and create a blank form named "Savora Feedback".
2. Add 4 questions, all **Short answer** except Message, which is **Paragraph**: `Type`, `Rating`, `Message`, `Details`. Leave none of them required.
3. In Settings, make sure "Collect email addresses" is off and "Restrict to users in your organization" is off, so anyone can submit without signing in.
4. Click **Send**, choose the link tab, copy the link, and share it with whoever maintains the app.
5. The maintainer reads the form's hidden field IDs from that link and fills in `FEEDBACK_CONFIG` in `index.html`.
6. In the form's **Responses** tab, click "Link to Sheets" to get a spreadsheet with one row per piece of feedback.

What each column holds: **Type** (bug, idea, recipe, other or general), **Rating** (1 to 5, from the faces, or 5 / 2 for a recipe thumbs up / down), **Message** (quick-pick tags in brackets plus any typed text), **Details** (app version, random entry ID, time and, if the user left the box ticked, device type, screen size, language and item counts). No names, emails or pantry contents are sent.

## Data

Everything is stored in the browser's localStorage on the device (key `savora_offline_state_v1`). Pantry data never leaves the device; the only thing sent out is feedback a user chooses to submit. Pro tab, "Export Pantry JSON" copies a backup to the clipboard.
