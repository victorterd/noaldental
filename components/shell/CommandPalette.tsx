"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { PATIENTS, STATUS } from "@/lib/data";
import { Avatar, cx } from "../ui";

type Item = { key: string; group: string; label: string; hint: string; run: () => void; avatar?: string };

const PAGES = [
  { href: "/", label: "Azi" },
  { href: "/lead-uri", label: "Lead-uri" },
  { href: "/agenda", label: "Agendă" },
  { href: "/pacienti", label: "Pacienți" },
  { href: "/asistent", label: "Asistent AI" },
  { href: "/rapoarte", label: "Rapoarte" },
];

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen, leads, openLead } = useStore();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (paletteOpen) {
      setQ("");
      setActive(0);
      setTimeout(() => input.current?.focus(), 10);
    }
  }, [paletteOpen]);

  const items = useMemo<Item[]>(() => {
    const close = () => setPaletteOpen(false);
    const all: Item[] = [
      ...leads.map((l) => ({
        key: l.id,
        group: "Lead-uri",
        label: l.name,
        hint: `${l.treatment} · ${STATUS[l.status].label}`,
        avatar: l.name,
        run: () => {
          close();
          openLead(l.id);
        },
      })),
      ...PATIENTS.map((p) => ({
        key: p.id,
        group: "Pacienți",
        label: p.name,
        hint: `${p.plan} · ${p.phone}`,
        avatar: p.name,
        run: () => {
          close();
          router.push(`/pacienti?q=${encodeURIComponent(p.name)}`);
        },
      })),
      ...PAGES.map((p) => ({
        key: p.href,
        group: "Pagini",
        label: p.label,
        hint: "Deschide pagina",
        run: () => {
          close();
          router.push(p.href);
        },
      })),
    ];
    const n = norm(q.trim());
    if (!n) return [...all.filter((i) => i.group === "Pagini"), ...all.filter((i) => i.group === "Lead-uri").slice(0, 5)];
    return all.filter((i) => norm(`${i.label} ${i.hint}`).includes(n)).slice(0, 12);
  }, [q, leads, openLead, router, setPaletteOpen]);

  if (!paletteOpen) return null;

  const groups = [...new Set(items.map((i) => i.group))];

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]">
      <div className="absolute inset-0 bg-forest-950/35 backdrop-blur-[2px]" onClick={() => setPaletteOpen(false)} />
      <div
        role="dialog"
        aria-label="Căutare"
        className="fade-up relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="h-4 w-4 text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, items.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter") {
                items[active]?.run();
              } else if (e.key === "Escape") {
                setPaletteOpen(false);
              }
            }}
            placeholder="Caută după nume, tratament, telefon…"
            className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
          />
          <kbd className="rounded-md bg-cream-100 px-1.5 py-0.5 text-[11px] text-muted">Esc</kbd>
        </div>
        <div className="thin-scroll max-h-[420px] overflow-y-auto p-2">
          {items.length === 0 && <p className="px-3 py-8 text-center text-[14px] text-muted">Niciun rezultat pentru „{q}”.</p>}
          {groups.map((g) => (
            <div key={g} className="mb-1">
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted">{g}</p>
              {items
                .filter((i) => i.group === g)
                .map((i) => {
                  const idx = items.indexOf(i);
                  return (
                    <button
                      key={i.key}
                      type="button"
                      onMouseEnter={() => setActive(idx)}
                      onClick={i.run}
                      className={cx(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left",
                        idx === active ? "bg-forest-50" : "hover:bg-cream-50",
                      )}
                    >
                      {i.avatar ? (
                        <Avatar name={i.avatar} size={30} />
                      ) : (
                        <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-cream-100">
                          <ArrowRight className="h-3.5 w-3.5 text-muted" />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14px] font-medium">{i.label}</span>
                        <span className="block truncate text-[12px] text-muted">{i.hint}</span>
                      </span>
                      {idx === active && <CornerDownLeft className="h-3.5 w-3.5 text-muted" />}
                    </button>
                  );
                })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
