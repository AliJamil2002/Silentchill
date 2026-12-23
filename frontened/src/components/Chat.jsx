import { useState } from "react";
import { Bot, FileText, Send, User, Wrench } from "lucide-react";
import { Badge, cx } from "./ui.jsx";

export function TypingDots({ className }) {
  return (
    <span className={cx("inline-flex items-center gap-1", className)} aria-hidden>
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1.5 w-1.5 animate-bounceDot rounded-full bg-primary" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </span>
  );
}

export function BotAvatar() {
  return (
    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-white">
      <Bot className="h-[18px] w-[18px]" />
    </div>
  );
}

/** role: "user" | "ai"; tool: optional "Used: Risk Predictor" tag; children: rich body */
export function ChatMessage({ role, time, tool, children }) {
  if (role === "user") {
    return (
      <div className="flex animate-fadeIn flex-col items-end gap-1">
        <div className="flex max-w-[85%] items-start gap-3">
          <div className="rounded-2xl rounded-tr-md bg-primary px-4 py-3 text-sm leading-relaxed text-white shadow-sm">{children}</div>
          <div className="mt-0.5 hidden h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-muted sm:grid">
            <User className="h-[18px] w-[18px]" />
          </div>
        </div>
        {time && <span className="pr-0 text-xs text-muted sm:pr-12">{time}</span>}
      </div>
    );
  }
  return (
    <div className="flex animate-fadeIn items-start gap-3">
      <BotAvatar />
      <div className="min-w-0 max-w-[90%] space-y-1.5">
        <div className="rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3 text-sm leading-relaxed text-ink shadow-card">{children}</div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {time && <span>{time}</span>}
          {tool && <Badge tone="blue" icon={Wrench}>{tool}</Badge>}
        </div>
      </div>
    </div>
  );
}

export function LoadingMessage({ label }) {
  return (
    <div className="flex animate-fadeIn items-start gap-3">
      <BotAvatar />
      <div className="flex items-center gap-3 rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3 text-sm text-muted shadow-card">
        <TypingDots /> {label}
      </div>
    </div>
  );
}

export function SourceCard({ title, id, page, source, match }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-line bg-white p-3.5 transition hover:border-primary/40 hover:shadow-card">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-primary">
        <FileText className="h-[18px] w-[18px]" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate text-sm font-semibold">{title}</p>
          {match && <Badge tone="blue" className="shrink-0">{match}% match</Badge>}
        </div>
        <p className="mt-0.5 text-xs text-muted">{id} · Page {page}</p>
        <p className="mt-1 truncate text-xs text-slate-500">{source}</p>
      </div>
    </div>
  );
}

export function SuggestionChips({ items, onPick, disabled }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {items.map((s) => (
        <button
          key={s}
          disabled={disabled}
          onClick={() => onPick(s)}
          className="rounded-full border border-line bg-white px-4 py-2 text-left text-sm text-slate-700 shadow-sm transition hover:border-primary/50 hover:bg-blue-50 hover:text-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {s}
        </button>
      ))}
    </div>
  );
}

export function ChatInput({ onSend, disabled, placeholder }) {
  const [value, setValue] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const v = value.trim();
    if (!v || disabled) return;
    onSend(v);
    setValue("");
  };
  return (
    <form onSubmit={submit} className="border-t border-line bg-white/90 px-4 py-4 backdrop-blur sm:px-8">
      <div className="mx-auto flex max-w-[800px] items-center gap-2 rounded-2xl border border-line bg-white p-1.5 shadow-card transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          className="h-10 flex-1 bg-transparent px-3 text-sm placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:text-slate-400"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          aria-label="Send message"
          className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white transition hover:bg-primary-hover focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
      <p className="mx-auto mt-2 max-w-[800px] text-center text-xs text-muted">AI responses should be reviewed against approved quality procedures.</p>
    </form>
  );
}