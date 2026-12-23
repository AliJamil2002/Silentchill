import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Bot, BrainCircuit, LogOut, Menu, ShieldCheck, X } from "lucide-react";
import { Logo, cx } from "./ui.jsx";

const nav = [
  { to: "/risk", label: "ML Risk Prediction", icon: BrainCircuit },
  { to: "/sop", label: "SOP Assistant", icon: ShieldCheck },
  { to: "/agent", label: "AI Agent", icon: Bot },
];

export function Sidebar({ onNavigate }) {
  const navigate = useNavigate();
  return (
    <div className="flex h-full w-[260px] flex-col bg-navy px-4 py-6 text-white">
      <div className="px-2"><Logo dark /></div>

      <p className="mt-10 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Workspace</p>
      <nav className="mt-3 space-y-1.5">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cx(
                "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition",
                isActive ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-300 hover:bg-white/5 hover:text-white"
              )
            }
          >
            <Icon className="h-5 w-5" /> {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
          <p className="flex items-center gap-2 text-sm font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Systems operational
          </p>
          <p className="mt-1 text-xs text-slate-400">Models and knowledge sources online</p>
        </div>
        <button
          onClick={() => navigate("/signin")}
          className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-5 w-5" /> Logout
        </button>
      </div>
    </div>
  );
}

const titles = {
  "/risk": ["Predictive intelligence", "Shipment Risk Prediction"],
  "/sop": ["Knowledge intelligence", "SOP Assistant"],
  "/agent": ["Operational intelligence", "AI Agent"],
};

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [eyebrow, title] = titles[pathname] || ["", ""];

  return (
    <div className="flex h-screen overflow-hidden bg-page">
      {/* Desktop sidebar */}
      <div className="hidden shrink-0 lg:block"><Sidebar /></div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 animate-fadeIn">
            <Sidebar onNavigate={() => setOpen(false)} />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-[-44px] top-4 grid h-9 w-9 place-items-center rounded-lg bg-white text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-line bg-white px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
              <h2 className="text-lg font-semibold leading-tight sm:text-xl">{title}</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium leading-tight">Olivia Chen</p>
              <p className="text-xs text-muted">Quality Operations</p>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-navy text-sm font-semibold text-white">OC</div>
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}