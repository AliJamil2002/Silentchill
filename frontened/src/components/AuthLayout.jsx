import { Check, ShieldCheck, Snowflake } from "lucide-react";
import { Logo } from "./ui.jsx";

const features = ["Predictive risk scoring", "SOP-grounded answers", "Decision intelligence", "Audit-ready evidence"];

/* Abstract lab glassware (dropper + vial), blurred and dimmed so text stays readable */
function Glassware() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#64748B" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id="halo" cx="70%" cy="20%" r="70%">
          <stop offset="0%" stopColor="#3B5C8A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0" />
        </radialGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id="softer"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      <rect width="800" height="1000" fill="url(#halo)" />
      {/* dropper */}
      <g filter="url(#soft)" transform="rotate(14 330 150)">
        <rect x="300" y="-60" width="64" height="150" rx="30" fill="url(#glass)" />
        <path d="M312 90 h40 l-6 330 q-14 40 -28 0 z" fill="url(#glass)" />
        <path d="M326 120 h12 l-3 260 q-3 14 -6 0 z" fill="url(#liquid)" />
      </g>
      {/* falling drops */}
      <g filter="url(#soft)" fill="#BFDBFE" fillOpacity="0.4">
        <path d="M468 430 q16 26 0 40 q-16 -14 0 -40z" />
        <path d="M486 520 q10 18 0 28 q-10 -10 0 -28z" />
      </g>
      {/* vial */}
      <g filter="url(#softer)">
        <rect x="410" y="640" width="190" height="60" rx="14" fill="url(#glass)" />
        <path d="M425 700 h160 q40 40 40 120 v140 h-240 v-140 q0 -80 40 -120z" fill="url(#glass)" />
        <path d="M385 850 h240 v110 h-240z" fill="url(#liquid)" />
      </g>
    </svg>
  );
}

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Form side */}
      <main className="flex flex-col px-6 py-8 sm:px-12 lg:px-[8%]">
        <Logo />
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-10 lg:mx-0">{children}</div>
        <p className="text-xs text-muted lg:text-sm">© 2026 SilentChill. Pharmaceutical cold-chain intelligence.</p>
      </main>

      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-navy text-white lg:block">
        <Glassware />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/80 to-navy/95" />

        <div className="relative flex h-full flex-col justify-between px-[8%] py-10">
          <p className="flex items-center gap-2.5 text-sm font-medium text-sky-200">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Validated intelligence platform
          </p>

          <div>
            <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur">
              <Snowflake className="h-7 w-7 text-white" />
            </div>
            <h2 className="text-4xl font-bold leading-[1.1] tracking-tight xl:text-5xl">
              Protect every shipment.
              <br />
              Preserve every outcome.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">
              AI-powered risk detection and operational intelligence for pharmaceutical cold-chain teams.
            </p>

            <ul className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[15px] font-medium">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/15 ring-1 ring-emerald-300/20">
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <p className="flex items-center gap-2 text-sm text-slate-400">
            <ShieldCheck className="h-4 w-4" /> Designed for regulated pharmaceutical operations
          </p>
        </div>
      </aside>
    </div>
  );
}