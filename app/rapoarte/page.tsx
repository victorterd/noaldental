"use client";

import { useEffect, useRef, useState } from "react";
import { Table2, LineChart as LineIcon } from "lucide-react";
import { REPORT, SOURCE_COLOR } from "@/lib/data";
import { Card, CardHeader, PageHeader, cx } from "@/components/ui";

const SERIES = [
  { key: "weeklyLeads" as const, label: "Cereri", color: "#1f8a5c" },
  { key: "weeklyBooked" as const, label: "Programări", color: "#d08a1e" },
];

function TrendChart() {
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(720);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(320, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [table]);
  const H = 280;
  const P = { l: 36, r: 96, t: 16, b: 30 };
  const max = 50;
  const n = REPORT.weeks.length;
  const x = (i: number) => P.l + (i * (W - P.l - P.r)) / (n - 1);
  const y = (v: number) => P.t + (1 - v / max) * (H - P.t - P.b);

  return (
    <Card>
      <CardHeader
        title="Cereri și programări pe săptămână"
        subtitle="Ultimele 8 săptămâni"
        right={
          <button
            type="button"
            onClick={() => setTable((t) => !t)}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-muted ring-1 ring-line hover:text-ink"
          >
            {table ? <LineIcon className="h-3.5 w-3.5" /> : <Table2 className="h-3.5 w-3.5" />}
            {table ? "Grafic" : "Tabel"}
          </button>
        }
      />
      <div className="flex gap-4 px-5 pt-3">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5 text-[12px] text-muted">
            <span className="h-2 w-4 rounded-full" style={{ background: s.color }} /> {s.label}
          </span>
        ))}
      </div>
      {table ? (
        <div className="px-5 pb-5 pt-3">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-line text-left text-[11px] uppercase tracking-wider text-muted">
                <th className="py-2">Săptămâna</th>
                <th className="py-2 text-right">Cereri</th>
                <th className="py-2 text-right">Programări</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line tabular-nums">
              {REPORT.weeks.map((w, i) => (
                <tr key={w}>
                  <td className="py-2">{w}</td>
                  <td className="py-2 text-right">{REPORT.weeklyLeads[i]}</td>
                  <td className="py-2 text-right">{REPORT.weeklyBooked[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div ref={box} className="relative mx-3 mb-3">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block" role="img" aria-label="Cereri și programări pe săptămână">
            {[0, 10, 20, 30, 40, 50].map((v) => (
              <g key={v}>
                <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} stroke="#efe9dd" strokeWidth={1} />
                <text x={P.l - 8} y={y(v) + 4} textAnchor="end" fontSize={11} fill="#69736d">
                  {v}
                </text>
              </g>
            ))}
            {REPORT.weeks.map((w, i) => (
              <text key={w} x={x(i)} y={H - 8} textAnchor="middle" fontSize={11} fill="#69736d">
                {w}
              </text>
            ))}
            {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={P.t} y2={H - P.b} stroke="#c9b993" strokeWidth={1} />}
            {SERIES.map((s) => {
              const data = REPORT[s.key];
              const d = data.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
              const area = `${d} L${x(n - 1)},${y(0)} L${x(0)},${y(0)} Z`;
              return (
                <g key={s.key}>
                  <path d={area} fill={s.color} opacity={0.08} />
                  <path d={d} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                  <circle cx={x(n - 1)} cy={y(data[n - 1])} r={4.5} fill={s.color} stroke="#fff" strokeWidth={2} />
                  <text x={x(n - 1) + 10} y={y(data[n - 1]) + 4} fontSize={12} fill="#17211c" fontWeight={600}>
                    {data[n - 1]} {s.label.toLowerCase()}
                  </text>
                  {hover !== null && (
                    <circle cx={x(hover)} cy={y(data[hover])} r={4.5} fill={s.color} stroke="#fff" strokeWidth={2} />
                  )}
                </g>
              );
            })}
            {REPORT.weeks.map((w, i) => (
              <rect
                key={w}
                x={x(i) - (W - P.l - P.r) / (n - 1) / 2}
                y={P.t}
                width={(W - P.l - P.r) / (n - 1)}
                height={H - P.t - P.b}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              />
            ))}
          </svg>
          {hover !== null && (
            <div
              className="pointer-events-none absolute top-4 rounded-xl bg-forest-900 px-3 py-2 text-[12px] text-white shadow-lg"
              style={{ left: `calc(${(x(hover) / W) * 100}% + ${hover > n / 2 ? -150 : 16}px)` }}
            >
              <p className="font-semibold">Săptămâna {REPORT.weeks[hover]}</p>
              {SERIES.map((s) => (
                <p key={s.key} className="mt-0.5 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  {s.label}: <span className="font-semibold tabular-nums">{REPORT[s.key][hover]}</span>
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

function SourceBars() {
  const [hover, setHover] = useState<string | null>(null);
  const max = Math.max(...REPORT.bySource.map((s) => s.leads));
  return (
    <Card>
      <CardHeader title="Cereri pe sursă" subtitle="Ultimele 30 de zile · treceți cu mouse-ul pentru rata de programare" />
      <ul className="space-y-4 px-5 pb-6 pt-5">
        {REPORT.bySource.map((s) => (
          <li
            key={s.source}
            className="relative"
            onMouseEnter={() => setHover(s.source)}
            onMouseLeave={() => setHover(null)}
          >
            <div className="mb-1.5 flex justify-between text-[13px]">
              <span className="font-medium">{s.source}</span>
              <span className="text-muted">{s.booked} programate</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-6 flex-1">
                <div
                  className="h-full rounded-r-[4px] transition-opacity"
                  style={{ width: `${(s.leads / max) * 100}%`, background: SOURCE_COLOR[s.source], opacity: hover && hover !== s.source ? 0.4 : 1 }}
                />
              </div>
              <span className="w-8 text-right text-[13px] font-semibold tabular-nums">{s.leads}</span>
            </div>
            {hover === s.source && (
              <div className="absolute -top-2 right-12 z-10 rounded-xl bg-forest-900 px-3 py-2 text-[12px] text-white shadow-lg">
                {s.source}: {s.leads} cereri · {s.booked} programări · {Math.round((s.booked / s.leads) * 100)}% rată
              </div>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Funnel() {
  const max = REPORT.funnel[0].value;
  return (
    <Card>
      <CardHeader title="De la cerere la vizită" subtitle="Ultimele 30 de zile · procentul arată trecerea de la pasul anterior" />
      <ul className="space-y-3 px-5 pb-6 pt-5">
        {REPORT.funnel.map((f, i) => (
          <li key={f.label}>
            <div className="mb-1 flex justify-between text-[13px]">
              <span>{f.label}</span>
              <span className="text-muted">
                {i > 0 && `${Math.round((f.value / REPORT.funnel[i - 1].value) * 100)}% · `}
                <span className="font-semibold text-ink tabular-nums">{f.value}</span>
              </span>
            </div>
            <div className="h-5 rounded-r-[4px] bg-forest-600" style={{ width: `${(f.value / max) * 100}%`, opacity: 1 - i * 0.12 }} />
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function Rapoarte() {
  const f = REPORT.funnel;
  const kpis = [
    ["Cereri", String(f[0].value), "ultimele 30 de zile"],
    ["Rată de programare", `${Math.round((f[3].value / f[0].value) * 100)}%`, "cereri care devin programări confirmate"],
    ["Prezentare", `${Math.round((f[4].value / f[3].value) * 100)}%`, "datorită reminderelor automate"],
    ["Timp de răspuns", "17 sec", `înainte de asistent: ${REPORT.responseBefore}`],
  ];
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Date fictive pentru demo" title="Rapoarte" subtitle="Cum transformă asistentul cererile din reclame în pacienți." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map(([label, value, hint], i) => (
          <Card key={label} className={cx("p-5", i === 1 && "border-transparent !bg-forest-900 text-white")}>
            <p className={cx("text-[13px]", i === 1 ? "text-forest-200" : "text-muted")}>{label}</p>
            <p className="mt-1 text-[30px] font-semibold tracking-[-0.02em] tabular-nums">{value}</p>
            <p className={cx("text-[12px]", i === 1 ? "text-forest-200/80" : "text-muted")}>{hint}</p>
          </Card>
        ))}
      </div>
      <TrendChart />
      <div className="grid gap-6 lg:grid-cols-2">
        <SourceBars />
        <Funnel />
      </div>
    </div>
  );
}
