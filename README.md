# The Everything Project

A one-page goalie mental notebook, organized by feeling. Syncs through the urijah-hq Supabase project (table `ep_lines`), same login as Recomp.

- `docs/` is the web app. GitHub Pages serves it from `main` /docs: https://urijahmiller2009-lab.github.io/everything/
- `desktop/` is the Mac app: a window on the live site, same data as the phone.

```bash
cd desktop
npm install
npm start          # try it
npm run package    # builds out/Everything-darwin-arm64/Everything.app
```
