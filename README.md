# Fewdot — website

Marketing site for **Fewdot 2.0**: a Bengaluru creative production house (since 2013) becoming a connected family of AI and business products.

Built with **Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Motion · Lucide**.

## Design system

Generated with the **UI/UX Pro Max** skill — see [`design-system/fewdot/MASTER.md`](design-system/fewdot/MASTER.md).

- **Pattern:** Trust & Authority + Conversion (hero → proof → solution → clear CTA)
- **Style:** Motion-Driven with Bento Grid product layout
- **Colour:** Indigo primary `#6366F1` (buttons use `#4F46E5` for AA contrast), emerald CTA accent, navy ink sections, lavender `#F5F3FF` background
- **Type:** DM Sans (headings + body) and JetBrains Mono for eyebrow labels
- **Motion:** scroll reveal + stagger, respects `prefers-reduced-motion`

Tokens live in `src/app/globals.css` (`@theme`).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

| Route | Content |
| --- | --- |
| `/` | Hero ecosystem, proof stats + client logos, Then→Now, product bento, interactive AI Commerce Studio, solutions tabs, creative legacy, founder, vision, resources, FAQ, CTA |
| `/products`, `/products/[slug]` | All six products + detail pages with concept UI and early-access form |
| `/solutions` | Commerce, creative teams, sales, people ops, IT & security |
| `/creative-legacy` | Filterable portfolio, services, clients |
| `/company` | Story, journey, founder, vision, mission & values, careers |
| `/resources`, `/resources/[slug]` | Articles |
| `/contact` | Contact details + form |
| `/legal/[slug]` | Privacy, terms, AI policy, refunds (placeholders) |

All copy and product data is in `src/lib/data.ts`.

## Images

- `public/fewdot/` — Fewdot's own portfolio and client logos (from fewdot.com)
- `public/images/` — free Unsplash photos

## Before launch

- Forms (contact, early access, newsletter) validate client-side but are **not wired to a backend** yet — connect them to an email/CRM service.
- Replace the founder monogram with an approved portrait (`src/components/Founder.tsx`).
- Legal pages contain placeholder text.
