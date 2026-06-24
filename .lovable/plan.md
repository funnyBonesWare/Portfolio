## Changes

### 1. New hero metrics (replace 3x / -10MB / -50%)
Bento tiles will show:
- **6+** years experience
- **20+** enterprise clients (Total Energy, Adani, Toronto Hydro, Alfanar)
- **1M+** records processed in real time
- **30+** reusable components architected

Each tile keeps the existing label / number / supporting line treatment.

### 2. Projects section — pull from GitHub
Remove the fabricated Pixxel feature block. Replace with a real GitHub projects grid using your `funnyBonesWare` repos.

Featured cards:
- **Bakery** — TypeScript
- **Tic Tac Toe** — TypeScript

Demos & learning strip (compact tiles):
- WebSocketCPMSDeck, Browser-Storage, SortingAlgo, starPatterns, cssDemo, draklightmode, Leetcode

Each card links to its GitHub URL, shows language + repo name + short description, with a hover state and a "View on GitHub" link. Data is hard-coded from the repo list (no runtime API call — keeps the page fast and avoids rate limits).

### 3. Three.js 3D hero scene
Add an interactive WebGL scene anchored behind / beside the hero copy:
- A slowly rotating low-poly wireframe object (icosahedron or torus knot) in mint/forest tones
- Subtle mouse-parallax tilt
- Bloom-free, transparent canvas so the charcoal background and grid show through
- Suspense-loaded so it doesn't block first paint; falls back to a static gradient on mobile or when WebGL isn't available

Stack: `three` + `@react-three/fiber` + `@react-three/drei`. Hero layout becomes a 2-column grid (copy left, 3D canvas right) at `md+`, stacks on mobile.

### 4. Resume download
- Upload `Sahil_Senior_Frontend_6Years.pdf` as a Lovable asset
- Add a **Download Resume** button next to "Let's talk" in the about tile and in the contact CTA
- Triggers a direct download with the original filename

### Out of scope
- Live GitHub API fetching (kept static for speed)
- Project screenshots (none available in repos)

## Technical details

- New file `src/components/HeroScene.tsx` — react-three-fiber scene, dynamically imported with `React.lazy` + `Suspense` so SSR builds don't choke on WebGL
- New file `src/data/projects.ts` — typed array of the 9 repos with name, url, language, description
- Install: `three @react-three/fiber @react-three/drei` and `@types/three`
- Resume asset: `src/assets/sahil-resume.pdf.asset.json` (uploaded via `lovable-assets create`), button uses `<a href={resume.url} download>`
- All visual additions reuse existing tokens (`--mint`, `--surface`, `--surface-2`) — no new colors