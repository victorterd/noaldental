"use client";

import { useEffect, useMemo, useState } from "react";
import { INITIAL_LEADS, confirmationText, type Lead, type Message, type Source, type Status } from "@/lib/data";
import KpiBar from "./KpiBar";
import LeadList from "./LeadList";
import Conversation from "./Conversation";
import LeadDetails from "./LeadDetails";
import WeekCalendar from "./WeekCalendar";

type Tab = "leaduri" | "calendar";

// Ora demo: câteva minute după ultimul mesaj din conversație, ca firul să rămână coerent.
function demoTime(messages: Message[]) {
  const last = [...messages].reverse().find((m) => "time" in m && m.time) as { time: string } | undefined;
  const [h, m] = (last?.time ?? "10:00").split(":").map(Number);
  const t = Math.min(h * 60 + m + 4, 23 * 60 + 59);
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_LEADS[0].id);
  const [source, setSource] = useState<Source | "toate">("toate");
  const [status, setStatus] = useState<Status | "toate">("toate");
  const [tab, setTab] = useState<Tab>("leaduri");
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: string; text: string } | null>(null);

  const filtered = useMemo(
    () =>
      leads.filter(
        (l) => (source === "toate" || l.source === source) && (status === "toate" || l.status === status),
      ),
    [leads, source, status],
  );
  const selected = leads.find((l) => l.id === selectedId) ?? null;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  function confirm(id: string) {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id || l.status !== "propusa" || !l.appointment) return l;
        const time = demoTime(l.messages);
        const lastDay = [...l.messages].reverse().find((m) => m.kind === "day");
        const extra: Message[] = [];
        if (!lastDay || lastDay.text !== "Azi") extra.push({ kind: "day", text: "Azi" });
        extra.push({ kind: "system", time, text: "Programare confirmată de recepție" });
        extra.push({ kind: "assistant", time, text: confirmationText(l) });
        return { ...l, status: "confirmat", messages: [...l.messages, ...extra] };
      }),
    );
    setHighlightId(id);
    const lead = leads.find((l) => l.id === id);
    setToast({ id, text: `Programarea pentru ${lead?.name} a fost confirmată și adăugată în calendar.` });
  }

  function openLead(id: string) {
    setSelectedId(id);
    setTab("leaduri");
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-[1500px] flex-col gap-5 px-4 py-5 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-900 font-serif text-lg font-semibold text-cream-100">
            N
          </span>
          <div>
            <h1 className="font-serif text-xl font-semibold leading-tight text-forest-900">Noal Dental Clinic</h1>
            <p className="text-sm text-muted">București · Panou programări cu asistent AI</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-cream-200 px-3 py-1 text-xs font-medium text-muted">
            Demo · date fictive
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-xs font-medium text-forest-800 ring-1 ring-inset ring-forest-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            Asistent activ
          </span>
        </div>
      </header>

      <KpiBar leads={leads} />

      <div role="tablist" aria-label="Vizualizare" className="flex gap-1 self-start rounded-xl bg-cream-200/70 p-1">
        {(
          [
            ["leaduri", "Lead-uri și conversații"],
            ["calendar", "Calendar săptămânal"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            role="tab"
            type="button"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${
              tab === key ? "bg-cream-50 text-forest-900 shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "leaduri" ? (
        <main className="grid gap-4 lg:h-[calc(100vh-15rem)] lg:min-h-[620px] lg:grid-cols-[340px_1fr] xl:grid-cols-[340px_1fr_320px]">
          <LeadList
            leads={filtered}
            allLeads={leads}
            selectedId={selectedId}
            onSelect={setSelectedId}
            source={source}
            status={status}
            onSource={setSource}
            onStatus={setStatus}
          />
          {selected ? (
            <>
              <div className="h-[560px] min-h-0 lg:h-auto">
                <Conversation lead={selected} />
              </div>
              <div className="min-h-0 lg:col-start-2 xl:col-start-auto">
                <LeadDetails
                  lead={selected}
                  onConfirm={confirm}
                  onShowCalendar={() => {
                    setHighlightId(selected.id);
                    setTab("calendar");
                  }}
                />
              </div>
            </>
          ) : (
            <p className="text-muted">Selectați un lead din listă.</p>
          )}
        </main>
      ) : (
        <main>
          <WeekCalendar leads={leads} highlightId={highlightId} onOpenLead={openLead} />
        </main>
      )}

      {toast && tab !== "calendar" && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex w-[min(92vw,560px)] -translate-x-1/2 items-center gap-3 rounded-2xl bg-forest-900 px-4 py-3 text-sm text-cream-50 shadow-xl"
        >
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-forest-950">
            ✓
          </span>
          <span className="flex-1">{toast.text}</span>
          <button
            type="button"
            onClick={() => {
              setTab("calendar");
              setToast(null);
            }}
            className="shrink-0 rounded-lg bg-cream-100 px-3 py-1 text-xs font-semibold text-forest-900 hover:bg-cream-50"
          >
            Vezi în calendar
          </button>
        </div>
      )}
    </div>
  );
}
