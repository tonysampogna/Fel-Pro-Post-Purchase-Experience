"use client";

import { useState } from "react";
import { SparkleIcon } from "@/components/icons";
import { useAgent } from "./agent/agent-provider";

const SUGGESTIONS = [
  { label: "Installation guide", query: "How do I install this gasket set?" },
  { label: "Find my part", query: "Find the right part for my engine" },
  { label: "Order more", query: "I want to order more of this part" },
  { label: "Warranty", query: "How do I register my warranty?" },
];

/* AI search above the content. Submitting a query opens the assistant and
   moves the results + next steps into the chat window. */
export function AiSearch() {
  const { ask } = useAgent();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    ask(q);
    setQ("");
  };

  return (
    <section className="mb-8 rounded-2xl border border-line-2 bg-paper-2 p-4 lg:mb-10 lg:p-5">
      <div className="mb-2.5 flex items-center gap-2">
        <SparkleIcon className="size-4 text-felpro-red" />
        <span className="text-[13px] font-bold text-ink-strong lg:text-sm">
          Ask anything about this product
        </span>
      </div>

      <form onSubmit={submit} className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search guides, find your part, reorder…"
          className="h-11 flex-1 rounded-xl border border-input-line bg-paper px-4 text-[13px] text-ink-soft outline-none focus:border-felpro-red lg:text-sm"
        />
        <button
          type="submit"
          className="h-11 shrink-0 rounded-xl bg-felpro-red px-5 text-[13px] font-bold text-white transition-colors hover:bg-felpro-red/90 lg:text-sm"
        >
          Ask
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => ask(s.query)}
            className="rounded-full border border-line-2 bg-paper px-3 py-1 text-[12px] font-medium text-muted transition-colors hover:border-felpro-red hover:text-felpro-red"
          >
            {s.label}
          </button>
        ))}
      </div>
    </section>
  );
}
