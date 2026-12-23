import { forwardRef, useState } from "react";
import { AlertCircle, ChevronDown, Eye, EyeOff, Snowflake } from "lucide-react";

export const cx = (...c) => c.filter(Boolean).join(" ");

/* ---------- Logo ---------- */
export function Logo({ dark = false, compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className={cx("grid h-10 w-10 place-items-center rounded-xl", dark ? "bg-white/10 ring-1 ring-white/10" : "bg-primary")}>
        <Snowflake className="h-5 w-5 text-white" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className={cx("text-lg font-semibold", dark ? "text-white" : "text-ink")}>SilentChill</div>
          <div className={cx("text-[10px] font-medium uppercase tracking-[0.18em]", dark ? "text-slate-400" : "text-muted")}>
            Cold-chain intelligence
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Button ---------- */
const variants = {
  primary: "bg-primary text-white hover:bg-primary-hover shadow-sm focus-visible:ring-primary/40 disabled:bg-slate-300",
  secondary: "bg-white text-ink border border-line hover:bg-slate-50 focus-visible:ring-primary/30 disabled:text-slate-400",
  ghost: "bg-transparent text-muted hover:bg-slate-100 hover:text-ink focus-visible:ring-primary/30 disabled:text-slate-300",
};

export function Button({ variant = "primary", icon: Icon, full, loading, className, children, ...props }) {
  return (
    <button
      className={cx(
        "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition",
        "focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed",
        variants[variant],
        full && "w-full",
        className
      )}
      disabled={props.disabled || loading}
      {...props}
    >
      {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
}

/* ---------- Field wrapper ---------- */
export function Field({ label, error, hint, children, htmlFor }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="flex items-center gap-1 text-xs text-danger">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

const inputBase =
  "h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-ink placeholder:text-slate-400 transition " +
  "focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";
const inputState = (error) =>
  error
    ? "border-danger focus:border-danger focus:ring-danger/15"
    : "border-line hover:border-slate-300 focus:border-primary focus:ring-primary/15";

/* ---------- Input (supports unit suffix + password toggle) ---------- */
export const Input = forwardRef(function Input(
  { label, error, hint, unit, type = "text", className, id, ...props },
  ref
) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputId = id || props.name;
  return (
    <Field label={label} error={error} hint={hint} htmlFor={inputId}>
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={isPassword && show ? "text" : type}
          aria-invalid={!!error}
          className={cx(inputBase, inputState(error), (unit || isPassword) && "pr-12", className)}
          {...props}
        />
        {unit && (
          <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-muted">
            {unit}
          </span>
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-2 my-auto grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-slate-100 hover:text-ink"
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
    </Field>
  );
});

/* ---------- Select ---------- */
export function Select({ label, error, options = [], placeholder, id, className, ...props }) {
  const selectId = id || props.name;
  return (
    <Field label={label} error={error} htmlFor={selectId}>
      <div className="relative">
        <select
          id={selectId}
          className={cx(inputBase, inputState(error), "appearance-none pr-10", className)}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      </div>
    </Field>
  );
}

/* ---------- Card ---------- */
export function Card({ className, children, ...props }) {
  return (
    <div className={cx("rounded-card border border-line bg-white shadow-card", className)} {...props}>
      {children}
    </div>
  );
}

/* ---------- Badge ---------- */
const badgeTones = {
  blue: "bg-blue-50 text-primary ring-blue-100",
  green: "bg-green-50 text-success ring-green-100",
  red: "bg-red-50 text-danger ring-red-100",
  slate: "bg-slate-100 text-slate-600 ring-slate-200",
};
export function Badge({ tone = "slate", icon: Icon, className, children }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", badgeTones[tone], className)}>
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
    </span>
  );
}

/* ---------- Checkbox ---------- */
export function Checkbox({ label, ...props }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
      <input type="checkbox" className="h-4 w-4 rounded border-line text-primary focus:ring-primary/30" {...props} />
      {label}
    </label>
  );
}