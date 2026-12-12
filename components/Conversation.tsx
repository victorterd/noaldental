"use client";

import { useEffect, useRef } from "react";
import type { Lead } from "@/lib/data";

function Ticks() {
  return (
    <svg viewBox="0 0 18 12" className="h-3 w-4 fill-none stroke-sky-600" strokeWidth="1.6" aria-label="Citit">
      <path d="M1 6.5 4.5 10 11 2" />
      <path d="M7 8.5 8.5 10 15 2" />
    </svg>
  );
}

export default function Conversation({ lead }: { lead: Lead }) {
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [lead.id, lead.messages.length]);

  const initials = lead.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <section
      aria-label={`Conversația cu ${lead.name}`}
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-cream-300/70"
    >
      <header className="flex items-center gap-3 bg-forest-900 px-4 py-3 text-cream-50">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-forest-700 text-sm font-semibold">
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{lead.name}</p>
          <p className="truncate text-xs text-forest-200">{lead.phone} · WhatsApp</p>
        </div>
        <span className="rounded-full bg-forest-800 px-2.5 py-1 text-[11px] text-forest-200">Doar citire</span>
      </header>

      <div ref={scroller} className="chat-wallpaper thin-scroll min-h-0 flex-1 space-y-1.5 overflow-y-auto px-4 py-4">
        {lead.messages.map((m, i) => {
          if (m.kind === "day")
            return (
              <div key={i} className="flex justify-center py-1.5">
                <span className="rounded-md bg-cream-50/90 px-2.5 py-0.5 text-[11px] font-medium text-muted shadow-sm">
                  {m.text}
                </span>
              </div>
            );
          if (m.kind === "system")
            return (
              <div key={i} className="flex justify-center py-1">
                <span className="max-w-[85%] rounded-md bg-amber-50 px-3 py-1 text-center text-[11px] text-amber-900 shadow-sm ring-1 ring-amber-200/70">
                  {m.text}
                  {m.time && <span className="ml-1 opacity-60">· {m.time}</span>}
                </span>
              </div>
            );
          const out = m.kind === "assistant";
          return (
            <div key={i} className={`flex ${out ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[82%] rounded-xl px-3 py-2 text-sm leading-relaxed shadow-sm ${
                  out ? "rounded-tr-sm bg-[#d8ecd6] text-ink" : "rounded-tl-sm bg-white text-ink"
                }`}
              >
                {out && <p className="mb-0.5 text-[11px] font-semibold text-forest-700">Asistent AI · Noal Dental</p>}
                <p className="whitespace-pre-line">{m.text}</p>
                <p className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-muted">
                  {m.time}
                  {out && <Ticks />}
                </p>
              </div>
            </div>
          );
        })}

        {lead.status === "nou" && (
          <div className="flex justify-end">
            <div className="flex items-center gap-2 rounded-xl rounded-tr-sm bg-[#d8ecd6] px-3 py-2 text-xs text-forest-700 shadow-sm">
              Asistentul scrie
              <span className="flex gap-0.5" aria-hidden>
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-forest-700" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-forest-700" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-forest-700" />
              </span>
            </div>
          </div>
        )}
      </div>

      <footer className="flex items-center gap-2 border-t border-cream-300/70 bg-cream-100 px-4 py-2.5 text-xs text-muted">
        <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden>
          <path d="M10 2a4 4 0 0 0-4 4v2H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-1V6a4 4 0 0 0-4-4Zm-2 6V6a2 2 0 1 1 4 0v2H8Z" />
        </svg>
        Conversație gestionată de asistentul AI. Panoul afișează mesajele doar pentru citire.
      </footer>
    </section>
  );
}
