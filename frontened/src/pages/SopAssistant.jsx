import { useEffect, useRef, useState } from "react";
import { BookOpen, Library, Sparkles, Trash2 } from "lucide-react";
import { Badge, Button } from "../components/ui.jsx";
import { ChatInput, ChatMessage, LoadingMessage, SourceCard, SuggestionChips } from "../components/Chat.jsx";

const suggestions = [
  "What is the allowed temperature excursion for 2-8°C products?",
  "What steps are required when a biologic shipment exceeds 8°C?",
  "How long can vaccines remain outside cold storage?",
  "When should a deviation report be opened?",
];

const sources = [
  { title: "Temperature Excursion Management", id: "SOP-CC-014", page: 12, source: "SOP-CC-014.pdf · §4.2 Excursion Response", match: 96 },
  { title: "Biologic Product Release Procedure", id: "SOP-QA-028", page: 7, source: "SOP-QA-028.pdf · §3.1 QA Disposition", match: 89 },
  { title: "Cold-Chain Packaging Qualification", id: "SOP-PK-006", page: 21, source: "SOP-PK-006.pdf · §6 Thermal Limits", match: 84 },
];

const demoAnswer = {
  text: (
    <div className="space-y-3">
      <p className="font-semibold">The shipment must be placed in quarantine pending a documented quality assessment.</p>
      <ol className="list-decimal space-y-1.5 pl-5">
        <li>Immediately segregate and label the affected product as <strong>“Quality Hold.”</strong></li>
        <li>Preserve and export the complete temperature logger data.</li>
        <li>Open a temperature excursion deviation in the QMS within 24 hours.</li>
        <li>Notify Quality Assurance and provide the product stability profile.</li>
        <li>Do not release or destroy the product until QA disposition is issued.</li>
      </ol>
    </div>
  ),
  sources,
};

const initial = [
  { id: 1, role: "user", time: "10:42 AM", text: "What steps are required when a biologic shipment exceeds 8°C for more than two hours?" },
  { id: 2, role: "ai", time: "10:42 AM", ...demoAnswer },
];

export default function SopAssistant() {
  const [messages, setMessages] = useState(initial);
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const now = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  const API_URL = "http://127.0.0.1:8000";

const send = async (text) => {
  if (!text.trim() || loading) return;

  // Add user message
  setMessages((m) => [
    ...m,
    {
      id: Date.now(),
      role: "user",
      time: now(),
      text,
    },
  ]);

  setLoading(true);

  try {
    // Call FastAPI RAG endpoint
    const response = await fetch(`${API_URL}/rag/ask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: text,
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();

    // Add actual AI response
    setMessages((m) => [
      ...m,
      {
        id: Date.now() + 1,
        role: "ai",
        time: now(),
        text: data.answer,
        sources: data.sources.map((s, index) => ({
          title: s.title || "SOP Document",
          id: s.doc_id || `source-${index}`,
          page: s.page,
          source: s.source || "Retrieved document",
          match: null,
        })),
      },
    ]);

  } catch (error) {
    console.error("RAG API Error:", error);

    setMessages((m) => [
      ...m,
      {
        id: Date.now() + 1,
        role: "ai",
        time: now(),
        text: `Unable to retrieve an answer. ${error.message}. Please check whether the backend is running.`,
        sources: [],
      },
    ]);

  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6">
          <div className="flex items-center justify-between gap-3">
            <Badge tone="green"><Library className="h-3.5 w-3.5" /> 247 approved documents</Badge>
            {messages.length > 0 && (
              <Button variant="ghost" icon={Trash2} className="!h-9 !px-3" onClick={() => setMessages([])} disabled={loading}>New chat</Button>
            )}
          </div>

          {messages.length === 0 && !loading ? (
            <div className="flex animate-fadeIn flex-col items-center gap-6 py-10 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-primary">
                <BookOpen className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Ask anything about pharmaceutical SOPs</h1>
                <p className="mt-2 text-muted">Get traceable answers grounded in your approved procedures and quality documentation.</p>
              </div>
              <SuggestionChips items={suggestions} onPick={send} />
            </div>
          ) : (
            messages.map((m) =>
              m.role === "user" ? (
                <ChatMessage key={m.id} role="user" time={m.time}>{m.text}</ChatMessage>
              ) : (
                <div key={m.id} className="space-y-4">
                  <ChatMessage role="ai" time={m.time}>{m.text}</ChatMessage>
                  <div className="pl-0 sm:pl-12">
                    <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
                      <Sparkles className="h-4 w-4 text-primary" /> Sources
                      <span className="font-normal text-muted">· {m.sources.length} passages used</span>
                    </p>
                    <div className="grid gap-3 md:grid-cols-1">
                      {m.sources.map((s) => <SourceCard key={s.id} {...s} />)}
                    </div>
                  </div>
                </div>
              )
            )
          )}

          {loading && <LoadingMessage label="Searching documents..." />}
          <div ref={endRef} />
        </div>
      </div>

      <ChatInput onSend={send} disabled={loading} placeholder="Ask a question about an SOP or quality procedure…" />
    </div>
  );
}