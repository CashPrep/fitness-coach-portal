# CoachOS — Fitness Coach Portal

An AI-powered fitness coaching platform with a trainer dashboard and client portal.

## Tech Stack
- React 18 + Vite
- Inline styles (no CSS framework)
- Claude API (Anthropic) for AI welcome messages and content suggestions

## Getting Started

```bash
npm install
npm run dev
```

## Features
- **Landing page** — marketing page with feature highlights
- **Client signup** — 2-step onboarding with goal + level selection
- **AI welcome** — personalized message generated on signup via Claude
- **Client dashboard** — progress stats + filtered content feed
- **Trainer login** — demo login to access coach dashboard
- **Trainer dashboard** — post content, AI-assisted descriptions, client list

## Environment
Add your Anthropic API key to a `.env` file (see `src/App.jsx` for usage).

## Deploy
Deploy instantly on [Vercel](https://vercel.com) — just connect this repo.
