# Grow Online India

Marketing website, nine industry demo sites (Basic + Business Pro), a real
inquiry pipeline with SQLite storage, and a password-protected admin dashboard.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS 4** with a custom design system in `app/globals.css`
- **SQLite** through Node's built-in `node:sqlite` (no native build step)
- **sharp** for image optimisation
- No UI or animation libraries — animations are CSS + one IntersectionObserver

## Run locally

```bash
bun install
cp .env.example .env.local     # then edit the values
bun run dev                    # http://127.0.0.1:3000
```

Production build:

```bash
bun run build
bun run start
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Yes (for admin) | Password for `/admin`. Minimum 8 characters. |
| `ADMIN_SESSION_SECRET` | Recommended | Signs the admin session cookie. `openssl rand -hex 32`. |
| `ADMIN_NOTIFY_WEBHOOK` | Optional | JSON webhook (Slack / Google Chat / Discord / n8n / Zapier) that receives a summary for every new inquiry. |
| `DB_PATH` | Optional | SQLite file path. Defaults to `data/webgrow.db`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Shown in the footer and contact page. |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional | Shown in the footer and contact page. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | Digits only with country code, e.g. `919876543210`. |

Admin access is disabled (the login screen tells you why) until
`ADMIN_PASSWORD` is set.

## How inquiries work

1. `POST /api/inquiries` validates the payload server-side, checks the request
   origin, applies a simple per-IP rate limit and a honeypot field.
2. The inquiry is written to SQLite with a reference ID (`WG-XXXXXX`).
3. If `ADMIN_NOTIFY_WEBHOOK` is set, a notification is posted. Without it, the
   inquiry is logged to the server console and the dashboard still receives it —
   the success screen never claims an email was sent.
4. `/admin` → password login → `/admin/dashboard` lists inquiries, filters,
   searches, updates status (`new` / `contacted` / `closed`), deletes and exports
   CSV. All admin API routes verify the signed session cookie.

The dashboard warns when notifications are not configured, so a live site is
never silently dropping leads.

## Demo websites

- Catalogue: `/portfolio`
- Nine industries under `/demos/<industry>/basic` and `/demos/<industry>/pro`
- Pro demos expose a realistic dashboard at `/demos/<industry>/pro/admin`
  (demo login is shown on screen). Demo data lives only in the browser tab and
  is clearly labelled as sample content.
- Content for each industry lives in `lib/industries/*.ts`; layouts are chosen by
  `heroVariant` in `components/demo/Heroes.tsx` and
  `components/demo/Sections.tsx`.

## Deployment

### Hostinger (Node.js hosting or a VPS) — recommended

SQLite needs a persistent disk, so a normal Node server is the simplest target.

1. Build on the server: `bun install && bun run build`.
2. Start with `bun run start` (or a process manager such as PM2).
3. Set the environment variables above in the hosting panel.
4. Point `DB_PATH` at a persistent directory **outside** the deploy folder (for
   example `/home/<user>/webgrow-data/webgrow.db`) so redeploys do not erase
   inquiries.
5. Reverse-proxy port 3000 with the domain and enable HTTPS.

### Vercel

The site deploys, but Vercel's serverless filesystem is ephemeral: SQLite files
written there are lost between deployments and across instances. Before using
Vercel for production, move the data layer in `lib/db.ts` to a managed database
(Postgres, Turso/libSQL, etc.) using the same small repository functions
(`createInquiry`, `listInquiries`, `updateInquiryStatus`, `deleteInquiry`), or
host the Node server on Hostinger and use Vercel only for the static marketing
pages. Do not run Vercel production with the local SQLite file and expect
inquiries to persist.

## Before going live

- Replace the placeholder phone, email, WhatsApp number and social URLs in
  `lib/site.ts` (or set them through the environment).
- Replace the sample demo photos in `public/demos/` if you want bespoke
  portfolio imagery; all filenames are referenced from `lib/industries/*.ts`.
- Set a strong `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.
- Configure `ADMIN_NOTIFY_WEBHOOK` or check the dashboard daily.
- Back up `data/webgrow.db` regularly.

## Checks that were run

`bun run build`, TypeScript (`tsc --noEmit`), all page routes returning 200, all
18 demo roots + sample subpages, valid/invalid inquiry submissions, cross-origin
rejection, admin login (correct and incorrect password), authenticated status
update and delete, and unauthenticated dashboard redirect.
