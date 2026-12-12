import { STATUS_META, type Source, type Status } from "@/lib/data";

export function StatusBadge({ status, size = "sm" }: { status: Status; size?: "sm" | "md" }) {
  const m = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium ring-1 ring-inset ${m.pill} ${
        size === "md" ? "px-3 py-1 text-sm" : "px-2 py-0.5 text-xs"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} aria-hidden />
      {m.label}
    </span>
  );
}

const SOURCE_STYLE: Record<Source, string> = {
  Meta: "bg-[#1877f2]",
  Google: "bg-[#e3a008]",
  Site: "bg-forest-600",
};

export function SourceBadge({ source }: { source: Source }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <span className={`h-2 w-2 rounded-sm ${SOURCE_STYLE[source]}`} aria-hidden />
      {source === "Site" ? "Site" : source}
    </span>
  );
}
