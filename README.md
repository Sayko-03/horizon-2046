# HORIZON 2046

First-person interactive 3D museum of human achievements, 2006–2046. Nuit de l'Info 2026 prototype.

## Run locally

Use Node.js 24 (or a compatible recent Node.js version).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run build` and `npm run lint` before submitting changes.

## Controls

Click the floor to walk, drag to look, or use ZQSD/WASD. Click exhibits to inspect them. Accessible view provides a non-3D catalog. Previous experience opens earlier scenes.

## Structure

- `src/FPSMuseum.jsx`: continuous museum, movement, exhibits.
- `src/App.jsx`: interface and exhibit data.
- `src/Architecture.jsx`, `Artifacts.jsx`, `Gallery.jsx`, `Exterior.jsx`: earlier scenes.
- `src/App.css`: UI styling.

## Collaboration

Create a feature branch and open a pull request into main. Coordinate edits to shared files. Models are procedural placeholders and partner challenges are not yet integrated. Future exhibits are fictional.
