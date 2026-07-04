# ClearLens — AI Transparency & Trust Dashboard

**A conceptual product proposal — built as an extension of Google Photos.**

ClearLens gives users a single, clear view of how AI works with their photos: what each
feature does, the data it uses, why it's needed, how long it's kept, and how to control it.
It's designed to feel like a natural part of Google Photos — not a privacy settings page.

> _"Instead of asking users to simply trust AI, ClearLens helps them understand it."_

Prepared by **Tarak Reddy** · Product Management Case Study.

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
npm run build
npm run start
```

Deploy-ready for **Vercel** — no configuration required. Import the repo and deploy.

---

## The user journey (demo script)

1. **Landing** (`/`) — the proposal's hero and Understand → Trust → Control narrative.
2. **Google Photos Home** (`/photos`) — a user notices an AI-generated Memory and taps
   **"Why am I seeing this?"**.
3. **Explainability card** — a contextual explanation of how AI used their data, with a path
   into ClearLens.
4. **ClearLens Dashboard** (`/dashboard`) — Transparency Score, feature cards, quick stats.
5. **Feature Detail** (`/dashboard/features/[slug]`) — overview, purpose, AI model, data,
   retention, benefits, risks, controls. Pause or delete AI data.
6. **Permissions Center** (`/dashboard/permissions`) — feature-level consent with privacy
   impact and benefit for each control.
7. **AI Activity Timeline** (`/dashboard/timeline`) — a transparent, auditable log.
8. **Transparency Insights** (`/dashboard/insights`) — Recharts analytics tied to the
   proposal's success metrics.
9. **Delete AI Data** (`/dashboard/delete`) — a safe, reversible erase flow that never
   touches photos.

### Guided Demo mode

Toggle **Guided Demo** in the top bar. Non-intrusive tips appear on each screen explaining
the product decisions behind it (e.g. _"Feature-level controls provide meaningful consent
instead of generic privacy settings."_). It never blocks navigation and can be turned off
anytime.

---

## Special feature — Transparency Score

A score out of 100 built from four factors: Permissions Reviewed, Features Explained,
Settings Updated, and Recent AI Activity Reviewed. Reviewing permissions in the app raises
the score live.

---

## Tech stack

- **Next.js 15** (App Router) + **TypeScript** (strict)
- **Tailwind CSS** — Google Material Design 3 palette, Inter typography
- **Framer Motion** — page/card/timeline/chart animations, micro-interactions
- **Lucide Icons** — the only icon set used
- **Recharts** — Insights analytics
- Self-contained UI primitives (Button, Card, Switch, Dialog, Toast, Tooltip, Progress) —
  no CLI generation step, so `npm install` just works.

## Project structure

```
app/                     # App Router pages
  page.tsx               # Landing
  photos/                # Google Photos home
  dashboard/             # ClearLens shell + routes
    features/[slug]/     # Feature detail
    timeline/ permissions/ insights/ delete/
components/
  brand/ demo/ features/ dashboard/ layout/ photos/ providers/ ui/
data/                    # Realistic mock data
hooks/                   # useCountUp, useMounted
lib/                     # utils, color tokens, icon map
types/                   # Shared TypeScript types
public/
```

## Design & accessibility

- White background, Google Blue / Green / Yellow / Red used subtly. No dark mode.
- Rounded cards, soft shadows, generous whitespace, large type, glass only in headers.
- Keyboard navigable, ARIA labels on interactive controls, visible focus rings,
  `prefers-reduced-motion` respected.
- Fully responsive across desktop, tablet and mobile.

---

_Conceptual prototype. Not an official Google product. Google Photos and related names are
used illustratively for a product-management case study._
