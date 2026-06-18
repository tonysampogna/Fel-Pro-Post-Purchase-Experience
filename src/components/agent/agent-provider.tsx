"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import {
  type AgentMessage,
  type AgentReply,
  type FeedbackData,
  FEEDBACK_ORDER,
  STARTER_CHIPS,
  feedbackPrompt,
  feedbackSummary,
  respondToQuery,
  splitName,
} from "@/lib/agent-engine";

type AgentContextValue = {
  open: boolean;
  messages: AgentMessage[];
  isTyping: boolean;
  openAgent: () => void;
  close: () => void;
  ask: (text: string) => void;
  selectChip: (action: string, label: string) => void;
  startFeedback: () => void;
};

const AgentContext = createContext<AgentContextValue | null>(null);

export function useAgent() {
  const ctx = useContext(AgentContext);
  if (!ctx) throw new Error("useAgent must be used within <AgentProvider>");
  return ctx;
}

const GREETING: AgentReply = {
  text: "Hi — I'm the Fel-Pro assistant. I can help you install your gasket set, find docs, confirm the right part, reorder, or pass feedback to our team. What can I help with?",
  chips: STARTER_CHIPS,
};

export function AgentProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const idRef = useRef(0);
  const startedRef = useRef(false);
  const convRef = useRef<"open" | "feedback">("open");
  const stepRef = useRef(0);
  const dataRef = useRef<FeedbackData>({});

  const nextId = () => `m${++idRef.current}`;
  const userMsg = (text: string): AgentMessage => ({ id: nextId(), role: "user", text });
  const agentMsg = (reply: AgentReply): AgentMessage => ({ id: nextId(), role: "agent", ...reply });

  const pushUser = useCallback((text: string) => {
    const m = userMsg(text);
    setMessages((prev) => [...prev, m]);
  }, []);

  // Agent replies arrive after a short "typing" beat for realism.
  const emitAgent = useCallback((reply: AgentReply) => {
    setIsTyping(true);
    window.setTimeout(() => {
      const m = agentMsg(reply);
      setIsTyping(false);
      setMessages((prev) => [...prev, m]);
    }, 480);
  }, []);

  const advanceFeedback = useCallback(() => {
    stepRef.current += 1;
    if (stepRef.current >= FEEDBACK_ORDER.length) {
      convRef.current = "open";
      emitAgent(feedbackSummary(dataRef.current));
    } else {
      emitAgent(feedbackPrompt(FEEDBACK_ORDER[stepRef.current], dataRef.current));
    }
  }, [emitAgent]);

  const beginFeedback = useCallback(() => {
    convRef.current = "feedback";
    stepRef.current = 0;
    dataRef.current = {};
    emitAgent(feedbackPrompt("type", {}));
  }, [emitAgent]);

  const routeQuery = useCallback(
    (query: string) => {
      const reply = respondToQuery(query);
      if (reply.text === "__start_feedback__") beginFeedback();
      else emitAgent(reply);
    },
    [beginFeedback, emitAgent],
  );

  const handleFeedbackAnswer = useCallback(
    (answer: string) => {
      const step = FEEDBACK_ORDER[stepRef.current];
      const d = dataRef.current;
      switch (step) {
        case "type":
          d.type = answer;
          break;
        case "name": {
          const { firstName, lastName } = splitName(answer);
          d.firstName = firstName;
          d.lastName = lastName;
          break;
        }
        case "email":
          d.email = answer;
          break;
        case "subject":
          d.subject = answer;
          break;
        case "comments":
          d.comments = answer;
          break;
        case "consent":
          d.consent = /^\s*(y|yes|sure|ok|okay|agree|i agree)/i.test(answer);
          break;
      }
      advanceFeedback();
    },
    [advanceFeedback],
  );

  const openAgent = useCallback(() => {
    setOpen(true);
    if (!startedRef.current) {
      startedRef.current = true;
      const m = agentMsg(GREETING);
      setMessages((prev) => [...prev, m]);
    }
  }, []);

  const close = useCallback(() => setOpen(false), []);

  const startFeedback = useCallback(() => {
    setOpen(true);
    startedRef.current = true;
    beginFeedback();
  }, [beginFeedback]);

  const ask = useCallback(
    (text: string) => {
      const t = text.trim();
      if (!t) return;
      setOpen(true);
      startedRef.current = true;
      pushUser(t);
      if (convRef.current === "feedback") handleFeedbackAnswer(t);
      else routeQuery(t);
    },
    [handleFeedbackAnswer, pushUser, routeQuery],
  );

  const selectChip = useCallback(
    (action: string, label: string) => {
      setOpen(true);
      startedRef.current = true;

      if (action.startsWith("q:")) {
        pushUser(label);
        if (convRef.current === "feedback") handleFeedbackAnswer(action.slice(2));
        else routeQuery(action.slice(2));
        return;
      }
      if (action === "start-feedback") {
        pushUser(label);
        beginFeedback();
        return;
      }
      if (action.startsWith("fb:type:")) {
        const type = action.slice("fb:type:".length);
        pushUser(type);
        dataRef.current.type = type;
        advanceFeedback();
        return;
      }
      if (action.startsWith("fb:consent:")) {
        const yes = action.endsWith("yes");
        pushUser(yes ? "I agree" : "Not now");
        dataRef.current.consent = yes;
        advanceFeedback();
        return;
      }
    },
    [advanceFeedback, beginFeedback, handleFeedbackAnswer, pushUser, routeQuery],
  );

  return (
    <AgentContext.Provider
      value={{ open, messages, isTyping, openAgent, close, ask, selectChip, startFeedback }}
    >
      {children}
    </AgentContext.Provider>
  );
}
