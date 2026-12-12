"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck2,
  CalendarDays,
  Clock3,
  Headset,
  Info,
  Phone,
  ShieldExclamationPoint,
  Sparkles,
  User,
  X,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { CLINIC, STATUS, WEEK, formatDuration, hhmm } from "@/lib/data";
import { AIChip, Avatar, Button, SourceTag, StatusPill, cx } from "../ui";

const ACTOR = {
  lead: { icon: User, cls: "bg-cream-100 text-muted", label: "Pacient" },
  ai: { icon: Sparkles, cls: "bg-forest-50 text-forest-700", label: "Asistent AI" },
  staff: { icon: Headset, cls: "bg-[#f3e7d3] text-[#80551a]", label: "Recepție" },
  system: { icon: Info, cls: "bg-rose-50 text-rose-700", label: "Sistem" },
};

export default function LeadDrawer() {
  const { leads, openLeadId, closeLead, confirm, takeOver, pushToast } = useStore();
  const router = useRouter();
  const lead = leads.find((l) => l.id === openLeadId);

  useEffect(() => {
    if (!lead) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeLead();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lead, closeLead]);

  if (!lead) return null;
  const a = lead.appointment;
  const day = a ? WEEK[a.day] : null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-forest-950/30 backdrop-blur-[2px]" onClick={closeLead} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Fișa lead-ului ${lead.name}`}
        className="slide-in thin-scroll absolute inset-y-0 right-0 flex w-full max-w-[540px] flex-col overflow-y-auto bg-[#faf8f3] shadow-2xl"
      >
        {/* Antet */}
        <div className="sticky top-0 z-10 border-b border-line bg-[#faf8f3]/95 px-6 pb-4 pt-5 backdrop-blur">
          <div className="flex items-start gap-4">
            <Avatar name={lead.name} size={52} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-[20px] font-semibold tracking-[-0.01em]">{lead.name}</h2>
                <span className="text-[12px] text-muted">{lead.id}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <StatusPill status={lead.status} size="md" />
                {lead.assignee && (
                  <span className="rounded-full bg-[#f3e7d3] px-2.5 py-1 text-[12px] font-medium text-[#80551a]">
                    Preluat de {lead.assignee}
                  </span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={closeLead}
              aria-label="Închide fișa"
              className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-cream-100 hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => pushToast({ title: "Demo", text: `Aici s-ar iniția apelul către ${lead.phone}.` })}
            >
              <Phone className="h-3.5 w-3.5" /> Sună · {lead.phone}
            </Button>
            {lead.status === "propusa" && (
              <Button size="sm" onClick={() => confirm(lead.id)}>
                <CalendarCheck2 className="h-3.5 w-3.5" /> Confirmă programarea
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-5 px-6 py-5">
          {/* Rezumat AI */}
          <section className="rounded-2xl bg-gradient-to-br from-[#e6f1e9] via-[#eef4ea] to-[#f6f1e4] p-5 ring-1 ring-inset ring-forest-200/70">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-[13px] font-semibold text-forest-800">
                <Sparkles className="h-4 w-4" /> Rezumatul asistentului
              </h3>
              <span className="text-[11px] text-forest-700/70">actualizat automat</span>
            </div>
            <p className="mt-2.5 text-[14px] leading-relaxed text-ink">{lead.summary}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/70 px-3 py-2.5">
                <p className="text-[11px] text-muted">Intenție de programare</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream-200">
                    <span className="block h-full rounded-full bg-forest-600" style={{ width: `${lead.score}%` }} />
                  </span>
                  <span className="text-[13px] font-semibold tabular-nums">{lead.score}%</span>
                </div>
              </div>
              <div className="rounded-xl bg-white/70 px-3 py-2.5">
                <p className="text-[11px] text-muted">Primul răspuns</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[13px] font-semibold">
                  <Zap className="h-3.5 w-3.5 text-[#d08a1e]" /> {formatDuration(lead.responseSec)}
                </p>
              </div>
            </div>
          </section>

          {lead.status === "receptie" && (
            <section className="rounded-2xl bg-rose-50 p-4 ring-1 ring-inset ring-rose-200">
              <div className="flex gap-3">
                <ShieldExclamationPoint className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                <div className="flex-1">
                  <p className="text-[14px] font-semibold text-rose-900">Predat recepției</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-rose-900/80">{lead.handoffReason}</p>
                  <p className="mt-1 text-[12px] text-rose-900/60">
                    Asistentul nu oferă sfaturi medicale și nu mai scrie până nu preia cineva cazul.
                  </p>
                  {!lead.assignee && (
                    <Button size="sm" className="mt-3 bg-rose-700 hover:bg-rose-800" onClick={() => takeOver(lead.id)}>
                      Preiau eu cazul
                    </Button>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Programare */}
          <section className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-muted">Programare</h3>
              {a && <AIChip label="Propusă de AI" />}
            </div>
            {a && day ? (
              <>
                <div className="mt-3 flex items-center gap-4">
                  <div className="grid w-16 shrink-0 place-items-center rounded-2xl bg-forest-900 py-2.5 text-white">
                    <span className="text-[11px] uppercase tracking-wider text-forest-200">{day.short}</span>
                    <span className="text-[24px] font-semibold leading-none">{day.date}</span>
                    <span className="text-[10px] text-forest-200">dec.</span>
                  </div>
                  <div>
                    <p className="text-[17px] font-semibold">{a.type}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-muted">
                      <Clock3 className="h-3.5 w-3.5" /> {hhmm(a.start)} – {hhmm(a.start + a.duration)} · {a.duration} min
                    </p>
                    <p className="text-[13px] text-muted">
                      {CLINIC.doctor} · {CLINIC.room}
                    </p>
                  </div>
                </div>
                {lead.status === "propusa" ? (
                  <div className="mt-4 rounded-xl bg-violet-50 p-3 ring-1 ring-inset ring-violet-200">
                    <p className="text-[13px] text-violet-900">
                      Pacientul a acceptat intervalul. Când confirmați, asistentul îi trimite confirmarea pe {lead.channel}, iar
                      programarea apare în agendă.
                    </p>
                    <Button className="mt-3 w-full" onClick={() => confirm(lead.id)}>
                      <CalendarCheck2 className="h-4 w-4" /> Confirmă programarea
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="secondary"
                    className="mt-4 w-full"
                    onClick={() => {
                      closeLead();
                      router.push(`/agenda?zi=${a.day}`);
                    }}
                  >
                    <CalendarDays className="h-4 w-4" /> Vezi în agendă
                  </Button>
                )}
              </>
            ) : (
              <p className="mt-2 text-[14px] text-muted">
                {lead.status === "receptie" ? "Nicio programare. Recepția decide pasul următor." : "Încă nu există o programare propusă."}
              </p>
            )}
          </section>

          {/* Ce a aflat */}
          <section>
            <h3 className="mb-2.5 text-[13px] font-semibold text-muted">Ce a aflat asistentul</h3>
            <dl className="grid grid-cols-2 gap-2.5">
              {lead.facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-line bg-white px-3.5 py-3">
                  <dt className="text-[11px] text-muted">{f.label}</dt>
                  <dd className="mt-0.5 text-[13px] font-medium">{f.value}</dd>
                </div>
              ))}
              <div className="rounded-xl border border-line bg-white px-3.5 py-3">
                <dt className="text-[11px] text-muted">Sursă</dt>
                <dd className="mt-1">
                  <SourceTag source={lead.source} channel={lead.channel} />
                </dd>
              </div>
              <div className="rounded-xl border border-line bg-white px-3.5 py-3">
                <dt className="text-[11px] text-muted">Campanie</dt>
                <dd className="mt-0.5 text-[13px] font-medium">{lead.campaign}</dd>
              </div>
            </dl>
          </section>

          {/* Pas următor */}
          <section className="flex gap-3 rounded-2xl bg-forest-900 p-4 text-white">
            <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-forest-500" />
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-forest-200">Pasul următor</p>
              <p className="mt-1 text-[14px] leading-relaxed">{lead.nextStep}</p>
            </div>
          </section>

          {/* Istoric */}
          <section>
            <h3 className="mb-3 text-[13px] font-semibold text-muted">Istoric</h3>
            <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-line">
              {lead.timeline.map((e, i) => {
                const A = ACTOR[e.actor];
                const Icon = A.icon;
                return (
                  <li key={i} className={cx("relative flex gap-3", i === lead.timeline.length - 1 && lead.confirmedNow && "fade-up")}>
                    <span className={cx("relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ring-4 ring-[#faf8f3]", A.cls)}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="pt-1">
                      <p className="text-[13px] leading-snug">{e.text}</p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {A.label} · {e.when.includes(",") || e.when.includes(".") ? e.when : `Azi, ${e.when}`}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <p className="pb-2 text-center text-[11px] text-muted">
            Conversația rămâne în aplicația de mesagerie. CRM-ul păstrează doar rezumatul și pașii. · Status: {STATUS[lead.status].label}
          </p>
        </div>
      </aside>
    </div>
  );
}
