import { formatDuration, type Lead } from "@/lib/data";

export default function KpiBar({ leads }: { leads: Lead[] }) {
  const proposed = leads.filter((l) => l.status === "propusa").length;
  const confirmed = leads.filter((l) => l.status === "confirmat").length;
  const times = leads.map((l) => l.responseSec).filter((s): s is number => s !== null);
  const avg = times.reduce((a, b) => a + b, 0) / Math.max(times.length, 1);

  const items = [
    { label: "Cereri", value: String(leads.length), hint: "în ultimele 48 de ore" },
    { label: "Programări propuse", value: String(proposed), hint: "așteaptă confirmarea recepției" },
    { label: "Confirmate", value: String(confirmed), hint: "trecute în calendar" },
    { label: "Timp mediu de răspuns", value: formatDuration(avg), hint: "primul mesaj al asistentului" },
  ];

  return (
    <section aria-label="Indicatori" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((it) => (
        <div key={it.label} className="rounded-2xl border border-cream-300/70 bg-cream-50 px-5 py-4">
          <p className="text-sm text-muted">{it.label}</p>
          <p className="mt-1 font-serif text-3xl font-semibold tabular-nums text-forest-900">{it.value}</p>
          <p className="mt-1 text-xs text-muted">{it.hint}</p>
        </div>
      ))}
    </section>
  );
}
