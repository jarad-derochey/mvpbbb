# HANDOFF.md — MVPBullies

> **Read this file and `.env.example` top to bottom before writing any code.**
> The app already runs end-to-end on mock data. Do **NOT** rebuild UI, schema,
> auth, or the tenant system — they are done and working. Your single job is to
> implement the real integration calls behind the existing adapter interfaces.

---

## What this app is

MVPBullies is a multi-tenant SaaS for dog breeders. Each **kennel is a tenant**:
one config row stamps an entire branded site, resolved by slug at `/k/[slug]`
(subdomain / custom domain later).

**Stack:** Next.js 16 (App Router) · Neon Postgres · Drizzle ORM · Better Auth
(email + password) · Tailwind v4 · shadcn-style UI.

**Package manager:** `pnpm`. **Type check:** `pnpm exec tsc --noEmit`.

---

## Architecture map

```
app/
  page.tsx                     Marketing / landing
  layout.tsx                   Root layout, fonts, analytics
  k/[slug]/                    TENANT SURFACE (a kennel's branded site)
    layout.tsx                 Tenant shell (brand stamp)
    page.tsx                   Kennel home
    cams/page.tsx              Live kennel cams      -> lib/services/mux.ts
    store/page.tsx             Puppy / stud listings
    pup-md/page.tsx            Vet knowledge base    -> lib/pupmd/*
  api/
    auth/[...all]/route.ts     Better Auth handler
    pup-md/route.ts            Pup MD Q&A endpoint
    seed/route.ts              Seeds demo tenant data
  actions/leads.ts             Server action: capture buyer leads

lib/
  auth.ts / auth-client.ts     Better Auth (server + client)
  db/index.ts                  pg Pool (DATABASE_URL)
  db/schema.ts                 Drizzle schema (LOCKED — see rules)
  tenant/{resolve,config,data} Tenant resolution + per-tenant data
  pupmd/{retrieve,seed-data}   Pup MD knowledge base (owned by KB team)
  services/                    >>> ADAPTERS YOU OWN <<<
    mux.ts                     Live cams
    brevo.ts                   Email + SMS
    hume.ts                    Empathic voice agent
    signals.ts                 Demand scraping + research crawls
```

---

## YOUR MISSION — wire these four adapters mock → live

Each file has: a typed interface, an env-gated mock branch, and a `TODO(codex)`
marker showing exactly where the live code goes.

| File | Service | Env gate (`*Enabled`) | Implement |
|------|---------|----------------------|-----------|
| `lib/services/mux.ts` | Mux live streaming | `MUX_TOKEN_ID` + `MUX_TOKEN_SECRET` | `getStream` status resolution + `createLiveStream` via Mux Node SDK |
| `lib/services/brevo.ts` | Brevo email/SMS | `BREVO_API_KEY` | `sendEmail` (`/v3/smtp/email`) + `sendSms` (`/v3/transactionalSMS/sms`) — fetch scaffolding already present |
| `lib/services/hume.ts` | Hume EVI voice | `HUME_API_KEY` + `HUME_SECRET_KEY` | `getVoiceSession` access-token minting + return `HUME_CONFIG_ID` — token mint scaffolding present |
| `lib/services/signals.ts` | Firecrawl + Browserbase | `FIRECRAWL_API_KEY` / `BROWSERBASE_API_KEY` | `getSignals`: Firecrawl search/scrape for buyer-intent & stud-demand; Browserbase sessions for logistics/content; normalize to `Signal[]` |

---

## HARD RULES (do not break these)

1. **Preserve every exported function signature and return shape exactly.**
   The whole app imports these — changing a return shape breaks pages. Match the
   existing TypeScript types.
2. **Keep the mock fallback.** Each adapter checks its env gate (`muxEnabled`,
   `brevoEnabled`, `humeEnabled`, `scrapeEnabled`). If the key is absent it MUST
   still return the mock so the demo never breaks. Only run the live path when
   the key exists.
3. **Read keys only from the names in `.env.example`.** Don't invent var names.
   Don't hardcode secrets.
4. **No new DB columns or migrations** without flagging it in your PR
   description — `lib/db/schema.ts` is locked for the demo.
5. **Server-only.** These run in server code / route handlers. Never import them
   into client components.

---

## Definition of done

- With keys set, each adapter returns **real** data.
- With keys unset, each adapter returns the **existing mock**.
- `pnpm exec tsc --noEmit` passes.
- Open a PR per adapter (or one clearly sectioned PR) describing what you wired
  and any keys/scopes/account setup the integration requires.

## Out of scope (leave for others)

- Pup MD knowledge base content (`lib/pupmd/seed-data.ts`) — KB team owns it.
- Copy, pricing, GTM, UI polish.
- **Communication Hub + Revenue Coach** (video calls, calendar, meeting
  intelligence) — a separate, later module. Do **not** start it until the
  adapter PR is merged.

---

## Where live keys come from

You code against the `.env.example` contract — you do **not** need live keys to
write the integration code. Real keys (Mux, Brevo, Hume, Firecrawl, Browserbase)
get added in **v0 Settings → Vars** or Vercel. Each adapter auto-flips from mock
to live the moment its key is present. Build blind-safe; the owner flips the switch.

## Repo / branch for Codex

- **Repo:** `jarad-derochey/headlesshost-knowledgebase`
- **Base branch:** `v0/jarad-derochey-f4d2523c`
- **Branch off as:** `codex/integrations`
