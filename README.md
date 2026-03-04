# pastegoblin

A pastebin where everything self-destructs after 21 minutes.

## Stack

- [Next.js](https://nextjs.org) (App Router)
- [Upstash Redis](https://upstash.com) (storage with native TTL)
- [Tailwind CSS](https://tailwindcss.com) v4

## Getting Started

1. Copy `.env.local.example` to `.env.local` and fill in your Upstash Redis credentials:

```
cp .env.local.example .env.local
```

2. Install dependencies and run:

```
npm install
npm run dev
```

## Deploy on Vercel

1. Push to GitHub
2. Import the repo on [Vercel](https://vercel.com)
3. Add Upstash Redis from the [Vercel Marketplace](https://vercel.com/marketplace) — env vars are injected automatically
