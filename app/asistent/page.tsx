"use client";

import {
  BellRing,
  CalendarClock,
  Clock3,
  Globe,
  Camera,
  MessageCircle,
  MessageSquareReply,
  MessagesSquare,
  ShieldExclamationPoint,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { AI_ACTIVITY, CHANNELS, GUARDRAILS, formatDuration } from "@/lib/data";
import { Card, CardHeader, PageHeader, cx } from "@/components/ui";

const CHANNEL_ICON = [MessageCircle, Camera, MessagesSquare, Globe];
const ACTIVITY_ICON = {
  lead: MessageSquareReply,
  booking: CalendarClock,
  handoff: ShieldExclamationPoint,
  reminder: BellRing,
  waitlist: Users,
  followup: Clock3,
};

function Switch({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={cx("relative h-6 w-11 shrink-0 rounded-full transition", on ? "bg-forest-600" : "bg-cream-300")}
    >
      <span className={cx("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", on ? "left-[22px]" : "left-0.5")} />
    </button>
  );
}

export default function Asistent() {
  const { automations, toggleAutomation, leads } = useStore();
  const avg = leads.reduce((s, l) => s + l.responseSec, 0) / leads.length;
  const active = automations.filter((a) => a.on).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Configurare"
        title="Asistent AI"
        subtitle="Ce face asistentul singur, pe ce canale și unde se oprește."
      />

      {/* Hero */}
      <section className="relative overflow-hidden rounded-[24px] bg-forest-900 p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-forest-600/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-[#d08a1e]/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-forest-500 to-forest-700 shadow-lg">
              <Sparkles className="h-7 w-7" />
            </span>
            <div>
              <p className="flex items-center gap-2 text-[13px] text-forest-200">
                <span className="live-dot h-2 w-2 rounded-full bg-forest-500" /> Activ · 24/7
              </p>
              <h2 className="text-[22px] font-semibold">Asistentul de programări Noal</h2>
              <p className="text-[14px] text-forest-100/80">
                {active} din {automations.length} automatizări pornite · scrie scurt, cald, cu „dumneavoastră”
              </p>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-6 sm:gap-10">
            {[
              ["Conversații azi", "12"],
              ["Răspuns mediu", formatDuration(avg)],
              ["Predate recepției", String(leads.filter((l) => l.status === "receptie").length)],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[12px] text-forest-200/80">{k}</dt>
                <dd className="text-[26px] font-semibold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CHANNELS.map((c, i) => {
            const Icon = CHANNEL_ICON[i];
            return (
              <div key={c.name} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] px-4 py-3 ring-1 ring-inset ring-white/10">
                <Icon className="h-5 w-5 text-forest-200" />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold">{c.name}</p>
                  <p className="truncate text-[11px] text-forest-200/80">{c.stat}</p>
                </div>
                <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-forest-500" title="Conectat" />
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        <Card>
          <CardHeader title="Automatizări" subtitle="Porniți sau opriți fiecare flux. În demo, comutatoarele nu trimit nimic." />
          <ul className="mt-2 divide-y divide-line px-5 pb-2">
            {automations.map((a) => (
              <li key={a.id} className="flex items-start gap-4 py-4">
                <div className="min-w-0 flex-1">
                  <p className={cx("text-[14px] font-semibold", !a.on && "text-muted")}>{a.title}</p>
                  <p className="mt-0.5 text-[13px] text-muted">{a.desc}</p>
                  <p className={cx("mt-1.5 text-[12px] font-medium", a.on ? "text-forest-700" : "text-muted")}>
                    {a.on ? a.stat : "Oprită"}
                  </p>
                </div>
                <Switch on={a.on} onClick={() => toggleAutomation(a.id)} label={a.title} />
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Limite fixe" subtitle="Reguli pe care asistentul nu le poate încălca." />
            <ul className="space-y-2 px-5 pb-5 pt-3">
              {GUARDRAILS.map((g) => (
                <li key={g} className="flex gap-3 rounded-xl bg-cream-50 px-3.5 py-3 ring-1 ring-inset ring-line">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                  <span className="text-[13px] leading-snug">{g}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Jurnal de activitate" subtitle="Azi" />
            <ol className="px-5 pb-5 pt-2">
              {AI_ACTIVITY.map((e, i) => {
                const Icon = ACTIVITY_ICON[e.kind];
                return (
                  <li key={i} className="flex gap-3 py-2">
                    <span
                      className={cx(
                        "grid h-7 w-7 shrink-0 place-items-center rounded-full",
                        e.kind === "handoff" ? "bg-rose-50 text-rose-600" : "bg-forest-50 text-forest-700",
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <p className="flex-1 pt-0.5 text-[12px] leading-snug">{e.text}</p>
                    <span className="pt-0.5 text-[11px] tabular-nums text-muted">{e.time}</span>
                  </li>
                );
              })}
            </ol>
          </Card>
        </div>
      </div>
    </div>
  );
}
