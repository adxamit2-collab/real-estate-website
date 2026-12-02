# NestFinder — Real Estate Website

A responsive real estate listing website built with **React + TypeScript + Vite**, with live search filters powered by React state.

## 🔗 Live Demo

**[▶ View the live website](https://adxamit2-collab.github.io/real-estate-website/)**

## Features

- Property listings rendered from typed data (`src/data/properties.ts`) using a `Property` TypeScript interface
- Working filters — area, rent vs. sale, and budget — with instant results via `useState` + `useMemo`
- Result counter and a friendly empty state when nothing matches
- Listing cards with photo, price, beds / baths / sqft
- Fully responsive grid layout

## Tech Stack

- React 19
- TypeScript
- Vite
- Plain CSS (no UI libraries)

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (default http://localhost:5173).

For a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx       # Top navigation
│   ├── Hero.tsx         # Hero banner (hosts the filters)
│   ├── Filters.tsx      # Area / type / budget filter controls
│   ├── StatsBar.tsx     # Listing counts computed from the data
│   ├── PropertyGrid.tsx # Results count + listings grid / empty state
│   ├── PropertyCard.tsx # Single property card
│   └── Footer.tsx
├── data/
│   └── properties.ts    # Property listings, areas, budget options
├── types.ts             # Property, ListingType, FilterState
├── App.tsx              # Filter state + page composition
├── main.tsx             # App entry point
└── index.css            # Global styles (navy / teal theme)
```

Deployed automatically to GitHub Pages via the workflow in `.github/workflows/deploy.yml` on every push to `main`.
