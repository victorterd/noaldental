import { endTime, formatAppointmentDate, formatDuration, type Lead } from "@/lib/data";
import { SourceBadge, StatusBadge } from "./Badges";

const capitalize = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5 text-sm">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className="text-right text-ink">{children}</dd>
    </div>
  );
}

export default function LeadDetails({
  lead,
  onConfirm,
  onShowCalendar,
}: {
  lead: Lead;
  onConfirm: (id: string) => void;
  onShowCalendar: () => void;
}) {
  const a = lead.appointment;

  return (
    <aside
      aria-label="Detalii lead și programare"
      className="thin-scroll flex min-h-0 flex-col gap-4 overflow-y-auto rounded-2xl border border-cream-300/70 bg-cream-50 p-4"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-serif text-lg font-semibold text-forest-900">{lead.name}</h2>
          <span className="text-xs text-muted">{lead.id}</span>
        </div>
        <div className="mt-2">
          <StatusBadge status={lead.status} size="md" />
        </div>
      </div>

      <dl className="divide-y divide-cream-200">
        <Row label="Tratament">{lead.treatment}</Row>
        <Row label="Sursă">
          <SourceBadge source={lead.source} />
        </Row>
        <Row label="Campanie">{lead.campaign}</Row>
        <Row label="Cerere primită">
          {lead.requestDay}, {lead.requestTime}
        </Row>
        <Row label="Primul răspuns">
          {lead.responseSec === null ? "în curs" : formatDuration(lead.responseSec)}
        </Row>
      </dl>

      {lead.status === "receptie" && (
        <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-900 ring-1 ring-inset ring-rose-200">
          <p className="font-semibold">Predat recepției</p>
          <p className="mt-1 leading-relaxed">{lead.handoffReason}</p>
          <p className="mt-2 text-xs text-rose-800/80">Telefon pacient: {lead.phone}</p>
        </div>
      )}

      {lead.followUp && lead.status === "conversatie" && (
        <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-inset ring-amber-200">
          <p className="font-semibold">Follow-up trimis</p>
          <p className="mt-1 leading-relaxed">
            Pacientul nu a mai răspuns. Asistentul a trimis automat un mesaj de revenire a doua zi la 9:30.
          </p>
        </div>
      )}

      <div className="rounded-xl border border-cream-300/70 bg-white/60 p-3">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted">Programare</h3>
        {a ? (
          <>
            <p className="mt-2 font-serif text-xl font-semibold text-forest-900">
              {capitalize(formatAppointmentDate(a))}
            </p>
            <p className="text-sm tabular-nums text-ink">
              {a.start} – {endTime(a)} · {a.duration} min
            </p>
            <dl className="mt-2 divide-y divide-cream-200">
              <Row label="Tip">{a.type}</Row>
              <Row label="Medic">{a.doctor}</Row>
              <Row label="Locație">Noal Dental Clinic, București</Row>
            </dl>

            {lead.status === "propusa" && (
              <button
                type="button"
                onClick={() => onConfirm(lead.id)}
                className="mt-3 w-full rounded-xl bg-forest-800 px-4 py-2.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
              >
                Confirmă programarea
              </button>
            )}
            {lead.status === "propusa" && (
              <p className="mt-2 text-xs text-muted">
                Asistentul trimite automat confirmarea pacientului, iar programarea apare în calendar.
              </p>
            )}
            {lead.status === "confirmat" && (
              <button
                type="button"
                onClick={onShowCalendar}
                className="mt-3 w-full rounded-xl px-4 py-2 text-sm font-medium text-forest-800 ring-1 ring-inset ring-forest-200 transition hover:bg-forest-50"
              >
                Vezi în calendar
              </button>
            )}
          </>
        ) : (
          <p className="mt-2 text-sm text-muted">
            {lead.status === "receptie"
              ? "Nicio programare. Recepția preia discuția."
              : "Încă nu există o programare propusă."}
          </p>
        )}
      </div>
    </aside>
  );
}
