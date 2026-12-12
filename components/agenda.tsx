"use client";

import { useEffect, useRef } from "react";
import { Check, Sparkles, Users } from "lucide-react";
import { useStore } from "@/lib/store";
import { DAY_END, DAY_START, NOW, hhmm, type Appt } from "@/lib/data";
import { cx } from "./ui";

export type Visual = "finalizat" | "incabinet" | "confirmat" | "neconfirmat" | "propus" | "liber";

export function visualOf(a: Appt): Visual {
  if (a.status === "liber" || a.status === "propus") return a.status;
  if (a.day === NOW.day) {
    if (a.start + a.duration <= NOW.min) return "finalizat";
    if (a.start <= NOW.min) return "incabinet";
  }
  return a.status;
}

export const LEGEND: { v: Visual; label: string; swatch: string }[] = [
  { v: "confirmat", label: "Confirmat", swatch: "bg-white ring-1 ring-inset ring-line border-l-[3px] border-forest-600" },
  { v: "propus", label: "Propus de AI · de confirmat", swatch: "bg-violet-50 border border-dashed border-violet-400" },
  { v: "neconfirmat", label: "Neconfirmat de pacient", swatch: "bg-amber-50 border-l-[3px] border-amber-500" },
  { v: "liber", label: "Loc liber oferit de AI", swatch: "hatch bg-white ring-1 ring-inset ring-line" },
  { v: "incabinet", label: "În cabinet", swatch: "bg-forest-800" },
];

const HOURS = Array.from({ length: (DAY_END - DAY_START) / 60 + 1 }, (_, i) => DAY_START / 60 + i);

export function ApptBlock({
  a,
  pxPerMin,
  compact,
}: {
  a: Appt;
  pxPerMin: number;
  compact?: boolean;
}) {
  const { openLead, highlightId } = useStore();
  const v = visualOf(a);
  const h = a.duration * pxPerMin - 3;
  const short = h < 44;
  const clickable = !!a.leadId;
  const Tag = clickable ? "button" : "div";

  return (
    <Tag
      {...(clickable ? { type: "button" as const, onClick: () => openLead(a.leadId!) } : {})}
      title={`${hhmm(a.start)}–${hhmm(a.start + a.duration)} · ${a.patient} · ${a.type}`}
      className={cx(
        "absolute inset-x-1.5 overflow-hidden rounded-[10px] text-left transition",
        compact ? "px-2 py-1" : "px-3 py-1.5",
        v === "confirmat" && "border-l-[3px] border-forest-600 bg-white ring-1 ring-inset ring-line",
        v === "neconfirmat" && "border-l-[3px] border-amber-500 bg-amber-50/80 ring-1 ring-inset ring-amber-200/70",
        v === "propus" && "border border-dashed border-violet-400 bg-violet-50/80",
        v === "liber" && "hatch bg-white/60 ring-1 ring-inset ring-line",
        v === "finalizat" && "bg-cream-100/80 text-muted",
        v === "incabinet" && "bg-forest-800 text-white shadow-md",
        clickable && "cursor-pointer hover:shadow-md",
        a.id === highlightId && "pop-in ring-2 ring-[#d08a1e]",
      )}
      style={{ top: (a.start - DAY_START) * pxPerMin + 1.5, height: h }}
    >
      <div className={cx("flex items-center gap-1.5", short && "h-full")}>
        {v === "finalizat" && <Check className="h-3 w-3 shrink-0" aria-label="Finalizat" />}
        {v === "liber" && <Users className="h-3 w-3 shrink-0 text-forest-700" aria-hidden />}
        <span
          className={cx(
            "truncate font-semibold",
            compact ? "text-[11px]" : "text-[13px]",
            v === "liber" && "text-forest-800",
            v === "propus" && "text-violet-900",
          )}
        >
          {v === "liber" ? "Loc liber" : a.patient}
        </span>
        {short && (
          <span className={cx("truncate text-[11px]", v === "incabinet" ? "text-forest-100" : "text-muted")}>
            {compact ? hhmm(a.start) : `${hhmm(a.start)} · ${a.type}`}
          </span>
        )}
        {a.viaAI && v !== "liber" && (
          <span
            className={cx(
              "ml-auto inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-px text-[9px] font-bold",
              v === "incabinet" ? "bg-white/15 text-white" : "bg-forest-50 text-forest-700 ring-1 ring-inset ring-forest-200",
            )}
            title="Programat de asistentul AI"
          >
            <Sparkles className="h-2.5 w-2.5" aria-hidden />
            {!compact && "AI"}
          </span>
        )}
      </div>
      {!short && (
        <p className={cx("truncate", compact ? "text-[10px]" : "text-[12px]", v === "incabinet" ? "text-forest-100" : "text-muted")}>
          {hhmm(a.start)}–{hhmm(a.start + a.duration)} · {v === "liber" ? a.type : a.type}
        </p>
      )}
      {!short && !compact && h > 62 && (
        <p
          className={cx(
            "mt-1 text-[11px] font-medium",
            v === "incabinet" && "text-forest-200",
            v === "propus" && "text-violet-700",
            v === "neconfirmat" && "text-amber-700",
            (v === "confirmat" || v === "finalizat" || v === "liber") && "text-muted",
          )}
        >
          {
            {
              incabinet: "În cabinet acum",
              propus: "Propus de AI · așteaptă confirmarea",
              neconfirmat: "Reminder trimis · fără răspuns",
              confirmat: "Confirmat",
              finalizat: "Finalizat",
              liber: "Lista de așteptare",
            }[v]
          }
        </p>
      )}
    </Tag>
  );
}

function NowLine({ pxPerMin, label = true }: { pxPerMin: number; label?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 z-20" style={{ top: (NOW.min - DAY_START) * pxPerMin }}>
      <div className="relative h-0.5 bg-rose-500">
        <span className="absolute -left-1 -top-[3px] h-2 w-2 rounded-full bg-rose-500" />
        {label && (
          <span className="absolute -top-2.5 right-1 rounded-md bg-rose-500 px-1.5 py-px text-[10px] font-bold text-white">
            {hhmm(NOW.min)}
          </span>
        )}
      </div>
    </div>
  );
}

export function TimeAxis({ pxPerMin }: { pxPerMin: number }) {
  return (
    <div className="relative w-12 shrink-0" style={{ height: (DAY_END - DAY_START) * pxPerMin }}>
      {HOURS.map((h, i) => (
        <span
          key={h}
          className="absolute right-2 -translate-y-1/2 text-[11px] tabular-nums text-muted"
          style={{ top: i * 60 * pxPerMin }}
        >
          {String(h).padStart(2, "0")}:00
        </span>
      ))}
    </div>
  );
}

export function DayColumn({ day, pxPerMin, compact }: { day: number; pxPerMin: number; compact?: boolean }) {
  const { schedule } = useStore();
  const items = schedule.filter((a) => a.day === day);
  return (
    <div
      className="relative flex-1"
      style={{
        height: (DAY_END - DAY_START) * pxPerMin,
        backgroundImage: `repeating-linear-gradient(to bottom, var(--color-line) 0, var(--color-line) 1px, transparent 1px, transparent ${
          60 * pxPerMin
        }px)`,
      }}
    >
      {day === NOW.day && (
        <div
          className="absolute inset-x-0 top-0 bg-cream-100/50"
          style={{ height: (NOW.min - DAY_START) * pxPerMin }}
          aria-hidden
        />
      )}
      {items.map((a) => (
        <ApptBlock key={a.id} a={a} pxPerMin={pxPerMin} compact={compact} />
      ))}
      {day === NOW.day && <NowLine pxPerMin={pxPerMin} label={!compact} />}
    </div>
  );
}

/** Agenda unei zile, cu axa orelor și derulare la ora curentă. */
export function DayTimeline({
  day,
  pxPerMin = 1.5,
  height,
  fill,
}: {
  day: number;
  pxPerMin?: number;
  height?: number;
  fill?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { schedule, highlightId } = useStore();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const hl = schedule.find((a) => a.id === highlightId && a.day === day);
    const target = hl ? hl.start - 90 : day === NOW.day ? NOW.min - 75 : DAY_START;
    el.scrollTop = Math.max(0, (target - DAY_START) * pxPerMin);
    // doar la schimbarea zilei
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day, pxPerMin]);
  return (
    <div ref={ref} className={cx("thin-scroll overflow-y-auto", fill && "absolute inset-0 px-3")} style={{ height }}>
      <div className="flex pb-3 pr-3 pt-3">
        <TimeAxis pxPerMin={pxPerMin} />
        <DayColumn day={day} pxPerMin={pxPerMin} />
      </div>
    </div>
  );
}

export function occupancy(schedule: Appt[], day: number) {
  const busy = schedule.filter((a) => a.day === day && a.status !== "liber").reduce((s, a) => s + a.duration, 0);
  return Math.round((busy / (DAY_END - DAY_START)) * 100);
}
