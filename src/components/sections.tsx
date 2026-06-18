import Image from "next/image";
import { PRODUCT, DOCUMENTS, VIDEOS, ARTICLES } from "@/lib/product";

/* Presentational sections shared by both experiences. Mode-specific pieces
   (feedback form, AI search, agent prompt) live in their own files. */

export function Header({ toggle }: { toggle?: React.ReactNode }) {
  return (
    <header className="relative flex items-center justify-between border-b-[3px] border-felpro-red px-5 py-3 lg:px-9 lg:py-4">
      <Image
        src="/fel-pro-logo.png"
        alt="Fel-Pro"
        width={124}
        height={28}
        priority
        className="h-4 w-auto shrink-0 lg:h-[22px]"
      />

      {/* Experience toggle, centered in the nav bar. */}
      {toggle && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="pointer-events-auto">{toggle}</div>
        </div>
      )}

      <div className="flex shrink-0 items-center">
        <nav className="hidden gap-7 font-mono text-xs text-muted-2 lg:flex">
          <a href="#" className="hover:text-felpro-red">
            PRODUCTS
          </a>
          <a href="#" className="hover:text-felpro-red">
            SUPPORT
          </a>
          <a href="#" className="hover:text-felpro-red">
            WHERE TO BUY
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

export function ThankYouBanner() {
  return (
    <div className="bg-felpro-gold px-5 py-2.5 text-center font-mono text-[10px] font-bold tracking-[0.1em] text-felpro-gold-ink lg:py-3 lg:text-xs lg:tracking-[0.12em]">
      ✓ THANK YOU FOR CHOOSING FEL-PRO
    </div>
  );
}

export function ProductImage() {
  return (
    <div className="hatch flex h-[200px] items-center justify-center border-b border-line font-mono text-[11px] text-faint lg:h-[300px] lg:text-[13px]">
      PRODUCT IMAGE
    </div>
  );
}

export function ProductIntro() {
  return (
    <section className="border-b border-line bg-paper-2 px-5 py-6 lg:px-9 lg:py-8">
      <h1 className="text-[22px] font-bold leading-[1.15] text-ink lg:text-[34px] lg:leading-[1.1]">
        {PRODUCT.title}
      </h1>
      <div className="mt-3 inline-block rounded border border-part-line bg-paper px-3 py-1 font-mono text-[11px] text-part-ink lg:mt-3.5 lg:text-xs lg:py-1.5">
        {PRODUCT.partNo}
      </div>
      <p className="mt-3 max-w-[640px] text-[13px] leading-relaxed text-muted lg:mt-4 lg:text-[15px]">
        {PRODUCT.blurb}
      </p>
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
      className={`text-[13px] font-bold uppercase tracking-[0.04em] text-[#2a2a2a] lg:text-[15px] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Documents() {
  return (
    <section id="documents" className="scroll-mt-4">
      <SectionTitle className="mb-1.5">Documents &amp; Resources</SectionTitle>
      <div>
        {DOCUMENTS.map((doc) => (
          <a
            key={doc.name}
            href="#"
            className="group flex items-center gap-3 border-b border-line-soft py-3 last:border-b-0 lg:gap-3.5"
          >
            <span className="hatch size-8 shrink-0 rounded-[7px] border border-badge-border lg:size-[34px]" />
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
            <span className="shrink-0 whitespace-nowrap text-[11px] font-bold text-felpro-red lg:text-[13px]">
              View document →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Videos() {
  return (
    <section id="videos" className="mt-8 scroll-mt-4 lg:mt-10">
      <SectionTitle className="mb-2.5 lg:mb-3">How-To Videos</SectionTitle>
      <Carousel>
        {VIDEOS.map((v) => (
          <article
            key={v.title}
            className="w-[140px] shrink-0 snap-start overflow-hidden rounded-[10px] border border-line-2 lg:w-auto"
          >
            <div className="hatch relative flex aspect-[4/3] items-center justify-center">
              <span className="flex size-[30px] items-center justify-center rounded-full bg-felpro-red text-[11px] text-white">
                ▶
              </span>
              <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-px font-mono text-[9px] text-white">
                {v.duration}
              </span>
            </div>
            <div className="min-h-[42px] px-2.5 py-2 text-[11px] leading-tight text-ink-soft lg:min-h-[44px] lg:text-xs">
              {v.title}
            </div>
          </article>
        ))}
      </Carousel>
      <Dots className="lg:hidden" />
    </section>
  );
}

export function Articles() {
  return (
    <section className="mt-8 lg:mt-10">
      <SectionTitle className="mb-2.5 lg:mb-3">More from Fel-Pro</SectionTitle>
      <Carousel>
        {ARTICLES.map((title) => (
          <article
            key={title}
            className="w-[150px] shrink-0 snap-start overflow-hidden rounded-[10px] border border-line-2 bg-paper lg:w-auto"
          >
            <div className="hatch aspect-[4/3]" />
            <div className="p-2.5 lg:p-3">
              <Chip>ARTICLE</Chip>
              <div className="mt-2 min-h-[30px] text-xs leading-tight text-ink-soft lg:min-h-[34px] lg:text-[13px]">
                {title}
              </div>
              <div className="mt-2 text-[11px] font-bold text-felpro-red lg:mt-2.5">
                View on felpro.com ↗
              </div>
            </div>
          </article>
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

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded border border-badge-border bg-badge-bg px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.08em] text-muted-2 lg:text-[9px]">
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
      className={`h-[38px] w-full rounded-lg border border-input-line bg-paper px-3 text-[13px] text-ink-soft outline-none focus:border-felpro-red lg:h-10 ${className}`}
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
