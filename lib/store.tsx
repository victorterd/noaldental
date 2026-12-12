"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  AUTOMATIONS,
  BASE_SCHEDULE,
  INITIAL_LEADS,
  NOW_TIME,
  RECEPTIONIST,
  leadToAppt,
  type Appt,
  type Automation,
  type Lead,
} from "./data";

export type Toast = { id: number; title: string; text?: string; action?: { label: string; href: string } };

type Store = {
  leads: Lead[];
  schedule: Appt[];
  confirm: (id: string) => void;
  takeOver: (id: string) => void;
  openLeadId: string | null;
  openLead: (id: string) => void;
  closeLead: () => void;
  highlightId: string | null;
  toasts: Toast[];
  pushToast: (t: Omit<Toast, "id">) => void;
  dismissToast: (id: number) => void;
  automations: Automation[];
  toggleAutomation: (id: string) => void;
  paletteOpen: boolean;
  setPaletteOpen: (v: boolean) => void;
};

const Ctx = createContext<Store | null>(null);

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore în afara StoreProvider");
  return s;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [openLeadId, setOpenLeadId] = useState<string | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [automations, setAutomations] = useState<Automation[]>(AUTOMATIONS);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const pushToast = useCallback(
    (t: Omit<Toast, "id">) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { ...t, id }]);
      setTimeout(() => dismissToast(id), 6000);
    },
    [dismissToast],
  );

  const confirm = useCallback(
    (id: string) => {
      const lead = leads.find((l) => l.id === id);
      if (!lead || lead.status !== "propusa" || !lead.appointment) return;
      setLeads((prev) =>
        prev.map((l) =>
          l.id !== id
            ? l
            : {
                ...l,
                status: "confirmat",
                confirmedNow: true,
                nextStep: "Asistentul trimite automat un reminder cu 24 de ore înainte.",
                timeline: [
                  ...l.timeline,
                  { when: `Azi, ${NOW_TIME}`, actor: "staff", text: `${RECEPTIONIST} (recepție) a confirmat programarea` },
                  { when: `Azi, ${NOW_TIME}`, actor: "ai", text: `Confirmare trimisă pacientului pe ${l.channel}` },
                ],
              },
        ),
      );
      setHighlightId(`appt-${id}`);
      pushToast({
        title: "Programare confirmată",
        text: `${lead.name} a primit confirmarea pe ${lead.channel}. Programarea e în agendă.`,
        action: { label: "Vezi în agendă", href: `/agenda?zi=${lead.appointment.day}` },
      });
    },
    [leads, pushToast],
  );

  const takeOver = useCallback(
    (id: string) => {
      const lead = leads.find((l) => l.id === id);
      if (!lead) return;
      setLeads((prev) =>
        prev.map((l) =>
          l.id !== id
            ? l
            : {
                ...l,
                assignee: `${RECEPTIONIST} (recepție)`,
                timeline: [
                  ...l.timeline,
                  { when: `Azi, ${NOW_TIME}`, actor: "staff", text: `${RECEPTIONIST} (recepție) a preluat cazul` },
                ],
              },
        ),
      );
      pushToast({ title: "Caz preluat", text: `Asistentul nu mai scrie în conversația cu ${lead.name}.` });
    },
    [leads, pushToast],
  );

  const schedule = useMemo(
    () => [...BASE_SCHEDULE, ...(leads.map(leadToAppt).filter(Boolean) as Appt[])].sort((a, b) => a.day - b.day || a.start - b.start),
    [leads],
  );

  const value: Store = {
    leads,
    schedule,
    confirm,
    takeOver,
    openLeadId,
    openLead: setOpenLeadId,
    closeLead: () => setOpenLeadId(null),
    highlightId,
    toasts,
    pushToast,
    dismissToast,
    automations,
    toggleAutomation: (id) => setAutomations((a) => a.map((x) => (x.id === id ? { ...x, on: !x.on } : x))),
    paletteOpen,
    setPaletteOpen,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
