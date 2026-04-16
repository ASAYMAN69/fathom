# FATHOM

An interactive documentary about submarine fiber-optic cables. Navigate through the undersea network that carries 95% of international internet traffic.

## Tech Stack

- React + TypeScript
- Three.js / React Three Fiber
- GSAP + Framer Motion
- Zustand (state management)
- Tailwind CSS
- Vite

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Navigation

- Arrow keys or click to navigate between pages
- Each page has its own interactive controls
- Progress through: Landing -> Descent -> Cables -> Drama -> Scale -> Signal

## Pages

- `/` - Landing with Earth globe
- `/descent` - Ocean descent with depth panels
- `/cables` - Infrastructure view (Globe / Ship / Cable Anatomy)
- `/drama` - Threats to cables
- `/scale` - Data visualization
- `/signal` - Final narrative

## Notes

- Requires Node.js 18+
- Uses custom cursor
- Has scanline/grain visual effects