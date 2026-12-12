import { EXISTING_APPOINTMENTS, WEEK_DAYS, WEEK_LABEL, endTime, type Appointment, type Lead } from "@/lib/data";

const START_H = 9;
const END_H = 20;
const PX_PER_H = 60;
const HOURS = Array.from({ length: END_H - START_H }, (_, i) => START_H + i);

function top(a: Appointment) {
  const [h, m] = a.start.split(":").map(Number);
  return ((h - START_H) * 60 + m) * (PX_PER_H / 60);
}

export default function WeekCalendar({
  leads,
  highlightId,
  onOpenLead,
}: {
  leads: Lead[];
  highlightId: string | null;
  onOpenLead: (id: string) => void;
}) {
  const confirmed = leads.filter((l) => l.status === "confirmat" && l.appointment);
  const pending = leads.filter((l) => l.status === "propusa").length;

  return (
    <section aria-label="Calendar săptămânal" className="rounded-2xl border border-cream-300/70 bg-cream-50">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-300/70 px-5 py-4">
        <div>
          <h2 className="font-serif text-lg font-semibold text-forest-900">Calendar · {WEEK_LABEL}</h2>
          <p className="text-sm text-muted">
            {confirmed.length} programări confirmate prin asistentul AI
            {pending > 0 && ` · ${pending} propuse așteaptă confirmarea`}
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-forest-800" aria-hidden /> Din asistentul AI
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-cream-200 ring-1 ring-inset ring-cream-300" aria-hidden /> Alte
            programări
          </span>
        </div>
      </div>

      <div className="thin-scroll overflow-x-auto">
        <div className="grid min-w-[760px] grid-cols-[56px_repeat(5,1fr)]">
          <div />
          {WEEK_DAYS.map((d) => (
            <div key={d.name} className="border-b border-l border-cream-200 px-3 py-2">
              <p className="text-sm font-semibold text-ink">{d.name}</p>
              <p className="text-xs text-muted">{d.date} dec.</p>
            </div>
          ))}

          <div className="relative" style={{ height: HOURS.length * PX_PER_H }}>
            {HOURS.map((h, i) => (
              <span
                key={h}
                className="absolute right-2 text-[11px] tabular-nums text-muted"
                style={{ top: i * PX_PER_H + 3 }}
              >
                {`${h}:00`}
              </span>
            ))}
          </div>

          {WEEK_DAYS.map((d, dayIdx) => (
            <div
              key={d.name}
              className="relative border-l border-cream-200"
              style={{
                height: HOURS.length * PX_PER_H,
                backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${
                  PX_PER_H - 1
                }px, var(--color-cream-200) ${PX_PER_H - 1}px, var(--color-cream-200) ${PX_PER_H}px)`,
              }}
            >
              {EXISTING_APPOINTMENTS.filter((a) => a.day === dayIdx).map((a, i) => (
                <div
                  key={i}
                  className="absolute inset-x-1 overflow-hidden rounded-md bg-cream-200 px-2 py-1 text-[11px] leading-tight text-muted ring-1 ring-inset ring-cream-300"
                  style={{ top: top(a) + 1, height: a.duration - 2 }}
                >
                  {a.duration <= 30 ? (
                    <p className="truncate">
                      <span className="font-medium text-ink/70">{a.type}</span> · {a.start}
                    </p>
                  ) : (
                    <>
                      <p className="font-medium text-ink/70">{a.type}</p>
                      <p className="tabular-nums">
                        {a.start}–{endTime(a)}
                      </p>
                    </>
                  )}
                </div>
              ))}

              {confirmed
                .filter((l) => l.appointment!.day === dayIdx)
                .map((l) => {
                  const a = l.appointment!;
                  const isNew = l.id === highlightId;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => onOpenLead(l.id)}
                      title={`${l.name} · ${a.type} · ${a.doctor}`}
                      className={`absolute inset-x-1 overflow-hidden rounded-md bg-forest-800 px-2 py-1 text-left text-[11px] leading-tight text-cream-50 shadow-sm transition hover:bg-forest-900 ${
                        isNew ? "pop-in ring-2 ring-amber-400" : ""
                      }`}
                      style={{ top: top(a) + 1, height: a.duration - 2 }}
                    >
                      <p className="flex items-center gap-1 font-semibold">
                        <span className="truncate">
                          {l.name}
                          {a.duration <= 30 && <span className="font-normal text-forest-200"> · {a.start}</span>}
                        </span>
                        {isNew && (
                          <span className="shrink-0 rounded bg-amber-400 px-1 text-[9px] font-bold text-forest-950">
                            NOU
                          </span>
                        )}
                      </p>
                      {a.duration > 30 && (
                        <p className="truncate text-forest-200">
                          {a.start}–{endTime(a)} · {a.type}
                        </p>
                      )}
                    </button>
                  );
                })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
