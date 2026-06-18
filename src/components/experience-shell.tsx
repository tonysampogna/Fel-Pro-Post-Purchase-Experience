"use client";

import { useEffect, useState } from "react";
import {
  Articles,
  Documents,
  Footer,
  Header,
  ProductImage,
  ProductIntro,
  ThankYouBanner,
  Videos,
} from "./sections";
import { FeedbackForm } from "./feedback-form";
import { AssistantFeedbackPrompt } from "./assistant-feedback-prompt";
import { AiSearch } from "./ai-search";
import { ModeToggle, type Mode } from "./mode-toggle";
import { AgentProvider } from "./agent/agent-provider";
import { AgentWidget } from "./agent/agent-widget";

const STORAGE_KEY = "felpro-experience-mode";

/* Top-level orchestrator. Holds the Traditional/Agentic mode and swaps the
   mode-specific pieces (AI search, feedback form vs. assistant prompt, the
   floating agent) while keeping all shared content identical. */
export function ExperienceShell() {
  const [mode, setMode] = useState<Mode>("traditional");

  // Restore the last-used mode after hydration (avoids an SSR mismatch).
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "agentic" || saved === "traditional") setMode(saved);
  }, []);

  const change = (next: Mode) => {
    setMode(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  const agentic = mode === "agentic";

  return (
    <AgentProvider>
      {/* Fluid: the page fills the browser width at every size. */}
      <div className="flex min-h-screen w-full flex-col bg-paper">
        <Header toggle={<ModeToggle mode={mode} onChange={change} />} />
        <ThankYouBanner />
        <ProductImage />
        <ProductIntro />

        <main className="px-5 py-7 lg:px-9 lg:py-9 xl:px-12">
          {agentic && <AiSearch />}
          <Documents />
          <Videos />
          <Articles />
          {agentic ? <AssistantFeedbackPrompt /> : <FeedbackForm />}
        </main>

        <Footer />
      </div>

      {agentic && <AgentWidget />}
    </AgentProvider>
  );
}
