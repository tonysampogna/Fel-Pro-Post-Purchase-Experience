/* ---------------------------------------------------------------------------
 * Agent engine — pure, deterministic logic for the Fel-Pro assistant.
 *
 * This is a SCRIPTED stand-in for a real LLM: intent detection by keyword and
 * a small feedback state machine. It is intentionally isolated so the routing
 * in `agent-provider` can later call a real Claude endpoint instead of these
 * functions without touching the UI. Replace `respondToQuery` with a server
 * action that calls the Anthropic API and returns the same shape.
 * ------------------------------------------------------------------------- */

import { DOCUMENTS, VIDEOS, ARTICLES, FEEDBACK_TYPES, PRODUCT } from "./product";

export type AgentCard = {
  kind: "PDF" | "VIDEO" | "ARTICLE" | "ACTION";
  label: string;
  meta?: string;
  cta: string;
};

export type Chip = { label: string; action: string };

export type AgentMessage = {
  id: string;
  role: "agent" | "user";
  text?: string;
  cards?: AgentCard[];
  chips?: Chip[];
};

export type AgentReply = { text: string; cards?: AgentCard[]; chips?: Chip[] };

const doc = (name: string): AgentCard => {
  const d = DOCUMENTS.find((x) => x.name === name);
  return {
    kind: "PDF",
    label: name,
    meta: d ? `${d.meta} · ${d.size}` : undefined,
    cta: "View document →",
  };
};

const videoCards = (): AgentCard[] =>
  VIDEOS.map((v) => ({ kind: "VIDEO", label: v.title, meta: v.duration, cta: "Watch →" }));

const article = (title: string): AgentCard => ({
  kind: "ARTICLE",
  label: title,
  cta: "View on felpro.com ↗",
});

/* Quick-reply chips offered after most replies. */
export const STARTER_CHIPS: Chip[] = [
  { label: "Installation help", action: "q:How do I install this gasket set?" },
  { label: "Find my part", action: "q:Find the right part for my engine" },
  { label: "Order more", action: "q:I want to order more of this part" },
  { label: "Send feedback", action: "start-feedback" },
];

const has = (q: string, ...words: string[]) => words.some((w) => q.includes(w));

/** The "search" / general Q&A brain. Returns a reply for any free-text query. */
export function respondToQuery(query: string): AgentReply {
  const q = query.toLowerCase().trim();

  if (has(q, "install", "torque", "how do i", "how to", "fit it", "step")) {
    return {
      text: "Here's everything for installing your Intake Manifold Gasket Set — start with the guide, then follow the torque-sequence video.",
      cards: [doc("Installation Guide"), ...videoCards().slice(0, 2)],
      chips: [
        { label: "All how-to videos", action: "q:show me all the how-to videos" },
        { label: "Order more", action: "q:order more parts" },
      ],
    };
  }

  if (has(q, "video", "watch")) {
    return {
      text: "These how-to videos walk through the whole job:",
      cards: videoCards(),
    };
  }

  if (has(q, "spec", "dimension", "measurement", "size", "thickness")) {
    return {
      text: "The spec sheet has dimensions and torque values for the set.",
      cards: [doc("Product Spec Sheet")],
    };
  }

  if (has(q, "warranty", "register", "registration", "guarantee")) {
    return {
      text: "Here's the warranty info, plus you can register your purchase to activate coverage.",
      cards: [doc("Warranty Information"), article("Warranty Registration")],
    };
  }

  if (has(q, "sds", "safety", "msds", "hazard", "material safety")) {
    return {
      text: "The Safety Data Sheet covers handling and material safety.",
      cards: [doc("Safety Data Sheet (SDS)")],
    };
  }

  if (has(q, "part", "fit", "fitment", "compatib", "finder", "which", "engine", "year", "make", "model")) {
    return {
      text: `Let's confirm fitment. ${PRODUCT.partNo.replace("PART NO. ", "")} fits select GM 4.8 / 5.3 / 6.0L V8 engines — tell me your year, make and model and I'll verify it.`,
      cards: [
        {
          kind: "ACTION",
          label: "Part Finder",
          meta: "Check fitment by year / make / model",
          cta: "Open part finder →",
        },
        article("Engine Compatibility Guide"),
      ],
      chips: [{ label: "It's a 2014 Silverado 5.3L", action: "q:I have a 2014 Chevy Silverado 5.3L" }],
    };
  }

  if (has(q, "order", "buy", "purchase", "reorder", "more", "where to", "retailer", "stock", "price")) {
    return {
      text: `Want more ${PRODUCT.sku}? I can point you to a retailer or set up online checkout.`,
      cards: [
        {
          kind: "ACTION",
          label: `Order more — ${PRODUCT.sku}`,
          meta: "Find a retailer or buy online",
          cta: "Where to buy →",
        },
      ],
      chips: [{ label: "Find a store near me", action: "q:find a store near me to buy this" }],
    };
  }

  if (has(q, "feedback", "complaint", "review", "suggestion", "contact", "talk to", "team", "human")) {
    return { text: "__start_feedback__" };
  }

  return {
    text: "I can help you install the set, check the spec sheet, confirm fitment, register your warranty, or reorder. What would you like to do?",
    chips: STARTER_CHIPS,
  };
}

/* ----------------------------- feedback flow ---------------------------- */

export type FeedbackStep = "type" | "name" | "email" | "subject" | "comments" | "consent";
export const FEEDBACK_ORDER: FeedbackStep[] = ["type", "name", "email", "subject", "comments", "consent"];

export type FeedbackData = {
  type?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  comments?: string;
  consent?: boolean;
};

/** The agent's prompt for a given step in the feedback conversation. */
export function feedbackPrompt(step: FeedbackStep, data: FeedbackData): AgentReply {
  switch (step) {
    case "type":
      return {
        text: "Happy to pass that along to the Fel-Pro team. What kind of feedback is it?",
        chips: FEEDBACK_TYPES.map((t) => ({ label: t, action: `fb:type:${t}` })),
      };
    case "name":
      return { text: "Got it. And who should we address this from — your name?" };
    case "email":
      return {
        text: `Thanks${data.firstName ? `, ${data.firstName}` : ""}. What's the best email to reach you at?`,
      };
    case "subject":
      return { text: "In a few words, what's it about?" };
    case "comments":
      return { text: "Go ahead — share as much detail as you'd like." };
    case "consent":
      return {
        text: "Last thing: do you agree to the DRiV privacy policy so we can follow up?",
        chips: [
          { label: "I agree", action: "fb:consent:yes" },
          { label: "Not now", action: "fb:consent:no" },
        ],
      };
  }
}

/** Final confirmation once every field is collected. */
export function feedbackSummary(data: FeedbackData): AgentReply {
  const name = [data.firstName, data.lastName].filter(Boolean).join(" ") || "there";
  if (data.consent === false) {
    return {
      text: `No problem, ${name}. I've noted your ${(data.type ?? "feedback").toLowerCase()} but won't store contact details without consent. Anything else I can help with?`,
      chips: STARTER_CHIPS,
    };
  }
  return {
    text: `Thanks, ${name}! I've sent your ${(data.type ?? "feedback").toLowerCase()}${
      data.subject ? ` about "${data.subject}"` : ""
    } to the Fel-Pro team. We'll follow up at ${data.email ?? "your email"}. (Your part number ${PRODUCT.sku} goes along automatically.) Anything else?`,
    chips: STARTER_CHIPS,
  };
}

/** Split a free-text name answer into first / last. */
export function splitName(input: string): { firstName: string; lastName: string } {
  const parts = input.trim().split(/\s+/);
  return { firstName: parts[0] ?? "", lastName: parts.slice(1).join(" ") };
}
