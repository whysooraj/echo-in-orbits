# Echoes in Orbit

> Thoughts adrift in the infinite cosmos. An immersive spatial universe where anonymous messages orbit as radiant stars across galactic coordinates.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-blue)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

Echoes in Orbit is an immersive 3D celestial web experience that transforms thoughts and anonymous messages into stars on a spherical planetarium dome. Visitors can fly through the cosmos, inspect echoes, and cast their own broadcasts across five distinct galactic sectors without authentication barriers.

Live Deployment:
- Primary domain: [https://echo.sooraj.fun](https://echo.sooraj.fun)
- Mirror domain: [https://echoinorbits.vercel.app](https://echoinorbits.vercel.app)

## Core Capabilities

- Full-Viewport 3D Celestial Observatory: Interactive WebGL/Three.js canvas rendered immediately upon page load.
- Zero Authentication Barriers: Full public exploration allowing visitors to rotate, zoom, inspect stars, like, and comment immediately without forced login walls.
- Five Galactic Sectors: Hope Nebula, Regret Cluster, Wisdom Constellation, Dream Galaxy, and Gratitude Expanse positioned across a 200-unit spherical coordinate system.
- Generative Web Audio Synth Engine: Multi-oscillator ambient space drone and harmonic star chimes synthesized via native browser Web Audio API with zero external audio assets.
- Responsive Flight Navigation: Single-finger orbital rotation and two-finger pinch-dolly on touch screens, mouse scroll and drag on desktop.
- Time-Locked & Private Capsules: Support for scheduled release dates and optional authenticated storage via Clerk.

## Technology Stack

- Framework: Next.js 16 with App Router
- 3D Rendering: Three.js and React Three Fiber (@react-three/fiber, @react-three/drei, camera-controls)
- Audio Engine: Native Web Audio API (Multi-oscillator drone, LFO filter modulation, pink noise atmospheric generator, celestial pentatonic chimes)
- Database: Supabase PostgreSQL with local in-memory fallback for high availability
- Authentication: Clerk (optional for private capsules, public exploration requires zero login)
- Styling: Tailwind CSS v4

## Documentation

Comprehensive architecture details, algorithmic explanations, and deployment instructions are located in the documentation:

- [Technical Documentation Page](https://echo.sooraj.fun/documentation)
- [System Architecture Specification](./docs/ARCHITECTURE.md)
- [Deployment Protocol](./docs/DEPLOYMENT.md)
- [API Reference](./docs/API.md)

## Spherical Distribution Algorithm

Stars are mapped across the 200-unit dome using a modified Fibonacci sphere algorithm:

```
x = radius * sin(phi) * cos(theta)
y = radius * cos(phi)
z = radius * sin(phi) * sin(theta)
```

Where:
- radius = 200 units (celestial dome boundary)
- phi = polar angle (0 to pi)
- theta = azimuthal angle (0 to 2*pi)

## Local Development

### Prerequisites

- Node.js 18+ and npm
- Supabase account (optional, fallback in-memory state active when offline)
- Clerk account (optional, for authenticated capsule owners)

### Setup

1. Clone repository:
   ```bash
   git clone https://github.com/sai21-learn/echo-in-orbits.git
   cd echo-in-orbits
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Controls

- Desktop Mouse: Click and drag to rotate view. Mouse wheel to zoom. Click stars to inspect messages.
- Mobile Touch: One finger drag to rotate. Two finger pinch to zoom. Tap star to inspect.
- Sector Jump: Click any galaxy name in the top HUD or 3D world labels to fly camera to that sector.
- Ambience: Toggle the top HUD audio switch for real-time generative space drone synthesis.

## License

MIT License
