# Save Point

![Save Point logo](src/assets/imgs/logo.png)

Save Point is an interactive, front-end-only portfolio prototype of a personal video game completion tracker with 16-bit RPG style gamification. It ships with rich mock data, awards XP for completed games, unlocks achievements, and shows completion statistics through retro-styled charts. All data is stored locally in the browser so the demo works without a backend or login.

![Save Point Backlog screen](src/assets/imgs/Backlog-browser-mockup.jpg)

## Features

- **Gamified Dashboard** — player card with pixel avatar, level, rank title, animated XP bar, four KPI cards, Recharts visualizations (hours by genre, completions by year or month), and an 8-badge achievements showcase.
- **Completed Games Library ("Backlog")** — live search plus genre, platform, and 100% completion filters, responsive cover grid with fallback pixel art, and a detail modal with a full XP breakdown and game editing.
- **Add Completed Game flow** — simulated cartridge search with five preset games, retro loading state, auto-filled metadata, validation, store persistence, and a "LEVEL UP!" celebration with confetti plus standard XP toast.
- **Sound effects toggle** — enable or mute the synthesized 16-bit Web Audio sound effects from the footer.

## Tech Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) with custom 16-bit design tokens and self-hosted fonts
- [Framer Motion](https://motion.dev/) for animations and confetti
- [Recharts](https://recharts.org/) for dashboard charts
- [Pixelarticons](https://pixelarticons.com/) for pixel icons
- Web Audio API for synthesized retro sound effects
- `localStorage` for state persistence

![Save Point Dashboardscreen](src/assets/imgs/dashboard-browser-mockup.jpg)

## Local Development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run build    # type-check and build the production bundle in dist/
npm run preview  # serve the production build locally
npm run lint     # run Oxlint
```

The Vite `base` path is configured as `/savepoint/` for GitHub Pages. During local development Vite serves the app at `http://localhost:5173/savepoint/`.

## Demo Instructions

1. Open the app to land on the **Dashboard** with the player status card, XP progress, KPIs, charts, and achievements.
2. Open **Backlog** in the top bar to browse completed games. Combine search, genre, platform, and `100% / Platinum` filters, then click any game card for full details, its XP breakdown, and the **Edit** action.
3. Click **+ New Game**, pick a preset chip (or search the catalog), wait for `Searching cartridge...` to finish, fill in hours played, platform, rating, 100% status, and optional notes, then submit to add the game and trigger the XP award / level-up celebration.
4. Toggle **SFX: On/Off** in the footer to enable or mute retro sound effects.

Keyboard and accessibility notes: `Escape`, backdrop clicks, and the `X` / Close buttons dismiss modals; interactive controls show retro-gold focus rings; all meaningful images include alt text.

## Project Structure

```text
src/
  components/
    backlog/    # Completed games library, filters, cards, detail modal
    dashboard/  # Player status, KPI grid, charts, badges
    layout/     # Top bar and footer
    modals/     # Add Game modal and Level Up toast
    ui/         # Pixel-styled primitives (Card, Button, Badge, Modal)
  data/         # Mock profiles, preset catalog, and lookup helpers
  hooks/        # Local storage-backed Save Point store hook
  types/        # Domain types
  utils/        # Gamification rules, sound synth, storage, pixel art helpers
docs/           # Project specification and implementation plan
```

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml` that builds the app and deploys `dist/` to GitHub Pages on pushes to `main` (and manual dispatches). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
