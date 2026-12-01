# reschess

Learn the **English Opening (1.c4)** with **Resch**, a small and (hopefully) cute coach with black hair.
Thirteen lines, guided move by move with arrows, then you play them yourself — mistakes rewind you to
a checkpoint instead of ending the lesson.

## What it does

- **13 English Opening lines** covering the most common Black replies: Symmetrical main line, the
  Botvinnik setup, Nimzo-English, Four Knights, Reversed Dragon, Anglo-Dutch, Caro-Kann system,
  Romanishin Gambit, Agincourt, Wimpey, Anglo-Grünfeld, Kramnik–Shirov and a King's Indian setup.
- **Guided mode** plays the line out with a gold arrow for every move and Resch explaining the idea.
- **Practice mode** hands you White. Black's replies are played automatically; you make the moves.
- **Checkpoints every two white moves.** Slip up and Resch replays the right moves from your
  checkpoint, then hands the board back so you do them yourself.
- **Hint button** in two steps — first the piece and the idea, then the arrow.
- **Legal moves only**: the board is driven by [chess.js](https://github.com/jhlywa/chess.js), so
  illegal moves are impossible and legal destinations are shown as dots.
- **Progress saved** locally (stars per line), **offline-ready PWA** — installable on iPhone and desktop.

## Run it locally

```bash
npm install
npm run dev        # http://127.0.0.1:5173/reschess/
```

Useful scripts:

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build into `dist/` (also generates the service worker) |
| `npm run preview` | Serve the production build locally |
| `npm run check:lines` | Validates every opening line is legal chess and notes match real plies |
| `npm run typecheck` | TypeScript check |
| `npm run icons` | Regenerates the PWA / iOS icons from the knight artwork |

## Deploy (GitHub Pages)

Pushing to `main` runs `.github/workflows/deploy.yml`, which validates the lines, typechecks,
builds and publishes `dist/` to Pages.

1. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions** (the workflow tries to
   enable this for you).
2. Push to `main`.
3. Site: `https://<user>.github.io/reschess/`

The Vite `base` is set to `/reschess/`, which matches the repo name. If you rename the repo, update
`base` in `vite.config.ts` (and `start_url`/`scope` in the manifest) to match.

## Install as an app

- **iPhone / iPad** — open the site in Safari → Share → *Add to Home Screen*. It launches full screen
  and works offline.
- **Desktop (Chrome/Edge)** — click the install icon at the right of the address bar.

## Notes

- The board uses the Cburnett piece set (CC BY-SA 3.0) from the Lichess repository.
- Progress lives in `localStorage` under `reschess.progress.v1`; clearing site data resets it.
