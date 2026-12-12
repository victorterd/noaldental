"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BellRing, Search, Sparkles, UserCheck, UserPlus, Users } from "lucide-react";
import { PATIENTS, PATIENT_STATUS, type PatientStatus } from "@/lib/data";
import { Avatar, Card, PageHeader, cx } from "@/components/ui";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

const TABS: { key: PatientStatus | "toti"; label: string }[] = [
  { key: "toti", label: "Toți" },
  { key: "activ", label: "În tratament" },
  { key: "recall", label: "Recall scadent" },
  { key: "nou", label: "Pacienți noi" },
  { key: "inactiv", label: "Inactivi" },
];

function PacientiInner() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [tab, setTab] = useState<PatientStatus | "toti">("toti");

  const rows = useMemo(
    () =>
      PATIENTS.filter(
        (p) => (tab === "toti" || p.status === tab) && (!q || norm(`${p.name} ${p.phone} ${p.plan}`).includes(norm(q))),
      ),
    [q, tab],
  );
  const count = (k: PatientStatus | "toti") => (k === "toti" ? PATIENTS.length : PATIENTS.filter((p) => p.status === k).length);

  const stats = [
    { icon: Users, label: "Pacienți în fișe", value: "1.284", hint: "date fictive" },
    { icon: UserCheck, label: "În tratament", value: String(count("activ")), hint: "în selecția de mai jos" },
    { icon: BellRing, label: "Recall scadent", value: String(count("recall")), hint: "asistentul îi contactează automat" },
    { icon: UserPlus, label: "Noi din lead-uri", value: String(count("nou")), hint: "săptămâna aceasta" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Fișe de pacient" title="Pacienți" subtitle="Planuri de tratament, următoarele vizite și ce face asistentul pentru fiecare." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="flex items-center gap-4 p-4">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest-50 text-forest-700">
              <s.icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-[12px] text-muted">{s.label}</p>
              <p className="text-[22px] font-semibold leading-tight tabular-nums">{s.value}</p>
              <p className="text-[11px] text-muted">{s.hint}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4">
          <div className="no-scrollbar flex gap-1 overflow-x-auto" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={cx(
                  "flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition",
                  tab === t.key ? "bg-forest-800 text-white" : "text-muted hover:bg-cream-100 hover:text-ink",
                )}
              >
                {t.label}
                <span className={cx("text-[11px]", tab === t.key ? "text-forest-200" : "text-muted/70")}>{count(t.key)}</span>
              </button>
            ))}
          </div>
          <label className="ml-auto flex h-9 min-w-[220px] items-center gap-2 rounded-xl bg-cream-50 px-3 ring-1 ring-line focus-within:ring-forest-600">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Caută pacient"
              className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted"
            />
          </label>
        </div>
        <div className="thin-scroll overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-line bg-cream-50 text-[11px] font-semibold uppercase tracking-wider text-muted">
                <th className="px-5 py-3">Pacient</th>
                <th className="px-3 py-3">Ultima vizită</th>
                <th className="px-3 py-3">Următoarea programare</th>
                <th className="px-3 py-3">Plan de tratament</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-5 py-3">Asistentul AI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((p) => {
                const st = PATIENT_STATUS[p.status];
                return (
                  <tr key={p.id} className="transition hover:bg-cream-50">
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-3">
                        <Avatar name={p.name} size={34} />
                        <span>
                          <span className="block font-semibold">{p.name}</span>
                          <span className="block text-[12px] text-muted">
                            {p.age} ani · {p.phone}
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted">{p.lastVisit}</td>
                    <td className="px-3 py-3">{p.next ?? <span className="text-muted">Nicio programare</span>}</td>
                    <td className="px-3 py-3">
                      <span className="block">{p.plan}</span>
                      {p.progress > 0 && (
                        <span className="mt-1.5 block h-1.5 w-28 overflow-hidden rounded-full bg-cream-200">
                          <span className="block h-full rounded-full bg-forest-600" style={{ width: `${p.progress * 100}%` }} />
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <span className={cx("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset", st.pill)}>
                        <span className={cx("h-1.5 w-1.5 rounded-full", st.dot)} /> {st.label}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="flex items-start gap-1.5 text-[12px] text-muted">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600" /> {p.aiNote}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {rows.length === 0 && <p className="p-10 text-center text-[14px] text-muted">Niciun pacient găsit.</p>}
        </div>
      </Card>
    </div>
  );
}

export default function PacientiPage() {
  return (
    <Suspense>
      <PacientiInner />
    </Suspense>
  );
}
