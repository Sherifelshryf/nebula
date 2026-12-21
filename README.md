# NEBULA: ISS History Explorer

An educational web game about the International Space Station and space history, made for the NASA Space Apps Challenge 2025. Players answer history questions, try a buoyancy training mini-game, explore Earth from the Cupola and read about ISS science. It is a student project and is not affiliated with NASA.

## Features

- Start screen: enter a name and pick an avatar (no account or password).
- 64 multiple-choice questions about space history from 1958 to 2022 (4 per year, 16 years). Each has an explanation, a NASA source link and a YouTube video.
- QR question pages: opening the site with `?qr=<question-id>` (for example `?qr=1958-1`) goes straight to that question. The idea is to print QR codes on physical game cards.
- NBL Buoyancy Challenge: a 2D mini-game about the Neutral Buoyancy Laboratory. Adjust weights (0-10) to stay in the neutral range (4-6) and drag a tool to the target.
- ISS Cupola Observatory: a 3D globe (globe.gl) with 6 locations of real events seen from space. Exploring all 6 completes the activity and gives points.
- Mini labs: two science experiments, "Why is the Sky Blue?" and "Float a Coin".
- Benefits page (how ISS research helps life on Earth) and a Rules page.
- Step-by-step tutorial overlays on the main screens.
- Progress is kept in memory for the current visit; only tutorial flags are saved in the browser (localStorage). There is no backend.

## Tech stack

- React 18, TypeScript, Vite 6, Tailwind CSS 4
- UI components: shadcn/ui (Radix UI)
- 3D: globe.gl (built on three.js)
- Animation: `motion`; icons: `lucide-react`
- The UI was first made with Figma Make. `vite.config.ts` has two small plugins so the exported code builds with plain Vite.
- `vercel.json` is set up for a Vercel deploy (single-page app rewrites).

## Getting started

Requirements: Node.js.

```bash
npm install
npm run dev
```

The dev server runs on port 5173. Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # serve the build locally
```

## Project structure

```
src/app/App.tsx            screens and navigation
src/app/components/        pages, mini-games, mini labs, UI components (ui/)
src/app/data/              questions, levels, planets, tutorial steps, NASA resource links
src/app/hooks/             game state hook (not wired in yet)
src/app/*.md               design notes for the NBL mini-game, QR codes and NASA resources
```

## Status

Works now: the start screen, home page, question pages (including the `?qr=` links), NBL mini-game, Cupola globe, mini labs, Benefits, Rules and tutorials.

Not finished:
- Question management and the QR code generator are in the code but only open for an "admin" user, and the start screen always creates a standard user. So they cannot be reached from the app yet.
- Many other components (a card game, a games hub, a three.js NBL simulator, a suit balance challenge, a leaderboard, an achievement system, accessibility settings and others) are in `src/app/components/` but are not linked from the app. `package.json` also lists libraries (for example MUI) that the code does not use.
- Some images were Figma Make assets that are not in the repo. They load as empty, and those spots show a placeholder.
- Several images and all videos load from external sites (NASA, YouTube, Unsplash and others). They belong to their owners and need an internet connection.

## Credits

- [shadcn/ui](https://ui.shadcn.com/) components, used under the MIT license.
- Photos from [Unsplash](https://unsplash.com), used under the [Unsplash license](https://unsplash.com/license).
- Space history facts and many images and videos come from NASA public resources; each question links to its source.

## License

MIT, Sherif Mohamed Samir. See [LICENSE](LICENSE).
