# Gadiii (working name)

AI-powered PPE management platform, based on the provided PRD. Gadiii is presented as a
consultation-led product: there is no public self-serve demo.

## What's included

- **Marketing site**: home, platform overview, AI intelligence, industries, and consultation CTA.
- **Consultation-led demo gate** (`/demo`): explains the guided walkthrough process. Public demo
  subroutes are intentionally removed.
- **Consultation form** (`/contact`): validates required fields and stores requests in browser
  `localStorage` under `gadii-consultations`. Submitting a request does not unlock product access.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Lucide React icons
- Local IBM Plex Sans / IBM Plex Sans Condensed / Instrument Serif / IBM Plex Mono via
  `next/font/google`

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run start` - run production build
- `npm run lint` - run ESLint

## Notes

- Illustrative interface data on the marketing site is synthetic and labelled as such.
- No real authentication, database, AI provider, or email integration is wired up yet.
- The PRD covers a much larger production system; this is the marketing and consultation milestone.
