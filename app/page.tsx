"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  CalendarCheck2,
  CalendarClock,
  Clock3,
  Inbox,
  MessageSquareReply,
  ShieldExclamationPoint,
  Sparkles,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import {
  AI_ACTIVITY,
  CLINIC,
  NOW,
  NOW_LABEL,
  RECEPTIONIST,
  REPORT,
  STATUS,
  STATUS_ORDER,
  WEEK,
  formatDuration,
  hhmm,
} from "@/lib/data";
import { DayTimeline, LEGEND, occupancy, visualOf } from "@/components/agenda";
import { Avatar, Button, Card, CardHeader, cx } from "@/components/ui";

function Kpi({
  icon: Icon,
  label,
  value,
  hint,
  accent,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  hint: string;
  accent?: boolean;
  href?: string;
}) {
  const body = (
    <div
      className={cx(
        "group h-full rounded-[20px] p-5 transition",
        accent
          ? "bg-forest-900 text-white shadow-[0_8px_24px_-12px_rgba(18,48,31,0.6)]"
          : "border border-line bg-white shadow-[0_1px_2px_rgba(20,40,30,0.04)]",
        href && "hover:-translate-y-0.5",
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cx(
            "grid h-9 w-9 place-items-center rounded-xl",
            accent ? "bg-white/10 text-forest-200" : "bg-forest-50 text-forest-700",
          )}
        >
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
        </span>
        {href && <ArrowUpRight className={cx("h-4 w-4", accent ? "text-forest-200" : "text-muted")} />}
      </div>
      <p className={cx("mt-4 text-[13px]", accent ? "text-forest-100/80" : "text-muted")}>{label}</p>
      <p className="mt-0.5 text-[30px] font-semibold leading-tight tracking-[-0.02em] tabular-nums">{value}</p>
      <p className={cx("mt-1 text-[12px]", accent ? "text-forest-200/80" : "text-muted")}>{hint}</p>
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

const ACTIVITY_ICON = {
  lead: MessageSquareReply,
  booking: CalendarClock,
  handoff: ShieldExclamationPoint,
  reminder: BellRing,
  waitlist: Users,
  followup: Clock3,
};

export default function Azi() {
  const { leads, schedule, confirm, openLead } = useStore();

  const today = schedule.filter((a) => a.day === NOW.day);
  const booked = today.filter((a) => a.status !== "liber");
  const freeSlots = today.filter((a) => a.status === "liber");
  const current = today.find((a) => visualOf(a) === "incabinet");
  const upcoming = booked.filter((a) => a.start > NOW.min).slice(0, 3);
  const doneCount = today.filter((a) => visualOf(a) === "finalizat").length;

  const todaysLeads = leads.filter((l) => l.received.startsWith("Azi"));
  const proposed = leads.filter((l) => l.status === "propusa");
  const handoffs = leads.filter((l) => l.status === "receptie");
  const avg = leads.reduce((s, l) => s + l.responseSec, 0) / leads.length;
  const aiWeek = schedule.filter((a) => a.viaAI && a.status === "confirmat").length;
  const decisions = proposed.length + handoffs.filter((l) => !l.assignee).length;

  return (
    <div className="space-y-6">
      {/* Salut */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[13px] text-muted">{NOW_LABEL}</p>
          <h1 className="mt-1 text-[30px] font-semibold tracking-[-0.025em]">Bună dimineața, {RECEPTIONIST}</h1>
          <p className="mt-1 max-w-2xl text-[14px] text-muted">
            De aseară, asistentul a răspuns la {todaysLeads.length + 2} cereri și a propus {proposed.length} programări.{" "}
            {decisions > 0 ? (
              <span className="font-medium text-ink">Te așteaptă {decisions} decizii.</span>
            ) : (
              <span className="font-medium text-ink">Totul e la zi.</span>
            )}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/agenda">
            <Button variant="secondary">
              <CalendarClock className="h-4 w-4" /> Agenda săptămânii
            </Button>
          </Link>
          <Link href="/lead-uri">
            <Button>
              <Inbox className="h-4 w-4" /> Pipeline lead-uri
            </Button>
          </Link>
        </div>
      </div>

      {/* Indicatori */}
      <section aria-label="Indicatori" className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        <Kpi
          icon={CalendarCheck2}
          label="Programări azi"
          value={String(booked.length)}
          hint={`ocupare ${occupancy(schedule, NOW.day)}% · ${doneCount} finalizate`}
        />
        <Kpi icon={UserPlus} label="Cereri noi azi" value={String(todaysLeads.length)} hint="toate au primit răspuns în < 30 sec" />
        <Kpi
          icon={Sparkles}
          label="Așteaptă confirmarea ta"
          value={String(proposed.length)}
          hint={proposed.length ? "programări propuse de asistent" : "nicio programare în așteptare"}
          accent
          href="/lead-uri"
        />
        <Kpi icon={CalendarClock} label="Confirmate prin AI" value={String(aiWeek)} hint="programări în săptămâna aceasta" />
        <Kpi icon={Zap} label="Timp mediu de răspuns" value={formatDuration(avg)} hint={`înainte de asistent: ${REPORT.responseBefore}`} />
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        {/* Agenda de azi */}
        <Card className="flex flex-col overflow-hidden">
          <CardHeader
            title="Agenda de azi"
            subtitle={`${WEEK[NOW.day].name}, ${WEEK[NOW.day].date} decembrie · ${CLINIC.doctor} · ${CLINIC.room}`}
            right={
              <Link href="/agenda" className="flex items-center gap-1 text-[13px] font-medium text-forest-700 hover:underline">
                Toată săptămâna <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 border-b border-line px-5 pb-3">
            {LEGEND.map((l) => (
              <span key={l.v} className="flex items-center gap-1.5 text-[11px] text-muted">
                <span className={cx("h-3 w-4 rounded", l.swatch)} aria-hidden /> {l.label}
              </span>
            ))}
          </div>
          <div className="relative min-h-[620px] flex-1 px-3">
            <DayTimeline day={NOW.day} pxPerMin={1.55} fill />
          </div>
        </Card>

        <div className="space-y-6">
          {/* Acum în cabinet */}
          <section className="relative overflow-hidden rounded-[20px] bg-forest-900 p-5 text-white">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-forest-600/30 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <p className="flex items-center gap-2 text-[13px] font-semibold text-forest-100">
                <span className="live-dot h-2 w-2 rounded-full bg-forest-500" /> Acum în cabinet
              </p>
              <span className="text-[12px] text-forest-200/80">{CLINIC.room}</span>
            </div>
            {current ? (
              <div className="relative mt-4 flex items-center gap-3">
                <Avatar name={current.patient} size={44} />
                <div className="min-w-0">
                  <p className="text-[18px] font-semibold">{current.patient}</p>
                  <p className="text-[13px] text-forest-100/80">
                    {current.type} · până la {hhmm(current.start + current.duration)}
                  </p>
                </div>
              </div>
            ) : (
              <p className="relative mt-4 text-[15px]">Cabinet liber în acest moment.</p>
            )}
            <div className="relative mt-5 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-forest-200/70">Urmează</p>
              {upcoming.map((a) => (
                <div key={a.id} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3 py-2">
                  <span className="w-11 text-[13px] font-semibold tabular-nums">{hhmm(a.start)}</span>
                  <span className="min-w-0 flex-1 truncate text-[13px]">
                    {a.patient} <span className="text-forest-200/70">· {a.type}</span>
                  </span>
                  {a.status === "neconfirmat" && (
                    <span className="rounded-full bg-[#d08a1e]/20 px-2 py-0.5 text-[10px] font-semibold text-[#f0c27a]">
                      neconfirmat
                    </span>
                  )}
                </div>
              ))}
            </div>
            {freeSlots.length > 0 && (
              <p className="relative mt-4 flex items-start gap-2 text-[12px] text-forest-100/80">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-500" />
                {freeSlots.length} locuri libere azi ({freeSlots.map((s) => hhmm(s.start)).join(", ")}), oferite de asistent
                pacienților din lista de așteptare.
              </p>
            )}
          </section>

          {/* Necesită atenția ta */}
          <Card>
            <CardHeader
              title="Necesită atenția ta"
              subtitle="Asistentul a pregătit totul; decizia e a recepției."
              right={
                <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#d08a1e] px-1.5 text-[12px] font-bold text-forest-950">
                  {decisions}
                </span>
              }
            />
            <ul className="mt-3 space-y-2 px-3 pb-4">
              {handoffs.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => openLead(l.id)}
                    className="flex w-full gap-3 rounded-2xl bg-rose-50/70 p-3 text-left ring-1 ring-inset ring-rose-200/70 transition hover:bg-rose-50"
                  >
                    <ShieldExclamationPoint className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold">{l.name}</span>
                        <span className="text-[11px] text-muted">{l.received.replace("Azi, ", "")}</span>
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-snug text-rose-900/80">{l.handoffReason}</span>
                      <span className="mt-1.5 block text-[12px] font-semibold text-rose-700">
                        {l.assignee ? `Preluat de ${l.assignee}` : "Deschide fișa și preia cazul →"}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
              {proposed.map((l) => (
                <li key={l.id} className="flex gap-3 rounded-2xl border border-line p-3">
                  <Avatar name={l.name} size={34} />
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => openLead(l.id)} className="text-left">
                      <span className="block text-[14px] font-semibold hover:underline">{l.name}</span>
                      <span className="block text-[12px] text-muted">
                        {l.appointment!.type} · {WEEK[l.appointment!.day].name} {WEEK[l.appointment!.day].date} dec., {hhmm(l.appointment!.start)}
                      </span>
                    </button>
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" onClick={() => confirm(l.id)}>
                        Confirmă
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => openLead(l.id)}>
                        Detalii
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
              {decisions === 0 && handoffs.length === 0 && (
                <li className="px-2 py-6 text-center text-[13px] text-muted">Nicio decizie în așteptare.</li>
              )}
            </ul>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pipeline */}
        <Card>
          <CardHeader
            title="Pipeline lead-uri"
            subtitle={`${leads.length} lead-uri active în ultimele 72 de ore`}
            right={
              <Link href="/lead-uri" className="flex items-center gap-1 text-[13px] font-medium text-forest-700 hover:underline">
                Deschide <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="px-5 pb-5 pt-4">
            <div className="flex h-3 gap-[2px] overflow-hidden rounded-full" role="img" aria-label="Distribuția lead-urilor pe status">
              {STATUS_ORDER.map((s) => {
                const n = leads.filter((l) => l.status === s).length;
                return n ? <span key={s} className={cx("h-full first:rounded-l-full last:rounded-r-full", STATUS[s].dot)} style={{ flex: n }} /> : null;
              })}
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {STATUS_ORDER.map((s) => (
                <li key={s} className="rounded-xl bg-cream-50 px-3 py-2.5 ring-1 ring-inset ring-line">
                  <span className="flex items-center gap-1.5 text-[11px] text-muted">
                    <span className={cx("h-1.5 w-1.5 rounded-full", STATUS[s].dot)} /> {STATUS[s].short}
                  </span>
                  <span className="mt-0.5 block text-[22px] font-semibold tabular-nums">
                    {leads.filter((l) => l.status === s).length}
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-4 divide-y divide-line">
              {leads.slice(0, 4).map((l) => (
                <li key={l.id}>
                  <button type="button" onClick={() => openLead(l.id)} className="flex w-full items-center gap-3 py-2.5 text-left">
                    <Avatar name={l.name} size={30} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold">{l.name}</span>
                      <span className="block truncate text-[12px] text-muted">
                        {l.treatment} · {l.source}
                      </span>
                    </span>
                    <span className="text-[11px] text-muted">{l.received.replace("Azi, ", "")}</span>
                    <span className={cx("h-2 w-2 rounded-full", STATUS[l.status].dot)} title={STATUS[l.status].label} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Activitate AI */}
        <Card>
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-forest-600" /> Ce a făcut asistentul azi
              </span>
            }
            subtitle="Fiecare acțiune e vizibilă și reversibilă de recepție."
            right={
              <Link href="/asistent" className="flex items-center gap-1 text-[13px] font-medium text-forest-700 hover:underline">
                Automatizări <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <ol className="px-5 pb-5 pt-3">
            {AI_ACTIVITY.slice(0, 7).map((e, i) => {
              const Icon = ACTIVITY_ICON[e.kind];
              return (
                <li key={i} className="flex gap-3 py-2">
                  <span
                    className={cx(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full",
                      e.kind === "handoff" ? "bg-rose-50 text-rose-600" : "bg-forest-50 text-forest-700",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <p className="flex-1 pt-1 text-[13px] leading-snug">{e.text}</p>
                  <span className="pt-1 text-[11px] tabular-nums text-muted">{e.time}</span>
                </li>
              );
            })}
          </ol>
        </Card>
      </div>
    </div>
  );
}
