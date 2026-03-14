# Primary Systems Atlas — How America Votes

An interactive map-based tool showing how every state's primary election system works, who represents you, and how to get involved.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Deploy to Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "Import Project" → select this repo
4. Vercel auto-detects Vite — just click "Deploy"
5. You'll get a live URL like `primary-systems-atlas.vercel.app`

Every push to `main` auto-deploys.

## Deploy to Netlify (Alternative)

1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in with GitHub
3. Click "Add new site" → "Import an existing project" → select this repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click "Deploy site"

## Build for Production

```bash
npm run build
```

Output goes to `dist/` — this is the folder you deploy.

## Project Structure

```
primary-atlas/
├── index.html          # Entry point
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── public/
│   └── favicon.svg     # Site icon
└── src/
    ├── main.jsx        # React bootstrap
    └── App.jsx         # The entire atlas application
```

## Showcase States (Full Profiles)

Six states are fully built out with real, current data — one per primary category:

- **Alaska** — Top-Four + RCV
- **California** — Top-Two Nonpartisan
- **Florida** — Closed Primary
- **Georgia** — Open Primary
- **North Carolina** — Semi-Closed
- **Ohio** — Semi-Open

All 50 states show their correct primary system classification.

## Prototype Status

This is an MVP prototype. For production, the roadmap includes:

- [ ] Full profiles for all 50 states
- [ ] CMS backend (Sanity.io) for content updates without code changes
- [ ] Zip-code-to-representative lookup (Google Civic Information API)
- [ ] Dynamic news feed integration
- [ ] UA branding and custom domain
- [ ] Mobile-optimized responsive design
- [ ] Accessibility audit (WCAG 2.1 AA)
