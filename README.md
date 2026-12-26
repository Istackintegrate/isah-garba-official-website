# isah-garba-official-website

Company website of **Istack Integrated Solutions Ltd.**, with the founder's personal site at `/isah`.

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

## AI blog writer
- `/admin/blog`: write a draft on any topic (or let the writer choose). A draft is also written automatically every day at 08:00 Lagos time (Vercel cron → `/api/cron/blog`).
- Each draft is saved as **pending** and emailed to `APPROVER_EMAIL` with a review link. Nothing is public until you press **Publish** on the review page or in the admin.
- The writer runs on the Neon AI gateway that comes with the connected Neon database (models from `NEON_BLOG_MODELS`, default `claude-haiku-4-5,gpt-5-mini`), falling back to Vercel AI Gateway (`BLOG_MODEL`).
- Its instructions (who Istack is, the audience, and rules such as never inventing statistics or clients) live in `lib/ai.js`.

## Claude connector (MCP)
`/api/mcp/<MCP_SECRET>` is a Model Context Protocol server (Streamable HTTP, stateless). Add it in Claude under Settings → Connectors → Add custom connector. Tools: `list_posts`, `get_post`, `submit_draft`, `generate_draft`, `update_draft`, `resend_approval_email`, `delete_draft`. There is no publish tool: every draft is emailed for approval. The full URL is shown on `/admin/blog`.

## Environment variables
| Key | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon connection string (added automatically by Vercel Storage → Neon) |
| `ADMIN_PASSWORD` | Password for `/admin` and `/admin/blog` |
| `RESEND_API_KEY` | Sends the approval emails (resend.com, free plan) |
| `APPROVER_EMAIL` | Who approves posts (default istackintegrated@gmail.com) |
| `CRON_SECRET` | Protects the weekly writer job |
| `BLOG_MODEL` | Optional AI Gateway model id |
| `MCP_SECRET` | Secret part of the Claude connector URL |

## Local development
```bash
npm install
cp .env.example .env   # fill in values
npm run db:push
npm run dev
```

Site content (profile, experience, skills, education) lives in `lib/content.js`.
