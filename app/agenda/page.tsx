"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarDays, CalendarRange, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { CLINIC, NOW, WEEK, hhmm } from "@/lib/data";
import { DayColumn, DayTimeline, LEGEND, TimeAxis, occupancy, visualOf } from "@/components/agenda";
import { Card, PageHeader, cx } from "@/components/ui";

const WEEK_PX = 1.15;

function AgendaInner() {
  const params = useSearchParams();
  const { schedule, openLead } = useStore();
  const initialDay = params.get("zi");
  const [view, setView] = useState<"saptamana" | "zi">(initialDay !== null ? "zi" : "saptamana");
  const [day, setDay] = useState(initialDay !== null ? Number(initialDay) : NOW.day);

  useEffect(() => {
    if (initialDay !== null) {
      setDay(Number(initialDay));
      setView("zi");
    }
  }, [initialDay]);

  const dayItems = schedule.filter((a) => a.day === day);
  const booked = dayItems.filter((a) => a.status !== "liber");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${CLINIC.room} · ${CLINIC.doctor}`}
        title="Agendă"
        subtitle="Săptămâna 14–18 decembrie 2026 · luni–vineri, 09:00–20:00"
        right={
          <div className="flex items-center gap-2">
            <div className="flex rounded-xl bg-white p-1 ring-1 ring-line" role="tablist" aria-label="Vizualizare agendă">
              {(
                [
                  ["saptamana", "Săptămână", CalendarRange],
                  ["zi", "Zi", CalendarDays],
                ] as const
              ).map(([k, label, Icon]) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={view === k}
                  onClick={() => setView(k)}
                  className={cx(
                    "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition",
                    view === k ? "bg-forest-800 text-white" : "text-muted hover:text-ink",
                  )}
                >
                  <Icon className="h-4 w-4" /> {label}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {/* Zilele săptămânii */}
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {WEEK.map((d, i) => {
          const occ = occupancy(schedule, i);
          const count = schedule.filter((a) => a.day === i && a.status !== "liber").length;
          const pending = schedule.filter((a) => a.day === i && a.status === "propus").length;
          const active = view === "zi" && day === i;
          return (
            <button
              key={d.name}
              type="button"
              onClick={() => {
                setDay(i);
                setView("zi");
              }}
              aria-pressed={active}
              className={cx(
                "rounded-2xl p-3 text-left transition sm:p-4",
                active ? "bg-forest-900 text-white shadow-lg" : "border border-line bg-white hover:border-cream-400",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cx("text-[12px] font-medium", active ? "text-forest-200" : "text-muted")}>
                  {d.name}
                  {i === NOW.day && " · azi"}
                </span>
                {pending > 0 && (
                  <span
                    className="hidden items-center gap-1 rounded-full bg-violet-100 px-1.5 py-0.5 text-[10px] font-semibold text-violet-800 sm:flex"
                    title="Programări propuse de AI, de confirmat"
                  >
                    <Sparkles className="h-2.5 w-2.5" /> {pending}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[22px] font-semibold leading-none sm:text-[26px]">{d.date}</p>
              <p className={cx("mt-2 text-[12px]", active ? "text-forest-100/80" : "text-muted")}>{count} programări</p>
              <div className={cx("mt-2 h-1.5 overflow-hidden rounded-full", active ? "bg-white/15" : "bg-cream-200")}>
                <div
                  className={cx("h-full rounded-full", active ? "bg-forest-500" : "bg-forest-600")}
                  style={{ width: `${occ}%` }}
                />
              </div>
              <p className={cx("mt-1 text-[11px] tabular-nums", active ? "text-forest-200/80" : "text-muted")}>ocupare {occ}%</p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {LEGEND.map((l) => (
          <span key={l.v} className="flex items-center gap-1.5 text-[12px] text-muted">
            <span className={cx("h-3.5 w-5 rounded", l.swatch)} aria-hidden /> {l.label}
          </span>
        ))}
        <span className="flex items-center gap-1.5 text-[12px] text-muted">
          <Sparkles className="h-3.5 w-3.5 text-forest-700" /> Programat de asistent
        </span>
      </div>

      {view === "saptamana" ? (
        <Card className="overflow-hidden">
          <div className="thin-scroll overflow-x-auto">
            <div className="min-w-[900px]">
              <div className="sticky top-0 z-10 flex border-b border-line bg-white pl-12 pr-3">
                {WEEK.map((d, i) => (
                  <div key={d.name} className={cx("flex-1 border-l border-line px-3 py-3", i === NOW.day && "bg-forest-50/60")}>
                    <p className={cx("text-[13px] font-semibold", i === NOW.day && "text-forest-700")}>
                      {d.name} {i === NOW.day && <span className="font-normal text-muted">· azi</span>}
                    </p>
                    <p className="text-[12px] text-muted">{d.date} decembrie</p>
                  </div>
                ))}
              </div>
              <div className="flex pb-3 pr-3 pt-3">
                <TimeAxis pxPerMin={WEEK_PX} />
                {WEEK.map((d, i) => (
                  <div key={d.name} className="flex flex-1 border-l border-line">
                    <DayColumn day={i} pxPerMin={WEEK_PX} compact />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h2 className="text-[16px] font-semibold">
                  {WEEK[day].name}, {WEEK[day].date} decembrie {day === NOW.day && <span className="text-muted">· azi</span>}
                </h2>
                <p className="text-[13px] text-muted">
                  {booked.length} programări · ocupare {occupancy(schedule, day)}%
                </p>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  disabled={day === 0}
                  onClick={() => setDay((d) => d - 1)}
                  aria-label="Ziua anterioară"
                  className="grid h-9 w-9 place-items-center rounded-xl ring-1 ring-line hover:bg-cream-50 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={day === 4}
                  onClick={() => setDay((d) => d + 1)}
                  aria-label="Ziua următoare"
                  className="grid h-9 w-9 place-items-center rounded-xl ring-1 ring-line hover:bg-cream-50 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="px-3">
              <DayTimeline key={day} day={day} pxPerMin={1.9} height={720} />
            </div>
          </Card>

          <Card className="h-fit">
            <div className="border-b border-line px-5 py-4">
              <h2 className="text-[15px] font-semibold">Lista zilei</h2>
              <p className="text-[13px] text-muted">În ordinea orelor</p>
            </div>
            <ol className="thin-scroll max-h-[680px] divide-y divide-line overflow-y-auto">
              {dayItems.map((a) => {
                const v = visualOf(a);
                return (
                  <li key={a.id}>
                    <button
                      type="button"
                      disabled={!a.leadId}
                      onClick={() => a.leadId && openLead(a.leadId)}
                      className={cx("flex w-full items-center gap-3 px-5 py-2.5 text-left", a.leadId && "hover:bg-cream-50")}
                    >
                      <span className={cx("w-11 text-[13px] font-semibold tabular-nums", v === "finalizat" && "text-muted")}>
                        {hhmm(a.start)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={cx("block truncate text-[13px] font-medium", v === "finalizat" && "text-muted")}>
                          {v === "liber" ? "Loc liber" : a.patient}
                        </span>
                        <span className="block truncate text-[12px] text-muted">
                          {a.type} · {a.duration} min
                        </span>
                      </span>
                      <span
                        className={cx(
                          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          v === "confirmat" && "bg-emerald-50 text-emerald-800",
                          v === "finalizat" && "bg-cream-100 text-muted",
                          v === "incabinet" && "bg-forest-800 text-white",
                          v === "neconfirmat" && "bg-amber-50 text-amber-800",
                          v === "propus" && "bg-violet-50 text-violet-800",
                          v === "liber" && "bg-forest-50 text-forest-700",
                        )}
                      >
                        {
                          {
                            confirmat: "Confirmat",
                            finalizat: "Finalizat",
                            incabinet: "În cabinet",
                            neconfirmat: "Neconfirmat",
                            propus: "De confirmat",
                            liber: `Oferit la ${a.offeredTo}`,
                          }[v]
                        }
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Card>
        </div>
      )}
    </div>
  );
}

export default function AgendaPage() {
  return (
    <Suspense>
      <AgendaInner />
    </Suspense>
  );
}
