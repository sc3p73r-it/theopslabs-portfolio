# TheOpsLabs Website

Official website for **TheOpsLabs** — DevOps & Cloud Managed Services Provider.

> Engineering Reliable Infrastructure.

## Stack

- Next.js (App Router)
- TypeScript (strict)
- Tailwind CSS
- Lucide Icons

## Local Development

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm

### Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev        # Start local dev server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript checks
npm run build      # Create production build
npm run start      # Start production server
```

## Project Structure

- `src/app/` — Next.js App Router pages/layout
- `src/components/` — reusable UI/layout/navigation components
- `src/config/` — centralized site/navigation configuration
- `src/lib/` — shared utilities
- `src/types/` — shared TypeScript types
- `public/images/` — static brand assets
- `docs/` — project requirements, architecture, and delivery docs

## Brand Asset

The official logo is stored at `public/images/theopslabs-logo.jpg` and must be used as provided (no redesign/recolor/distortion).

## Notes

- No backend/contact delivery is configured by default.
- Do not commit secrets. Use `.env.local` for local values.
- See `AGENTS.md` and `PROJECT_PROGRESS.md` for workflow and phase status.
