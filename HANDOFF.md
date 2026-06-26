# Fel-Pro / DRiV Multi-Brand Post-Purchase Prototype — Handoff

A stylized, dark "activation"-style post-purchase experience page that a
customer reaches by scanning a QR code in the product box. Built from the
**Fel-Pro Post-Purchase Wireframes** (claude.ai/design) and evolved into a
**multi-brand themed prototype** for five DRiV brands.

`conversation.jsonl` (included in this zip) is the full transcript of the build.

---

## Stack
- **Next.js 16** (App Router, React 19, Turbopack)
- **Tailwind CSS v4** (theme tokens in `src/app/globals.css`)
- **TypeScript**, self-hosted fonts via `next/font`
- Dev port **3700**

## Run
```bash
npm install
npm run dev      # http://localhost:3700
npm run build    # production build
```
> Turbopack's dev cache can serve stale CSS after big token edits — if styles
> look wrong, `rm -rf .next` and restart `npm run dev`.

---

## What it is / key features
- **Dark "activation" theme**: pure-black (`#000`) background, animated brand→black
  radial gradient pooled bottom-left, animated film **grain** overlay, glass/dark
  surfaces, large product shot floating in the hero with a brand-colored glow.
- **Brand switcher** (slim top bar): **MOOG · Wagner · Fel-Pro · Walker · Monroe**.
  Default = Fel-Pro. Persists to `localStorage`. Switching re-themes everything via
  a single `[data-brand="…"]` attribute.
- **Per-brand theming** (typography, color, logo, product, gradient) — see below.
- **Sections**: Header (nav: "Visit [brand] site ↗" + "Find my part"), gold/brand
  Thank-You banner (brand font + brand name), Hero (50/50, fixed-height stage,
  product + brand glow), Documents & Resources (PDF-style CSS thumbnails),
  How-To Videos (lifestyle posters + 40% overlay), Tech Tips & Articles
  (lifestyle posters + per-brand "from [logo] ↗" source tags), Complete the Job
  (4 distinct part renders on a dark spotlight tile), Feedback form, Footer.
- **Two experiences** (Traditional / Agentic) exist in code; the toggle is
  **currently hidden** (`ExperienceShell`), so it runs in Traditional mode.
  Agentic adds an AI search in the hero + a scripted conversational assistant
  (bottom-right). The assistant is a **scripted stand-in** (`src/lib/agent-engine.ts`),
  isolated so it can later be swapped for a real Claude API endpoint.

---

## Architecture / where things live
- `src/components/experience-shell.tsx` — top-level orchestrator: brand state,
  `[data-brand]` wrapper, gradient + grain layers, section order.
- `src/lib/brands.ts` — **the brand registry**. Each brand carries: label,
  swatch, logo (+ `logoDark` reversed/white for dark bg), `product`
  (title/partNo/blurb/image), `lifestyle` photo.
- `src/lib/product.ts` — shared data: `DOCUMENTS`, `VIDEOS`, `VIDEO_THUMBS`,
  `TECH_TIPS`, `TECH_THUMBS`, `RELATED_PARTS`, `FEEDBACK_TYPES`, plus the default
  `PRODUCT` used by the agent engine.
- `src/components/sections.tsx` — all presentational sections + primitives
  (`Header`, `ThankYouBanner`, `ProductHero`, `Documents`, `Videos`, `Articles`,
  `RelatedParts`, `Footer`, `Chip`, `DocThumb`, `Carousel`, etc.).
- `src/app/globals.css` — **the theme engine**. Neutral tokens flipped to dark
  for all brands in the general `[data-brand]` block; each brand only overrides
  primary/accent/fonts (+ a couple specials). The `.brand-gradient` and `.grain`
  background layers and the `font-display` utility live here too.

### Theming model (important)
Components use semantic Tailwind utilities like `bg-felpro-red`, `text-on-primary`,
`bg-paper`, `text-ink`, `border-header-rule`, `font-display`. Those resolve to CSS
variables. Each brand block overrides those variables, so the whole page re-themes
with **zero component changes**. Key per-brand tokens:
- `--color-felpro-red` = brand **primary** (pills, links, accents, gradient via `--brand-glow`)
- `--color-felpro-gold` / `-ink` = **banner** color/text
- `--color-on-primary` = readable text on primary (white, or dark for Monroe yellow)
- `--brand-glow` = gradient/product-light color (Wagner overrides to red)
- `--font-display-active` / `-weight` / `-transform`, `--subhead-tracking`,
  `--font-body-active`

### Per-brand summary
| Brand | Heading font | Body | Primary | Banner | Notes |
|---|---|---|---|---|---|
| Fel-Pro | Anton | Open Sans | red `#e2231a` | red | default |
| MOOG | Changa 800 | Inter | blue `#0030a0` | yellow | mixed-case headings, no subhead kerning |
| Wagner | Montserrat 800 | Roboto | blue `#203a70` | blue | gradient glow = red `#cc2b27` |
| Walker | Oswald 700 | Roboto | blue `#0060aa` | blue | |
| Monroe | Jost 700 | Roboto | yellow `#ffd100` | yellow | dark on-primary text |

Fonts are all Google Fonts (Futura/Gotham → Montserrat/Jost substitutes).

---

## Assets
- Logos: `public/brands/<brand>.png` (+ `-dark.png` white versions for Wagner/Walker/Fel-Pro).
- Hero products: `public/products/<brand>.png` (transparent renders, from the DRiV figs).
- Complete-the-Job parts: `public/parts/{gasket,plug,hub,pads}.png`.
- Lifestyle (legacy, per-brand): `public/lifestyle/<brand>.jpg`.
- **Video thumbnails**: `public/videos/v1.jpg`–`v5.jpg` (CURRENTLY PLACEHOLDERS).
- **Tech-tip thumbnails**: `public/tech/t1.jpg`–`t5.jpg` (CURRENTLY PLACEHOLDERS).

---

## Open TODOs / next steps
1. **Replace placeholder photos**: drop real photos over `public/videos/v1–v5.jpg`
   and `public/tech/t1–t5.jpg` (order = card order; rotated per brand).
2. **MOOG product image** is a tie-rod render labeled "Ball Joint" — swap a true
   ball-joint shot into `public/products/moog.png` for a better hero fill.
3. **Wire the assistant to real Claude** (replace `respondToQuery` / feedback flow
   in `agent-engine.ts` with a server action calling the Anthropic API); re-enable
   the Traditional/Agentic toggle in `experience-shell.tsx`.
4. **Real feedback backend** (form + agent → email/Salesforce; SKU posts silently).
5. **Deploy**: Vercel recommended (auto-detects Next.js).
6. **GitHub**: initial commit was pushed to
   `https://github.com/tonysampogna/Fel-Pro-Post-Purchase-Experience` — all the
   later styling/branding work is local only and still needs to be pushed.

## Constraints learned during the build
- Pasted images in chat are NOT accessible as files — assets must be saved to disk.
- No internet image download (can't fetch web stock photography).
- The DRiV `.fig` files were the asset source (decoded fig-kiwi + zstd; images
  matched to brands via binary SHA-1 hashes).
