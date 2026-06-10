# Ayan, Deployed V3 — AI Studio + Community Hub

A living founder OS for an AI Engineer building in public.
Part GitHub, part Linear, part IndieHackers — entirely unique.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## V3 What's New

- ✅ **Rebranded** — AI Engineer + Full-Stack Dev + Agent Builder positioning
- ✅ **AuraLab AI** (renamed from GlowUp AI) — featured prominently full-width
- ✅ **AI Debug Agent** & **PlanCraft AI** — two new projects added
- ✅ **Community Hub** — Discord + WhatsApp with benefits section
- ✅ **Connect Page** — LinkedIn, Email, Instagram, Twitter, GitHub
- ✅ **Social links in Footer** — across all pages
- ✅ **Typewriter role rotator** in Hero
- ✅ **Fuel Deployments removed** — replaced with Community
- ✅ **Supabase schema** — ready-to-run SQL for all tables
- ✅ **Supabase client** — commented helpers ready to activate

## Project Structure

```
src/
├── app/
│   ├── page.tsx              ← Founder Command Center homepage
│   ├── projects/             ← Projects + [id] detail
│   ├── build-logs/           ← Activity feed
│   ├── roadmap/              ← Quarterly roadmap
│   ├── experiments/          ← Lab results
│   ├── idea-vault/           ← Startup incubator
│   ├── changelog/            ← Linear-style changelog
│   ├── ask-ayan/             ← Public advisory hub
│   ├── community/            ← Discord + WhatsApp hub
│   ├── connect/              ← Social links & contact
│   ├── revenue/              ← Transparency dashboard
│   ├── about/                ← AI Engineer bio
│   └── admin/                ← Protected panel (pw: deploy2024)
├── components/
│   ├── layout/               ← Navbar (with Community + Connect), Footer (full social)
│   ├── sections/             ← All homepage sections
│   └── ui/                   ← Cards, EasterEgg
├── data/index.ts             ← ⭐ SOURCE OF TRUTH
├── lib/
│   ├── utils.ts
│   └── supabase/
│       ├── schema.sql        ← Run in Supabase SQL Editor
│       └── client.ts         ← Uncomment after npm install @supabase/supabase-js
└── types/index.ts
```

## Supabase Setup (Backend)

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to SQL Editor → paste `src/lib/supabase/schema.sql` → Run
3. Copy your URL + anon key to `.env.local` (see `.env.local.example`)
4. `npm install @supabase/supabase-js`
5. Uncomment the helpers in `src/lib/supabase/client.ts`
6. Wire up forms to use the helpers

## Design System V3

```
Background:   #050505
Surface:      #0F0F0F
Elevated:     #171717
Accent:       #7C3AED (purple — calm, premium)
Success:      #10B981 (green)
Danger:       #EF4444
Warning:      #F59E0B
Border:       rgba(255,255,255,0.06)
Fonts:        Geist (headings) · Inter (body) · JetBrains Mono (code)
```

## Personal Brand V3

> Full-Stack Developer · AI Engineer · Builder of AI Agents ·
> Multi-Step Agentic AI Systems Developer · Automation & Workflow Architect

## Update Content

Edit `/src/data/index.ts` to update everything:
- Projects (name, progress, stage, metrics)
- Build logs
- Experiments
- Decisions / polls
- Idea vault
- Changelog
- Deployment timeline

## Admin Panel

`/admin` · Password: `deploy2024` · Change in `/src/app/admin/page.tsx`

## Easter Egg

↑ ↑ ↓ ↓ ← → ← → B A → Founder Mode Terminal

## Production Checklist

- [ ] Replace Discord/WhatsApp placeholder URLs
- [ ] Replace social media handles
- [ ] Replace email address
- [ ] Run Supabase schema + wire up forms
- [ ] Add Resend for email subscriptions
- [ ] Add PostHog for analytics
- [ ] Deploy to Vercel: `npx vercel`
