# Fel-Pro — Post-Purchase Experience Page

A responsive post-purchase page a customer reaches by scanning the QR code in
the product box. Built from the **Fel-Pro Post-Purchase Wireframes** handoff
(claude.ai/design).

## Two experiences (toggle pill at the top)

- **Traditional** — the static documents/videos/links page plus a feedback
  form. This is the original wireframe implementation.
- **Agentic** — adds an **AI search** above the content and a conversational
  **assistant** in the bottom-right corner. Search queries open the assistant
  and surface results + next steps there; the feedback form is replaced by a
  "start a conversation" prompt, and the assistant collects the same details
  (type, name, email, subject, comments, consent) conversationally.

The selected mode is remembered in `localStorage`. The assistant is currently a
**scripted** stand-in (keyword intents + a feedback state machine in
`src/lib/agent-engine.ts`) — it's isolated so the routing in
`src/components/agent/agent-provider.tsx` can call a real Claude endpoint later
without touching the UI.

The "hybrid document library" direction:

- **Documents & Resources** render as a tight list (PDF chip + size + _View
  document →_).
- **How-To Videos** render as preview cards — a horizontal snap-carousel on
  mobile, a 4-up grid on desktop.
- **More from Fel-Pro** link-outs render as CTA cards (same carousel → grid
  pattern) pointing at felpro.com.
- A **feedback form** module sits beneath the resources; the SKU is intended to
  post silently to Salesforce.

Mobile is the primary entry (QR scan); the same content reflows to the desktop
layout at the Tailwind `lg` breakpoint.

## Stack

- Next.js 16 (App Router, React 19, Turbopack)
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- TypeScript

## Develop

```bash
npm install
npm run dev      # http://localhost:3700
```

```bash
npm run build    # production build
npm run lint
```

## Layout

- `src/app/page.tsx` — the whole page (server component): header, thank-you
  banner, product intro, documents, videos, link-outs, feedback, footer, plus
  small local primitives (`Chip`, `Input`, `Carousel`, `Dots`).
- `src/app/globals.css` — Fel-Pro palette + type tokens and the `.hatch` /
  `.no-scrollbar` helpers.
- `public/fel-pro-logo.png` — brand logo from the handoff bundle.

## Notes

Media areas (product shot, document thumbnails, video posters) are wireframe
placeholders rendered as diagonal hatch fills — drop in real assets where the
`.hatch` elements live. The feedback form uses native, semantic inputs and is
not yet wired to a backend.
