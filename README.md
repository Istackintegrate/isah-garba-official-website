# isah-garba-official-website

Official website of **Isah Garba Isah** · Istack Integrated Solutions Ltd.

Next.js (App Router) front end with a Prisma + Neon Postgres backend, deployed on Vercel.

## Features
- Single-page portfolio: hero with animated terminal, about, Istack services, experience timeline, toolkit, education, contact
- Contact form → `POST /api/contact` → saved to Postgres through Prisma (validation, honeypot, rate limit)
- Private inbox at `/admin` (HTTP Basic Auth, user `admin`, password from `ADMIN_PASSWORD`): read, archive, delete messages
- If no database is connected, the contact form falls back to opening an email

## Backend rules
- All database access goes through Prisma. No raw SQL anywhere in the project.
- Schema lives in `prisma/schema.prisma`; it is synced with `prisma db push` during the Vercel build when `DATABASE_URL` is set.
- Database: Neon Postgres connected through Vercel Storage.

## Environment variables
| Key | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon connection string (added automatically by Vercel Storage → Neon) |
| `ADMIN_PASSWORD` | Password for `/admin` |

## Local development
```bash
npm install
cp .env.example .env   # fill in values
npm run db:push
npm run dev
```

Site content (profile, experience, skills, education) lives in `lib/content.js`.
