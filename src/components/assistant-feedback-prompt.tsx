"use client";

import { SparkleIcon } from "@/components/icons";
import { useAgent } from "./agent/agent-provider";

/* Agentic experience: the static form is replaced by a prompt to start a
   conversation. The assistant then collects the same details conversationally. */
export function AssistantFeedbackPrompt() {
  const { startFeedback } = useAgent();

  return (
    <section className="mt-12 lg:mt-16 lg:border-t lg:border-line lg:pt-10">
      <div className="-mx-5 bg-paper-2 px-5 py-7 text-center lg:mx-0 lg:rounded-xl lg:px-6 lg:py-8">
        <span className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-felpro-red text-on-primary">
          <SparkleIcon className="size-6" />
        </span>
        <h2 className="font-display text-[20px] text-ink-strong lg:text-[24px]">
          Questions or feedback?
        </h2>
        <p className="mx-auto mt-1.5 max-w-[420px] text-[13px] leading-relaxed text-muted-2">
          Skip the form — chat with the Fel-Pro assistant. It&apos;ll grab the
          details and pass them to our team, with your part number attached
          automatically.
        </p>
        <button
          type="button"
          onClick={startFeedback}
          className="mt-4 inline-flex h-11 items-center gap-2 rounded-lg bg-white px-6 text-sm font-bold text-[#111114] transition-colors hover:bg-felpro-red hover:text-on-primary"
        >
          <SparkleIcon className="size-4" />
          Start a conversation
        </button>
      </div>
    </section>
  );
}
