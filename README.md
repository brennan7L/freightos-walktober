# Freightos Walktober

Web app for tracking daily steps during October, with teams, regions, and leaderboards.

## Stack
- Next.js (App Router, TypeScript, Tailwind)
- Auth.js (NextAuth) with Google OAuth (domain-restricted)
- PostgreSQL + Prisma
- Netlify hosting

## Setup
1. Copy `.env.example` to `.env` and fill values
2. Set `DATABASE_URL` to your Postgres instance
3. Install deps: `npm install`
4. Generate Prisma client: `npx prisma generate`
5. Create DB tables: `npx prisma migrate dev`
6. Seed base data: `node --env-file=.env prisma/seed.js`
7. Run dev server: `npm run dev`

## Netlify
- Add env vars: `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- Uses `@netlify/plugin-nextjs`

## Domains Allowed
- freightos.com, 7lfreight.com, clearit.com
