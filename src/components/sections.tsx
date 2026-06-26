import Image from "next/image";
import {
  DOCUMENTS,
  VIDEOS,
  VIDEO_THUMBS,
  TECH_TIPS,
  TECH_THUMBS,
  RELATED_PARTS,
  type TipSource,
} from "@/lib/product";
import { BRANDS, type Brand, type BrandProduct } from "@/lib/brands";
import { ExternalLinkIcon } from "./icons";

/* Presentational sections shared by both experiences. Mode-specific pieces
   (feedback form, AI search, agent prompt) live in their own files. */

export function Header({
  toggle,
  logo,
  brandName = "",
}: {
  toggle?: React.ReactNode;
  logo?: React.ReactNode;
  brandName?: string;
}) {
  return (
    <header className="relative flex items-center justify-between border-b-[3px] border-header-rule bg-header-bg px-5 py-3 backdrop-blur-md lg:px-9 lg:py-4">
      <div className="shrink-0">{logo}</div>

      {/* Experience toggle, centered in the nav bar. */}
      {toggle && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="pointer-events-auto">{toggle}</div>
        </div>
      )}

      <div className="flex shrink-0 items-center">
        <nav className="hidden items-center gap-7 font-mono text-xs uppercase text-header-fg lg:flex">
          <a
            href="#"
            className="flex items-center gap-1 transition-colors hover:text-[color:var(--color-header-rule)]"
          >
            Visit {brandName} site
            <ExternalLinkIcon className="size-3.5" />
          </a>
          <a href="#" className="transition-colors hover:text-[color:var(--color-header-rule)]">
            Find my part
          </a>
        </nav>
        <button
          type="button"
          aria-label="Open menu"
          className="flex h-4 w-[22px] flex-col justify-between lg:hidden"
        >
          <span className="h-0.5 bg-[#bbb]" />
          <span className="h-0.5 bg-[#bbb]" />
          <span className="h-0.5 bg-[#bbb]" />
        </button>
      </div>
    </header>
  );
}

export function ThankYouBanner({ brandName }: { brandName: string }) {
  return (
    <div className="bg-felpro-gold px-5 py-2 text-center font-display text-[13px] tracking-[0.08em] text-felpro-gold-ink lg:py-2.5 lg:text-[15px]">
      ✓ THANK YOU FOR CHOOSING {brandName}
    </div>
  );
}

export function ProductHero({
  product,
  infoFooter,
}: {
  product: BrandProduct;
  infoFooter?: React.ReactNode;
}) {
  return (
    <section className="px-5 py-8 lg:px-9 lg:py-12">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
        {/* Large standalone product shot floating on the gradient. Fixed-height
            stage keeps the hero identical across brands; products scale to fit. */}
        <div className="relative flex h-[320px] items-center justify-center lg:h-[520px]">
          {/* Soft brand-colored light behind the product, echoing the gradient. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 42% 62%, color-mix(in srgb, var(--brand-glow) 40%, transparent), transparent 62%)",
              filter: "blur(40px)",
            }}
          />
          <Image
            src={product.image.src}
            alt={product.title}
            width={product.image.width}
            height={product.image.height}
            priority
            className="relative max-h-full w-auto max-w-full object-contain drop-shadow-[0_30px_55px_rgba(0,0,0,0.65)]"
          />
        </div>

        {/* Product information */}
        <div>
          <h1 className="font-display text-[28px] leading-[1] text-ink lg:text-[44px]">
            {product.title}
          </h1>
          <div className="mt-3 inline-block rounded-full bg-felpro-red px-3.5 py-1 font-mono text-[11px] text-on-primary lg:mt-3.5 lg:py-1.5 lg:text-xs">
            {product.partNo}
          </div>
          <p className="mt-3.5 max-w-[560px] text-[15px] leading-relaxed text-white lg:mt-4 lg:text-[17px]">
            {product.blurb}
          </p>
        </div>
      </div>

      {/* Full-width slot below the image + info (agentic AI search). */}
      {infoFooter}
    </section>
  );
}

export function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-display text-[24px] tracking-[var(--subhead-tracking,0.05em)] text-ink lg:text-[32px] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Documents() {
  return (
    <section id="documents" className="scroll-mt-4">
      <SectionTitle className="mb-4 lg:mb-5">Documents &amp; Resources</SectionTitle>
      <div className="flex flex-col gap-2">
        {DOCUMENTS.map((doc) => (
          <a
            key={doc.name}
            href="#"
            className="group flex items-center gap-3 rounded-[8px] bg-paper px-3 py-3 transition-colors hover:bg-[#242424] lg:gap-3.5 lg:px-4"
          >
            <DocThumb />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] text-ink-soft lg:text-sm">
                {doc.name}
              </span>
              <span className="mt-1 flex items-center gap-2">
                <Chip>PDF</Chip>
                <span className="font-mono text-[10px] text-faint">
                  <span className="hidden lg:inline">{doc.meta} · </span>
                  {doc.size}
                </span>
              </span>
            </span>
            <span className="shrink-0 whitespace-nowrap text-[11px] font-bold text-white lg:text-[13px]">
              View document →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Videos({ brand }: { brand: Brand }) {
  // Rotate the shared mechanic-photo pool per brand so all five get used.
  const offset = Math.max(0, BRANDS.findIndex((b) => b.id === brand.id));
  return (
    <section id="videos" className="mt-12 scroll-mt-4 lg:mt-16">
      <SectionTitle className="mb-4 lg:mb-5">How-To Videos</SectionTitle>
      <Carousel>
        {VIDEOS.map((v, i) => (
          <a
            key={v.title}
            href="#"
            className="group w-[170px] shrink-0 snap-start overflow-hidden rounded-[10px] bg-paper transition-colors hover:bg-[#242424] lg:w-auto"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={VIDEO_THUMBS[(offset + i) % VIDEO_THUMBS.length]}
                alt=""
                fill
                sizes="240px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40" />
              <span className="absolute left-1/2 top-1/2 flex size-[34px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-felpro-red text-[12px] text-on-primary shadow-lg transition-transform group-hover:scale-110">
                ▶
              </span>
              <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-px font-mono text-[9px] text-white">
                {v.duration}
              </span>
            </div>
            <div className="min-h-[42px] px-2.5 py-2 text-[11px] leading-tight text-ink-soft lg:min-h-[44px] lg:text-xs">
              {v.title}
            </div>
          </a>
        ))}
      </Carousel>
      <Dots className="lg:hidden" />
    </section>
  );
}

export function Articles({ brand }: { brand: Brand }) {
  const offset = Math.max(0, BRANDS.findIndex((b) => b.id === brand.id));
  return (
    <section className="mt-12 lg:mt-16">
      <SectionTitle className="mb-4 lg:mb-5">Tech Tips &amp; Articles</SectionTitle>
      <Carousel>
        {TECH_TIPS.map((tip, i) => (
          <a
            key={tip.title}
            href={tip.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-[170px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] bg-paper transition-colors hover:bg-[#242424] lg:w-auto"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={TECH_THUMBS[(offset + i) % TECH_THUMBS.length]}
                alt=""
                fill
                sizes="240px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
            <div className="flex flex-1 flex-col p-2.5 lg:p-3">
              <div>
                <Chip>{tip.type}</Chip>
              </div>
              <div className="mt-2 min-h-[30px] text-xs leading-tight text-ink-soft lg:min-h-[34px] lg:text-[13px]">
                {tip.title}
              </div>
              <SourceTag source={tip.source} brand={brand} />
            </div>
          </a>
        ))}
      </Carousel>
      <Dots className="lg:hidden" />
    </section>
  );
}

/* Source attribution. Brand content shows the active brand's logo; other sites
   show their name. Both link out — no "from" label, just the source + icon. */
function SourceTag({ source, brand }: { source: TipSource; brand: Brand }) {
  const mark = brand.logoDark ?? brand.logo;
  return (
    <span className="mt-auto flex items-center gap-1.5 pt-2.5 text-[11px] font-semibold text-white">
      {source.brand ? (
        <Image
          src={mark.src}
          alt={brand.label}
          width={mark.width}
          height={mark.height}
          className="h-3.5 w-auto"
        />
      ) : (
        <span className="text-ink-soft">{source.name}</span>
      )}
      <ExternalLinkIcon className="size-3 text-white" />
    </span>
  );
}

export function RelatedParts({ brand }: { brand: Brand }) {
  return (
    <section className="mt-12 lg:mt-16">
      <SectionTitle>Complete the Job</SectionTitle>
      <p className="mb-4 mt-1 text-[12px] text-muted-2 lg:mb-5 lg:text-[13px]">
        Because you purchased the {brand.product.title} — parts that pair with
        this repair.
      </p>
      <Carousel>
        {RELATED_PARTS.map((part) => (
          <a
            key={part.partNo}
            href="#"
            className="group w-[170px] shrink-0 snap-start overflow-hidden rounded-[10px] bg-paper transition-colors hover:bg-[#242424] lg:w-auto"
          >
            <div
              className="relative flex aspect-square items-center justify-center overflow-hidden"
              style={{
                background:
                  "radial-gradient(circle at 50% 32%, #2b2b2b 0%, #141414 78%)",
              }}
            >
              <Image
                src={part.image.src}
                alt={part.name}
                width={part.image.width}
                height={part.image.height}
                className="max-h-[62%] w-auto max-w-[74%] object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.55)]"
              />
            </div>
            <div className="p-2.5 lg:p-3">
              <Chip>{part.tag}</Chip>
              <div className="mt-2 min-h-[34px] text-[13px] font-medium leading-tight text-ink-soft">
                {part.name}
              </div>
              <div className="mt-1 font-mono text-[10px] text-faint">
                {part.partNo}
              </div>
              <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[12px] font-bold text-[#111114] transition-colors group-hover:bg-felpro-red group-hover:text-on-primary">
                View part
                <ExternalLinkIcon className="size-3.5" />
              </div>
            </div>
          </a>
        ))}
      </Carousel>
      <Dots className="lg:hidden" />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-1.5 bg-footer px-5 py-5 text-center lg:flex-row lg:px-9 lg:py-6 lg:text-left">
      <span className="font-mono text-[10px] text-footer-ink">
        FEL-PRO® · DRiV INCORPORATED
      </span>
      <span className="font-mono text-[10px] text-footer-ink">
        Privacy Policy · Terms · Contact
      </span>
    </footer>
  );
}

/* ------------------------------ primitives ------------------------------ */

/* PDF-style document thumbnail (CSS only): a paper page with a folded corner,
   text lines, and a brand-colored PDF tag. */
export function DocThumb() {
  return (
    <span className="relative flex size-11 shrink-0 items-center justify-center rounded-[8px] bg-white/[0.06] lg:size-[52px]">
      <span className="relative block h-[74%] w-[58%] rounded-[2px] bg-[#ededed]">
        <span className="absolute right-0 top-0 size-0 border-b-[8px] border-l-[8px] border-b-[#b9b9b9] border-l-transparent" />
        <span className="absolute left-[16%] right-[16%] top-[22%] h-[1.5px] rounded bg-[#bdbdbd]" />
        <span className="absolute left-[16%] right-[34%] top-[38%] h-[1.5px] rounded bg-[#bdbdbd]" />
        <span className="absolute bottom-[12%] left-[16%] rounded-[1.5px] bg-felpro-red px-[3px] py-px text-[5px] font-bold leading-none text-on-primary lg:text-[6px]">
          PDF
        </span>
      </span>
    </span>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-felpro-red px-2 py-0.5 font-mono text-[8px] font-bold tracking-[0.08em] text-on-primary lg:text-[9px]">
      {children}
    </span>
  );
}

export function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-1 font-mono text-[9px] tracking-[0.06em] text-faint">
      {String(children).toUpperCase()}
    </div>
  );
}

export function Input({ className = "", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={`h-[38px] w-full rounded-lg bg-[#282828] px-3 text-[13px] text-ink-soft outline-none focus:bg-[#303030] lg:h-10 ${className}`}
      {...props}
    />
  );
}

/* Mobile = horizontal snap carousel; desktop = 4-up grid. */
export function Carousel({ children }: { children: React.ReactNode }) {
  return (
    <div className="no-scrollbar -mr-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 pr-5 lg:mr-0 lg:grid lg:grid-cols-4 lg:gap-3 lg:overflow-visible lg:pr-0">
      {children}
    </div>
  );
}

export function Dots({ className = "" }: { className?: string }) {
  return (
    <div className={`mt-3 flex justify-center gap-1.5 ${className}`}>
      <span className="h-1.5 w-4 rounded-full bg-felpro-red" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#d8d4cc]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#d8d4cc]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#d8d4cc]" />
    </div>
  );
}
