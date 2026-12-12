import { SOURCES, STATUS_META, STATUS_ORDER, type Lead, type Source, type Status } from "@/lib/data";
import { SourceBadge, StatusBadge } from "./Badges";

type Props = {
  leads: Lead[];
  allLeads: Lead[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  source: Source | "toate";
  status: Status | "toate";
  onSource: (s: Source | "toate") => void;
  onStatus: (s: Status | "toate") => void;
};

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
        active
          ? "bg-forest-800 text-cream-50"
          : "bg-cream-100 text-ink ring-1 ring-inset ring-cream-300 hover:bg-cream-200"
      }`}
    >
      {children}
    </button>
  );
}

export default function LeadList(p: Props) {
  const countBy = (s: Status) => p.allLeads.filter((l) => l.status === s).length;

  return (
    <section
      aria-label="Lead-uri"
      className="flex max-h-[520px] min-h-0 flex-col overflow-hidden rounded-2xl border border-cream-300/70 bg-cream-50 lg:max-h-none"
    >
      <div className="space-y-3 border-b border-cream-300/70 p-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-lg font-semibold text-forest-900">Lead-uri</h2>
          <span className="text-xs text-muted">
            {p.leads.length} din {p.allLeads.length}
          </span>
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Sursă</p>
          <div className="flex flex-wrap gap-1.5">
            <Chip active={p.source === "toate"} onClick={() => p.onSource("toate")}>
              Toate
            </Chip>
            {SOURCES.map((s) => (
              <Chip key={s} active={p.source === s} onClick={() => p.onSource(s)}>
                {s}
              </Chip>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Status</p>
          <div className="flex flex-wrap gap-1.5">
            <Chip active={p.status === "toate"} onClick={() => p.onStatus("toate")}>
              Toate
            </Chip>
            {STATUS_ORDER.map((s) => (
              <Chip key={s} active={p.status === s} onClick={() => p.onStatus(s)}>
                <span className={`h-1.5 w-1.5 rounded-full ${STATUS_META[s].dot}`} aria-hidden />
                {STATUS_META[s].label}
                <span className="opacity-60">{countBy(s)}</span>
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <ul className="thin-scroll min-h-0 flex-1 divide-y divide-cream-200 overflow-y-auto">
        {p.leads.length === 0 && (
          <li className="p-6 text-center text-sm text-muted">Niciun lead pentru filtrele alese.</li>
        )}
        {p.leads.map((l) => {
          const active = l.id === p.selectedId;
          return (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => p.onSelect(l.id)}
                aria-current={active ? "true" : undefined}
                className={`flex w-full flex-col gap-1.5 px-4 py-3 text-left transition ${
                  active ? "bg-forest-50 shadow-[inset_3px_0_0] shadow-forest-700" : "hover:bg-cream-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-medium text-ink">{l.name}</span>
                  <span className="shrink-0 text-xs tabular-nums text-muted">
                    {l.requestDay}, {l.requestTime}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm text-muted">{l.treatment}</span>
                  <SourceBadge source={l.source} />
                </div>
                <div>
                  <StatusBadge status={l.status} />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
