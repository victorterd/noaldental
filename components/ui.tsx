import { Sparkles } from "lucide-react";
import { SOURCE_COLOR, STATUS, initials, type Source, type Status } from "@/lib/data";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cx("rounded-[20px] border border-line bg-white shadow-[0_1px_2px_rgba(20,40,30,0.04)]", className)}>
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  right,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("flex items-start justify-between gap-3 px-5 pt-5", className)}>
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

export function StatusPill({ status, size = "sm" }: { status: Status; size?: "sm" | "md" }) {
  const m = STATUS[status];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium ring-1 ring-inset",
        m.pill,
        size === "md" ? "px-2.5 py-1 text-[13px]" : "px-2 py-0.5 text-[11px]",
      )}
    >
      <span className={cx("h-1.5 w-1.5 rounded-full", m.dot)} aria-hidden />
      {m.label}
    </span>
  );
}

export function SourceTag({ source, channel }: { source: Source; channel?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
      <span className="h-2 w-2 rounded-[3px]" style={{ background: SOURCE_COLOR[source] }} aria-hidden />
      {source}
      {channel && <span className="text-muted/70">· {channel}</span>}
    </span>
  );
}

const AVATAR_TONES = [
  "bg-[#e3eee6] text-[#1d5a40]",
  "bg-[#f3e7d3] text-[#80551a]",
  "bg-[#e2eaf5] text-[#2c5687]",
  "bg-[#efe4f2] text-[#6b3f80]",
  "bg-[#f5e3df] text-[#8a3b2e]",
  "bg-[#e6ecdf] text-[#4b6130]",
];

export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const tone = AVATAR_TONES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_TONES.length];
  return (
    <span
      className={cx("grid shrink-0 place-items-center rounded-full font-semibold", tone)}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

export function AIChip({ label = "AI", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#e1f1e6] to-[#e7efe0] px-1.5 py-0.5 text-[10px] font-semibold text-forest-700 ring-1 ring-inset ring-forest-200",
        className,
      )}
    >
      <Sparkles className="h-2.5 w-2.5" aria-hidden />
      {label}
    </span>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost"; size?: "sm" | "md" }) {
  return (
    <button
      type="button"
      {...props}
      className={cx(
        "inline-flex items-center justify-center gap-1.5 rounded-xl font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600 disabled:opacity-50",
        size === "sm" ? "h-8 px-3 text-[12px]" : "h-10 px-4 text-[13px]",
        variant === "primary" && "bg-forest-800 text-white hover:bg-forest-900",
        variant === "secondary" && "bg-white text-ink ring-1 ring-inset ring-line hover:bg-cream-50",
        variant === "ghost" && "text-muted hover:bg-cream-100 hover:text-ink",
        className,
      )}
    />
  );
}

export function ScoreBar({ score }: { score: number }) {
  const tone = score >= 80 ? "bg-forest-600" : score >= 55 ? "bg-[#c99a3a]" : "bg-stone-400";
  return (
    <span className="flex items-center gap-2" title={`Intenție de programare estimată: ${score}%`}>
      <span className="h-1.5 w-12 overflow-hidden rounded-full bg-cream-200">
        <span className={cx("block h-full rounded-full", tone)} style={{ width: `${score}%` }} />
      </span>
      <span className="text-[11px] tabular-nums text-muted">{score}%</span>
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  right,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="text-[13px] text-muted">{eyebrow}</p>}
        <h1 className="mt-0.5 text-[28px] font-semibold tracking-[-0.02em] text-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-[14px] text-muted">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}
