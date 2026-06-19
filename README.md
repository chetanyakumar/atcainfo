# atcAInfo

Modern Next.js website for [atcainfo.com](https://atcainfo.com) — enterprise AI, Database MCP, and data consulting.

## Run locally

**Folder:** open a terminal in `atcainfo-main` (the folder with `package.json`).  
**Do not** use `atcainfo-main\web` — that folder no longer exists.

### Option A — double-click (Windows)

Run `start-dev.bat` in the project folder.

### Option B — terminal

```powershell
cd C:\Users\cktha\OneDrive\Desktop\atcainfo-main
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (not `index.html`).

### Troubleshooting

| Problem | Fix |
|---------|-----|
| `package.json` not found | You're in the wrong folder; use `atcainfo-main`, not `web` |
| Browser hangs / won't open | **OneDrive slows first compile (~30–60s).** Wait until terminal shows compile done, then refresh |
| `500` / `ENOENT routes-manifest.json` | Run **`npm run clean`** then **`npm run dev:webpack`** (or use `start-dev.bat`) |
| `EBUSY` / build errors | Project is in OneDrive — move to `C:\Projects\atcainfo-main` or pause OneDrive sync |
| Port 3000 in use | `Get-Process node \| Stop-Process -Force` then run again |
| `npm build` fails | Use `npm run build` (with `run`) |
| Dev too slow on OneDrive | Use **`npm run preview:build`** — builds once, then opens static site instantly |

**Fastest way to view the site (OneDrive users):**

```powershell
cd C:\Users\cktha\OneDrive\Desktop\atcainfo-main
npm run preview:build
```

Then open http://localhost:3000 (static files from `out/` — no slow dev compile).

## Deploy

The site is built as a static export and deployed to GitHub Pages via GitHub Actions.

1. Push to `main` (or `master`)
2. In repo **Settings → Pages**, set source to **GitHub Actions**
3. Ensure custom domain `atcainfo.com` is configured (CNAME in `public/CNAME`)

Manual production build:

```bash
npm run build
# Static files are in the `out/` folder
```

## Project structure

```
src/app/          # Pages
src/components/   # UI sections
src/components/animations/  # Framer Motion + lazy Three.js scenes
src/data/         # Editable content
public/images/    # Images
```

### Animations & 3D

- **Framer Motion** — shared presets in `src/lib/motion.ts`; components in `src/components/animations/motion/`
- **Three.js / R3F / Drei** — lazy-loaded via `src/components/animations/three/` (`LazyHeroBackground` on homepage hero)
- Add new 3D scenes under `animations/three/scenes/` and lazy-load with `lazyThreeScene()` in `LazyCanvas.tsx`

