"use client";

export type Mode = "traditional" | "agentic";

/* Inline pill that lives in the navigation bar to switch between the two
   experiences. */
export function ModeToggle({
  mode,
  onChange,
}: {
  mode: Mode;
  onChange: (mode: Mode) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Experience mode"
      className="flex items-center gap-0.5 rounded-full border border-line-2 bg-paper-2 p-0.5"
    >
      <Segment active={mode === "traditional"} onClick={() => onChange("traditional")}>
        Traditional
      </Segment>
      <Segment active={mode === "agentic"} onClick={() => onChange("agentic")}>
        Agentic
      </Segment>
    </div>
  );
}

function Segment({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide transition-colors lg:px-4 lg:py-1.5 lg:text-xs ${
        active ? "bg-felpro-red text-on-primary" : "text-muted-2 hover:text-ink-soft"
      }`}
    >
      {children}
    </button>
  );
}
