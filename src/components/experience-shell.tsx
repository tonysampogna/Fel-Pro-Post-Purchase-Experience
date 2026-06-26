"use client";

import { useEffect, useState } from "react";
import {
  Articles,
  Documents,
  Footer,
  Header,
  ProductHero,
  RelatedParts,
  ThankYouBanner,
  Videos,
} from "./sections";
import { FeedbackForm } from "./feedback-form";
import { AssistantFeedbackPrompt } from "./assistant-feedback-prompt";
import { AiSearch } from "./ai-search";
import { type Mode } from "./mode-toggle";
import { BrandSwitcher } from "./brand-switcher";
import { BrandLogo } from "./brand-logo";
import { AgentProvider } from "./agent/agent-provider";
import { AgentWidget } from "./agent/agent-widget";
import { DEFAULT_BRAND, getBrand, type BrandId } from "@/lib/brands";

const MODE_KEY = "felpro-experience-mode";
const BRAND_KEY = "felpro-brand";

/* Top-level orchestrator. Holds two independent pieces of state:
   - mode  → Traditional vs. Agentic experience (swaps feature components)
   - brand → which brand theme is active (drives the [data-brand] CSS theme)
   Shared content/structure is identical across both. */
export function ExperienceShell() {
  const [mode, setMode] = useState<Mode>("traditional");
  const [brand, setBrand] = useState<BrandId>(DEFAULT_BRAND);

  // Restore last-used choices after hydration (avoids an SSR mismatch).
  useEffect(() => {
    const m = localStorage.getItem(MODE_KEY);
    if (m === "agentic" || m === "traditional") setMode(m);
    const b = localStorage.getItem(BRAND_KEY) as BrandId | null;
    if (b) setBrand(b);
  }, []);

  const changeBrand = (next: BrandId) => {
    setBrand(next);
    localStorage.setItem(BRAND_KEY, next);
  };

  const agentic = mode === "agentic";
  const activeBrand = getBrand(brand);

  return (
    <AgentProvider>
      {/* Prototype brand switcher — neutral, sits outside the themed wrapper. */}
      <BrandSwitcher brand={brand} onChange={changeBrand} />

      {/* Everything below re-themes via the active brand's CSS variables.
          Fluid: the page fills the browser width at every size. */}
      <div data-brand={brand} className="flex min-h-screen w-full flex-col">
        {/* Animated brand→black gradient + film grain behind all content. */}
        <div className="brand-gradient" aria-hidden />
        <div className="grain" aria-hidden />
        {/* Traditional/Agentic toggle hidden for now. */}
        <Header logo={<BrandLogo brand={activeBrand} />} brandName={activeBrand.label} />
        <ThankYouBanner brandName={activeBrand.label} />
        <ProductHero
          product={activeBrand.product}
          infoFooter={agentic ? <AiSearch /> : undefined}
        />

        <main className="px-5 py-7 lg:px-9 lg:py-9 xl:px-12">
          <Documents />
          <Videos brand={activeBrand} />
          <Articles brand={activeBrand} />
          <RelatedParts brand={activeBrand} />
          {agentic ? <AssistantFeedbackPrompt /> : <FeedbackForm />}
        </main>

        <Footer />

        {agentic && <AgentWidget />}
      </div>
    </AgentProvider>
  );
}
