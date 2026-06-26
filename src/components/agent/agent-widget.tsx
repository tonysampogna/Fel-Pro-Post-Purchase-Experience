"use client";

import { useEffect, useRef, useState } from "react";
import type { AgentCard, AgentMessage } from "@/lib/agent-engine";
import { CloseIcon, SendIcon, SparkleIcon } from "@/components/icons";
import { useAgent } from "./agent-provider";

export function AgentWidget() {
  const { open, messages, isTyping, openAgent, close, ask, selectChip } = useAgent();
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping, open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    ask(draft);
    setDraft("");
  };

  return (
    <>
      {/* Launcher */}
      {!open && (
        <button
          type="button"
          onClick={openAgent}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-white py-3 pl-3.5 pr-4 text-[#111114] shadow-lg shadow-black/30 transition-colors hover:bg-felpro-red hover:text-on-primary active:scale-95 sm:bottom-6 sm:right-6"
          aria-label="Open the Fel-Pro assistant"
        >
          <SparkleIcon className="size-5" />
          <span className="text-sm font-bold">Ask Fel-Pro AI</span>
        </button>
      )}

      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Fel-Pro assistant"
          className="fixed inset-x-3 bottom-3 top-[112px] z-50 flex flex-col overflow-hidden rounded-2xl border border-line-2 bg-paper shadow-2xl shadow-black/25 sm:inset-auto sm:bottom-6 sm:right-6 sm:top-auto sm:h-[560px] sm:max-h-[calc(100vh-3rem)] sm:w-[380px]"
        >
          {/* Header */}
          <div className="flex items-center gap-3 bg-felpro-red px-4 py-3 text-on-primary">
            <span className="flex size-9 items-center justify-center rounded-full bg-white/15">
              <SparkleIcon className="size-5" />
            </span>
            <div className="flex-1">
              <div className="text-sm font-bold leading-tight">Fel-Pro Assistant</div>
              <div className="font-mono text-[10px] text-on-primary/80">AI · replies in seconds</div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close assistant"
              className="flex size-8 items-center justify-center rounded-full hover:bg-white/15"
            >
              <CloseIcon className="size-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-paper-2 p-3.5">
            {messages.map((m, i) => (
              <Bubble
                key={m.id}
                message={m}
                showChips={i === messages.length - 1 && !isTyping}
                onChip={selectChip}
              />
            ))}
            {isTyping && <Typing />}
          </div>

          {/* Composer */}
          <form
            onSubmit={submit}
            className="flex items-center gap-2 border-t border-line bg-paper px-3 py-2.5"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your message…"
              className="h-10 flex-1 rounded-full border border-input-line bg-paper px-4 text-[13px] text-ink-soft outline-none focus:border-felpro-red"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={!draft.trim()}
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-felpro-red text-on-primary transition-opacity disabled:opacity-40"
            >
              <SendIcon className="size-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function Bubble({
  message,
  showChips,
  onChip,
}: {
  message: AgentMessage;
  showChips: boolean;
  onChip: (action: string, label: string) => void;
}) {
  const isAgent = message.role === "agent";

  if (!isAgent) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-felpro-red px-3 py-2 text-[13px] leading-snug text-on-primary">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-felpro-red text-on-primary">
        <SparkleIcon className="size-4" />
      </span>
      <div className="min-w-0 max-w-[85%] space-y-2">
        {message.text && (
          <div className="rounded-2xl rounded-tl-sm border border-line-2 bg-paper px-3 py-2 text-[13px] leading-snug text-ink-soft">
            {message.text}
          </div>
        )}
        {message.cards?.map((c, i) => <ResourceCard key={i} card={c} />)}
        {showChips && message.chips && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {message.chips.map((chip) => (
              <button
                key={chip.action}
                type="button"
                onClick={() => onChip(chip.action, chip.label)}
                className="rounded-full border border-white/40 bg-paper px-3 py-1 text-[12px] font-semibold text-white transition-colors hover:bg-white hover:text-[#111114]"
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ResourceCard({ card }: { card: AgentCard }) {
  const action = card.kind === "ACTION";
  return (
    <a
      href="#"
      className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 transition-colors ${
        action
          ? "border-felpro-red/30 bg-felpro-red/5 hover:bg-felpro-red/10"
          : "border-line-2 bg-paper hover:border-felpro-red/40"
      }`}
    >
      <span className="hatch size-9 shrink-0 rounded-lg border border-badge-border" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="inline-flex items-center rounded-full bg-felpro-red px-2 py-0.5 font-mono text-[8px] font-bold tracking-[0.08em] text-on-primary">
            {card.kind}
          </span>
          {card.meta && (
            <span className="truncate font-mono text-[10px] text-faint">{card.meta}</span>
          )}
        </span>
        <span className="mt-1 block truncate text-[13px] font-medium text-ink-soft">
          {card.label}
        </span>
      </span>
      <span className="shrink-0 whitespace-nowrap text-[11px] font-bold text-white">
        {card.cta}
      </span>
    </a>
  );
}

function Typing() {
  return (
    <div className="flex gap-2">
      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-felpro-red text-on-primary">
        <SparkleIcon className="size-4" />
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-line-2 bg-paper px-3 py-2.5">
        <Dot delay="0ms" />
        <Dot delay="150ms" />
        <Dot delay="300ms" />
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="size-1.5 animate-bounce rounded-full bg-faint"
      style={{ animationDelay: delay, animationDuration: "1s" }}
    />
  );
}
