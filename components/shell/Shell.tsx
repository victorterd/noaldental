"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3,
  Bell,
  CalendarDays,
  Inbox,
  LayoutGrid,
  Menu,
  Search,
  Settings,
  Sparkles,
  Users,
  X,
  CircleCheck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { CLINIC, NOW_LABEL, NOW_TIME, USER } from "@/lib/data";
import { cx } from "../ui";
import LeadDrawer from "./LeadDrawer";
import CommandPalette from "./CommandPalette";

const NAV = [
  { href: "/", label: "Azi", icon: LayoutGrid },
  { href: "/lead-uri", label: "Lead-uri", icon: Inbox, badge: true },
  { href: "/agenda", label: "Agendă", icon: CalendarDays },
  { href: "/pacienti", label: "Pacienți", icon: Users },
  { href: "/asistent", label: "Asistent AI", icon: Sparkles },
  { href: "/rapoarte", label: "Rapoarte", icon: BarChart3 },
];

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-brand-800 shadow-sm">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M7.5 3C5 3 3.5 5 3.5 7.6c0 2.4.9 4 1.6 6 .6 1.9.8 4.4 1.4 5.9.3.9.8 1.5 1.5 1.5 1.3 0 1.5-2 1.9-3.7.3-1.3.8-2.3 2.1-2.3s1.8 1 2.1 2.3c.4 1.7.6 3.7 1.9 3.7.7 0 1.2-.6 1.5-1.5.6-1.5.8-4 1.4-5.9.7-2 1.6-3.6 1.6-6C20.5 5 19 3 16.5 3c-1.9 0-2.9 1-4.5 1S9.4 3 7.5 3Z" />
        </svg>
      </span>
      <div className="leading-tight">
        <p className="text-[15px] font-semibold text-white">Noal Dental</p>
        <p className="text-[11px] text-brand-200/80">Clinic · {CLINIC.city}</p>
      </div>
    </div>
  );
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  const { leads } = useStore();
  const attention = leads.filter((l) => l.status === "propusa" || (l.status === "receptie" && !l.assignee)).length;

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-brand-800 via-brand-900 to-brand-950 px-3 py-5 text-brand-100">
      <div className="px-2">
        <Logo />
      </div>

      <nav className="mt-8 flex flex-col gap-0.5" aria-label="Navigare principală">
        {NAV.map((item) => {
          const active = item.href === "/" ? path === "/" : path.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cx(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition",
                active ? "bg-soft-100 text-brand-900" : "text-brand-100/80 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden />
              <span className="flex-1">{item.label}</span>
              {item.badge && attention > 0 && (
                <span
                  className={cx(
                    "grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] font-semibold",
                    active ? "bg-brand-800 text-white" : "bg-[#d08a1e] text-brand-950",
                  )}
                >
                  {attention}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3">
        <div className="rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-inset ring-white/10">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-white">
            <span className="live-dot h-2 w-2 rounded-full bg-brand-500" aria-hidden />
            Asistentul AI e activ
          </div>
          <p className="mt-1.5 text-[12px] leading-relaxed text-brand-100/70">
            Răspunde pe WhatsApp, Instagram, Messenger și pe site. Ultima acțiune: {NOW_TIME}.
          </p>
        </div>
        <Link
          href="#"
          onClick={(e) => e.preventDefault()}
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] text-brand-100/70 hover:bg-white/5"
        >
          <Settings className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden /> Setări
        </Link>
        <div className="flex items-center gap-3 border-t border-white/10 px-2 pt-4">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[13px] font-semibold text-brand-800">
            {USER.initials}
          </span>
          <div className="leading-tight">
            <p className="text-[13px] font-semibold text-white">{USER.full}</p>
            <p className="text-[11px] text-brand-100/70">{USER.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const { setPaletteOpen, leads, openLead } = useStore();
  const [bellOpen, setBellOpen] = useState(false);
  const items = leads.filter((l) => l.status === "propusa" || (l.status === "receptie" && !l.assignee));

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line/80 bg-[#eef4fa]/85 px-4 py-3 backdrop-blur sm:px-8">
      <button
        type="button"
        onClick={onMenu}
        className="grid h-10 w-10 place-items-center rounded-xl bg-white ring-1 ring-line lg:hidden"
        aria-label="Deschide meniul"
      >
        <Menu className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        className="flex h-10 w-full max-w-md items-center gap-2.5 rounded-xl bg-white px-3.5 text-left text-[13px] text-muted ring-1 ring-line transition hover:ring-soft-400"
      >
        <Search className="h-4 w-4" aria-hidden />
        <span className="flex-1 truncate">Caută pacient, lead sau pagină…</span>
        <kbd className="hidden rounded-md bg-soft-100 px-1.5 py-0.5 font-sans text-[11px] text-muted sm:block">⌘ K</kbd>
      </button>

      <div className="ml-auto flex items-center gap-3">
        <p className="hidden text-right text-[12px] leading-tight text-muted md:block">
          {NOW_LABEL}
          <br />
          <span className="font-semibold text-ink">{NOW_TIME}</span> · ora demo
        </p>
        <div className="relative">
          <button
            type="button"
            onClick={() => setBellOpen((v) => !v)}
            aria-label={`Notificări: ${items.length}`}
            aria-expanded={bellOpen}
            className="relative grid h-10 w-10 place-items-center rounded-xl bg-white ring-1 ring-line hover:ring-soft-400"
          >
            <Bell className="h-[18px] w-[18px]" />
            {items.length > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#d08a1e] px-1 text-[10px] font-bold text-brand-950 ring-2 ring-[#eef4fa]">
                {items.length}
              </span>
            )}
          </button>
          {bellOpen && (
            <div className="fade-up absolute right-0 top-12 z-40 w-80 rounded-2xl border border-line bg-white p-2 shadow-xl">
              <p className="px-3 py-2 text-[12px] font-semibold text-muted">Așteaptă decizia ta</p>
              {items.length === 0 && <p className="px-3 pb-3 text-[13px] text-muted">Totul e la zi.</p>}
              {items.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    openLead(l.id);
                    setBellOpen(false);
                  }}
                  className="flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left hover:bg-soft-50"
                >
                  <span
                    className={cx("mt-1.5 h-2 w-2 shrink-0 rounded-full", l.status === "receptie" ? "bg-rose-500" : "bg-violet-500")}
                  />
                  <span className="text-[13px]">
                    <span className="font-semibold">{l.name}</span>
                    <span className="block text-muted">
                      {l.status === "receptie" ? l.handoffReason : `Programare propusă · ${l.treatment}`}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Toasts() {
  const { toasts, dismissToast } = useStore();
  const router = useRouter();
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[70] flex w-[min(92vw,400px)] flex-col gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} role="status" className="fade-up pointer-events-auto flex gap-3 rounded-2xl bg-brand-900 p-4 text-white shadow-2xl">
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
          <div className="flex-1">
            <p className="text-[14px] font-semibold">{t.title}</p>
            {t.text && <p className="mt-0.5 text-[13px] text-brand-100/80">{t.text}</p>}
            {t.action && (
              <button
                type="button"
                onClick={() => {
                  router.push(t.action!.href);
                  dismissToast(t.id);
                }}
                className="mt-2 rounded-lg bg-soft-100 px-3 py-1.5 text-[12px] font-semibold text-brand-900 hover:bg-white"
              >
                {t.action.label}
              </button>
            )}
          </div>
          <button type="button" onClick={() => dismissToast(t.id)} aria-label="Închide" className="self-start text-brand-100/60 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { setPaletteOpen, paletteOpen } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(!paletteOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, setPaletteOpen]);

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] lg:block">
        <Sidebar />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-brand-950/40" onClick={() => setMenuOpen(false)} />
          <div className="slide-in absolute inset-y-0 left-0 w-[260px]">
            <Sidebar onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:pl-[248px]">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-[1480px] px-4 pb-16 pt-6 sm:px-8">{children}</main>
      </div>

      <LeadDrawer />
      <CommandPalette />
      <Toasts />
    </div>
  );
}
