import { useEffect, useRef, useState } from "react";
import { Activity, BookOpen, Bot, ClipboardCheck, Snowflake, Trash2 } from "lucide-react";
import { Button, cx } from "../components/ui.jsx";
import { ChatInput, ChatMessage, LoadingMessage, SuggestionChips } from "../components/Chat.jsx";

const API_URL = "http://127.0.0.1:8000"; // base URL only

const capabilities = [
  { label: "Shipment Risk Assessment", icon: Activity },
  { label: "SOP Retrieval", icon: BookOpen },
  { label: "Cold-Chain Operations", icon: Snowflake },
  { label: "Decision Support", icon: ClipboardCheck },
];

const suggestions = [
  "Assess shipment SC-28419 that hit 10.8°C for 94 minutes",
  "What does SOP-CC-014 say about quarantine?",
  "Should I release a batch with a 3-hour sensor gap?",
  "Summarize today's excursion response steps",
];

const statusMap = {
  ready: { label: "Online / Ready", dot: "bg-success", text: "text-success" },
  thinking: { label: "Thinking...", dot: "bg-amber-500 animate-pulse", text: "text-amber-600" },
  offline: { label: "Offline", dot: "bg-slate-400", text: "text-slate-500" },
};

const now = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

async function askAgent(message, signal) {
  const res = await fetch(`${API_URL}/agent/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
    signal,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const detail =
      typeof err.detail === "string" ? err.detail : JSON.stringify(err.detail || "");
    throw new Error(detail || `Request failed (${res.status})`);
  }
  return res.json(); // { answer: string }
}

export default function AiAgent() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [offline, setOffline] = useState(false);
  const endRef = useRef(null);
  const idRef = useRef(0);
  const abortRef = useRef(null);

  const nextId = () => ++idRef.current;
  const status = offline ? "offline" : loading ? "thinking" : "ready";
  const s = statusMap[status];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // cancel in-flight request on unmount
  useEffect(() => () => abortRef.current?.abort(), []);

  const send = async (text) => {
    const message = text?.trim();
    if (!message || loading || offline) return;

    setMessages((m) => [...m, { id: nextId(), role: "user", time: now(), body: message }]);
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const data = await askAgent(message, controller.signal);

      setMessages((m) => [
        ...m,
        {
          id: nextId(),
          role: "ai",
          time: now(),
          body: <p className="whitespace-pre-wrap leading-relaxed">{data.answer}</p>,
        },
      ]);
    } catch (e) {
      if (e.name === "AbortError") return;

      // fetch network failure (server down / CORS) => TypeError
      const isNetwork = e instanceof TypeError;
      if (isNetwork) setOffline(true);

      setMessages((m) => [
        ...m,
        {
          id: nextId(),
          role: "ai",
          time: now(),
          body: (
            <p className="text-red-600">
              {isNetwork
                ? "Cannot reach the agent server. Please check the backend and retry."
                : `Something went wrong: ${e.message}`}
            </p>
          ),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    abortRef.current?.abort();
    setLoading(false);
    setMessages([]);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Agent header */}
      <div className="border-b border-line bg-white px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-[800px] flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-base font-semibold leading-tight">AI Agent</h1>
                <p className={cx("flex items-center gap-1.5 text-xs font-medium", s.text)}>
                  <span className={cx("h-2 w-2 rounded-full", s.dot)} /> {s.label}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {offline && (
                <Button
                  variant="ghost"
                  className="!h-9 !px-3 !text-xs"
                  onClick={() => setOffline(false)}
                >
                  Retry connection
                </Button>
              )}
              <Button
                variant="ghost"
                icon={Trash2}
                className="!h-9 !px-3"
                onClick={clear}
                aria-label="Clear conversation"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {capabilities.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
              >
                <Icon className="h-3.5 w-3.5 text-primary" /> {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6">
          {messages.length === 0 && !loading ? (
            <div className="flex animate-fadeIn flex-col items-center gap-6 py-10 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-primary">
                <Bot className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Operational decision support
                </h2>
                <p className="mt-2 text-muted">
                  Ask me to assess shipments, retrieve SOPs, or recommend next steps.
                </p>
              </div>
              <SuggestionChips items={suggestions} onPick={send} disabled={offline} />
            </div>
          ) : (
            messages.map((m) => (
              <ChatMessage key={m.id} role={m.role} time={m.time}>
                {m.body}
              </ChatMessage>
            ))
          )}
          {loading && <LoadingMessage label="Agent is thinking..." />}
          <div ref={endRef} />
        </div>
      </div>

      <ChatInput
        onSend={send}
        disabled={loading || offline}
        placeholder={
          offline
            ? "Agent is offline"
            : loading
            ? "Agent is responding…"
            : "Ask the agent about a shipment, SOP, or operational decision…"
        }
      />
    </div>
  );
}