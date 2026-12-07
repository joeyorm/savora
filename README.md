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

## Data

Everything is stored in the browser's localStorage on the device (key `savora_offline_state_v1`). Nothing is sent anywhere. Pro tab, "Export Pantry JSON" copies a backup to the clipboard.
