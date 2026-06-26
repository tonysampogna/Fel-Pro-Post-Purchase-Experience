"use client";

import { BRANDS, type BrandId } from "@/lib/brands";

/* Prototype meta-control: a slim top bar to switch the active brand theme.
   Lives outside the [data-brand] wrapper so it stays neutral while the page
   re-themes beneath it. */
export function BrandSwitcher({
  brand,
  onChange,
}: {
  brand: BrandId;
  onChange: (brand: BrandId) => void;
}) {
  return (
    <div className="no-scrollbar flex items-center gap-3 overflow-x-auto bg-[#1b1b1b] px-4 py-2 lg:px-9">
      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
        Brand
      </span>
      <div className="flex gap-1.5">
        {BRANDS.map((b) => {
          const active = b.id === brand;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => onChange(b.id)}
              aria-pressed={active}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                active ? "bg-white text-[#1b1b1b]" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span
                className="size-2 shrink-0 rounded-full ring-1 ring-white/20"
                style={{ background: b.swatch }}
              />
              {b.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
