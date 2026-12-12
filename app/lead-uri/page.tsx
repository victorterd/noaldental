"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Columns3, Headset, List, RotateCw, Search, ShieldExclamationPoint } from "lucide-react";
import { useStore } from "@/lib/store";
import { SOURCES, STATUS, STATUS_ORDER, WEEK, hhmm, type Lead, type Source, type Status } from "@/lib/data";
import { Avatar, Button, Card, PageHeader, ScoreBar, SourceTag, StatusPill, cx } from "@/components/ui";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

function apptShort(l: Lead) {
  const a = l.appointment!;
  return `${WEEK[a.day].short} ${WEEK[a.day].date} dec. · ${hhmm(a.start)}`;
}

function LeadCard({ l }: { l: Lead }) {
  const { openLead, confirm } = useStore();
  return (
    <article
      className={cx(
        "group rounded-2xl border border-line bg-white p-3.5 shadow-[0_1px_2px_rgba(20,40,30,0.04)] transition hover:-translate-y-0.5 hover:shadow-md",
        l.confirmedNow && "pop-in",
      )}
    >
      <button type="button" onClick={() => openLead(l.id)} className="block w-full text-left">
        <div className="flex items-start gap-2.5">
          <Avatar name={l.name} size={32} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold">{l.name}</p>
            <p className="truncate text-[12px] text-muted">{l.treatment}</p>
          </div>
          <span className="shrink-0 text-[11px] text-muted">{l.received.replace("Azi, ", "")}</span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <SourceTag source={l.source} />
          <ScoreBar score={l.score} />
        </div>
        <p className="mt-1 text-[11px] text-muted">prin {l.channel}</p>
        {l.appointment && (l.status === "propusa" || l.status === "confirmat") && (
          <p
            className={cx(
              "mt-3 flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium",
              l.status === "propusa" ? "bg-violet-50 text-violet-800" : "bg-emerald-50 text-emerald-800",
            )}
          >
            <CalendarDays className="h-3.5 w-3.5" /> {apptShort(l)}
          </p>
        )}
        {l.status === "receptie" && (
          <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-[12px] leading-snug text-rose-800">
            {l.assignee ? <Headset className="mt-px h-3.5 w-3.5 shrink-0" /> : <ShieldExclamationPoint className="mt-px h-3.5 w-3.5 shrink-0" />}
            {l.assignee ? `Preluat de ${l.assignee}` : l.handoffReason}
          </p>
        )}
        {l.followUp && (
          <p className="mt-3 flex items-center gap-1.5 text-[12px] text-amber-700">
            <RotateCw className="h-3.5 w-3.5" /> Follow-up automat trimis
          </p>
        )}
      </button>
      {l.status === "propusa" && (
        <Button size="sm" className="mt-3 w-full" onClick={() => confirm(l.id)}>
          Confirmă programarea
        </Button>
      )}
    </article>
  );
}

export default function LeadUri() {
  const { leads, openLead } = useStore();
  const [view, setView] = useState<"pipeline" | "lista">("pipeline");
  const [source, setSource] = useState<Source | "toate">("toate");
  const [status, setStatus] = useState<Status | "toate">("toate");
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      leads.filter(
        (l) =>
          (source === "toate" || l.source === source) &&
          (status === "toate" || l.status === status) &&
          (!q || norm(`${l.name} ${l.treatment} ${l.phone}`).includes(norm(q))),
      ),
    [leads, source, status, q],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Cereri din Meta, Google și site"
        title="Lead-uri"
        subtitle="Asistentul răspunde, califică și propune programări. Recepția confirmă."
        right={
          <div className="flex rounded-xl bg-white p-1 ring-1 ring-line" role="tablist" aria-label="Mod de afișare">
            {(
              [
                ["pipeline", "Pipeline", Columns3],
                ["lista", "Listă", List],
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
        }
      />

      {/* Filtre */}
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-10 min-w-[240px] flex-1 items-center gap-2 rounded-xl bg-white px-3 ring-1 ring-line focus-within:ring-forest-600 sm:max-w-xs">
          <Search className="h-4 w-4 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nume, tratament, telefon"
            className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted"
          />
        </label>
        <div className="flex rounded-xl bg-white p-1 ring-1 ring-line" aria-label="Filtru sursă">
          {(["toate", ...SOURCES] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={source === s}
              onClick={() => setSource(s)}
              className={cx(
                "rounded-lg px-3 py-1.5 text-[13px] font-medium transition",
                source === s ? "bg-cream-100 text-ink" : "text-muted hover:text-ink",
              )}
            >
              {s === "toate" ? "Toate sursele" : s}
            </button>
          ))}
        </div>
        {view === "lista" && (
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Status | "toate")}
            className="h-10 rounded-xl bg-white px-3 text-[13px] ring-1 ring-line outline-none"
            aria-label="Filtru status"
          >
            <option value="toate">Toate statusurile</option>
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS[s].label}
              </option>
            ))}
          </select>
        )}
        <span className="ml-auto text-[13px] text-muted">
          {filtered.length} din {leads.length} lead-uri
        </span>
      </div>

      {view === "pipeline" ? (
        <div className="thin-scroll -mx-4 overflow-x-auto px-4 pb-2 sm:-mx-8 sm:px-8">
          <div className="grid min-w-[1180px] grid-cols-5 gap-4">
            {STATUS_ORDER.map((s) => {
              const col = filtered.filter((l) => l.status === s);
              return (
                <section key={s} aria-label={STATUS[s].label} className="flex flex-col rounded-[20px] bg-[#ece6d9]/60 p-2.5">
                  <header className="flex items-center justify-between px-1.5 pb-2.5 pt-1">
                    <span className="flex items-center gap-2 text-[13px] font-semibold">
                      <span className={cx("h-2 w-2 rounded-full", STATUS[s].dot)} /> {STATUS[s].label}
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-muted">{col.length}</span>
                  </header>
                  <div className="flex flex-col gap-2.5">
                    {col.map((l) => (
                      <LeadCard key={l.id} l={l} />
                    ))}
                    {col.length === 0 && (
                      <p className="rounded-2xl border border-dashed border-cream-300 px-3 py-6 text-center text-[12px] text-muted">
                        Niciun lead
                      </p>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="thin-scroll overflow-x-auto">
            <table className="w-full min-w-[960px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-line bg-cream-50 text-[11px] font-semibold uppercase tracking-wider text-muted">
                  <th className="px-5 py-3">Lead</th>
                  <th className="px-3 py-3">Tratament</th>
                  <th className="px-3 py-3">Sursă</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Intenție</th>
                  <th className="px-3 py-3">Programare</th>
                  <th className="px-5 py-3 text-right">Primit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((l) => (
                  <tr key={l.id} onClick={() => openLead(l.id)} className="cursor-pointer transition hover:bg-cream-50">
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-3">
                        <Avatar name={l.name} size={32} />
                        <span>
                          <span className="block font-semibold">{l.name}</span>
                          <span className="block text-[12px] text-muted">{l.phone}</span>
                        </span>
                      </span>
                    </td>
                    <td className="px-3 py-3">{l.treatment}</td>
                    <td className="px-3 py-3">
                      <SourceTag source={l.source} channel={l.channel} />
                    </td>
                    <td className="px-3 py-3">
                      <StatusPill status={l.status} />
                    </td>
                    <td className="px-3 py-3">
                      <ScoreBar score={l.score} />
                    </td>
                    <td className="px-3 py-3 text-muted">{l.appointment ? apptShort(l) : "—"}</td>
                    <td className="px-5 py-3 text-right text-muted">{l.received}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="p-10 text-center text-[14px] text-muted">Niciun lead pentru filtrele alese.</p>}
          </div>
        </Card>
      )}
    </div>
  );
}
