"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { CONTACT, FAQ, GALLERY, PRINCIPLES, SERVICES, TEAM, VARIANTS, waLink, type Variant } from "@/lib/landing";

/* ───────────────────────── utilitare ───────────────────────── */

function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.89 9.88Zm8.41-18.3A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.48-8.41Z" />
    </svg>
  );
}

/** Titlu care apare cuvânt cu cuvânt; `accent` e scris italic. */
function Words({ text, accent, base = 0, step = 55, accentClass = "italic text-[#2fa69c]" }: {
  text: string;
  accent?: string;
  base?: number;
  step?: number;
  accentClass?: string;
}) {
  const at = accent ? text.indexOf(accent) : -1;
  const parts =
    at < 0
      ? [{ t: text, a: false }]
      : [
          { t: text.slice(0, at), a: false },
          { t: accent!, a: true },
          { t: text.slice(at + accent!.length), a: false },
        ];
  let i = 0;
  return (
    <>
      {parts.flatMap((p, pi) =>
        p.t
          .split(/(\s+)/)
          .filter(Boolean)
          .map((w, wi) =>
            /^\s+$/.test(w) ? (
              " "
            ) : (
              <span key={`${pi}-${wi}`} className="w">
                <span style={d(base + i++ * step)} className={p.a ? accentClass : undefined}>
                  {w}
                </span>
              </span>
            ),
          ),
      )}
    </>
  );
}

function Counter({ to, pad = false }: { to: number; pad?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const run = (t: number) => {
          const p = Math.min(1, (t - t0) / 1700);
          setV(Math.round((1 - Math.pow(1 - p, 4)) * to));
          if (p < 1) raf = requestAnimationFrame(run);
        };
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <span ref={ref} className="tabular-nums">{pad ? String(v).padStart(2, "0") : v}</span>;
}

function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

function ArrowSwap({ className = "h-4 w-4", up = false }: { className?: string; up?: boolean }) {
  const I = up ? ArrowUpRight : ArrowRight;
  return (
    <span className="arrow-swap" aria-hidden>
      <I className={className} />
      <I className={className} />
    </span>
  );
}

function Eyebrow({ children, dark, center }: { children: React.ReactNode; dark?: boolean; center?: boolean }) {
  return (
    <p
      data-reveal
      className={cx(
        "inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.24em]",
        dark ? "text-[#7fd6cd]" : "text-[#1f857c]",
      )}
    >
      <span className="h-px w-8 bg-current opacity-60" />
      {children}
      {center && <span className="h-px w-8 bg-current opacity-60" />}
    </p>
  );
}

function Title({ eyebrow, title, accent, text, center, dark, className }: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  center?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("max-w-3xl", center && "mx-auto text-center", className)}>
      <Eyebrow dark={dark} center={center}>
        {eyebrow}
      </Eyebrow>
      <h2
        data-reveal="words"
        className={cx(
          "mt-5 text-balance font-serif text-[44px] leading-[0.98] tracking-[-0.015em] sm:text-[64px]",
          dark ? "text-white" : "text-[#00403a]",
        )}
      >
        <Words text={title} accent={accent} step={45} accentClass={cx("italic", dark ? "text-[#7fd6cd]" : "text-[#2fa69c]")} />
      </h2>
      {text && (
        <p
          data-reveal
          style={d(250)}
          className={cx("mt-6 text-pretty text-[17px] leading-[1.7]", center && "mx-auto", "max-w-2xl", dark ? "text-[#cdeaeb]/80" : "text-[#4e6461]")}
        >
          {text}
        </p>
      )}
    </div>
  );
}

const TREATMENTS = ["Consultație", ...SERVICES.map((s) => s.name), "Nu știu încă"];
const SLOTS = [
  { k: "Dimineața", t: "09 – 12" },
  { k: "La prânz", t: "12 – 15" },
  { k: "După-amiaza", t: "15 – 20" },
  { k: "Oricând", t: "flexibil" },
];
const normPhone = (p: string) => p.replace(/[\s.\-()]/g, "");

/* ───────────────────────── formular ───────────────────────── */

function BookingForm({ variant, utm }: { variant: Variant; utm: Record<string, string> }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState(variant.service);
  const [slot, setSlot] = useState(SLOTS[3].k);
  const [isNew, setIsNew] = useState(true);
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "sent">("idle");
  const [shake, setShake] = useState(false);

  useEffect(() => setTreatment(variant.service), [variant.service]);

  const phoneOk = /^(\+40|0040|0)7\d{8}$/.test(normPhone(phone));
  const nameOk = name.trim().length >= 3;
  const valid = phoneOk && nameOk && consent;

  if (state === "sent") {
    const first = name.trim().split(" ")[0];
    return (
      <div className="py-2 text-center" role="status">
        <div className="relative mx-auto h-24 w-24">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="burst absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full"
              style={{ "--r": `${i * 30}deg`, background: i % 3 === 0 ? "#00403a" : i % 3 === 1 ? "#49bfb5" : "#b4e3df" } as React.CSSProperties}
            />
          ))}
          <svg viewBox="0 0 96 96" className="pop relative h-24 w-24" aria-hidden>
            <circle cx="48" cy="48" r="44" fill="#49bfb5" fillOpacity="0.12" />
            <circle className="draw" cx="48" cy="48" r="25" fill="none" stroke="#1f857c" strokeWidth="3" strokeLinecap="round" transform="rotate(-90 48 48)" />
            <path className="draw-late" d="M37 49l8 8 15-17" fill="none" stroke="#00403a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="rise mt-5 font-serif text-[38px] leading-none text-[#00403a]" style={d(400)}>
          Mulțumim, <span className="italic text-[#2fa69c]">{first}</span>!
        </h3>
        <p className="rise mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-[#4e6461]" style={d(520)}>
          Am primit cererea ta. Te contactăm în programul clinicii ca să stabilim împreună ora potrivită.
        </p>
        <div className="rise mt-5 flex flex-wrap justify-center gap-2" style={d(640)}>
          {[treatment, slot === "Oricând" ? "Oricând" : `${slot}`, isNew ? "Pacient nou" : "Pacient Noal"].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f7f6] px-3 py-1.5 text-[13px] font-medium text-[#1f5f59]">
              <Check className="h-3.5 w-3.5 text-[#2fa69c]" strokeWidth={3} /> {t}
            </span>
          ))}
        </div>
        <a
          href={waLink(`Bună, sunt ${name.trim()}. Am completat formularul pentru ${treatment.toLowerCase()}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="rise shine group mt-7 flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(37,211,102,0.9)] transition hover:-translate-y-0.5"
          style={d(760)}
        >
          <WhatsAppIcon className="h-5 w-5" /> Vrei mai repede? Scrie-ne pe WhatsApp
        </a>
        <p className="rise mt-4 text-[13px] text-[#6b817e]" style={d(860)}>
          sau sună la{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-[#1f857c] underline-offset-4 hover:underline">
            {CONTACT.phone}
          </a>
        </p>
      </div>
    );
  }

  const field =
    "peer h-[60px] w-full rounded-2xl border bg-[#fbfaf8] px-4 text-[15px] text-[#0f2624] outline-none transition-all duration-300 placeholder:text-transparent hover:border-[#c9d6d3] focus:bg-white focus:border-[#49bfb5] focus:ring-4 focus:ring-[#49bfb5]/15";
  const ok = "border-[#e4e9e7]";
  const bad = "border-rose-300 bg-rose-50/40";

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (!valid) {
          setShake(true);
          return;
        }
        setState("loading");
        setTimeout(() => setState("sent"), 1100);
      }}
      onAnimationEnd={() => setShake(false)}
      className={cx("space-y-3", shake && "shake")}
      aria-label="Formular de programare"
    >
      {Object.entries(utm).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}

      <div className="fl">
        <input id="f-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder=" " className={cx(field, tried && !nameOk ? bad : ok)} aria-invalid={tried && !nameOk} />
        <label htmlFor="f-name" className="text-[15px]">Nume și prenume</label>
        {tried && !nameOk && <p className="rise mt-1.5 pl-1 text-[12px] text-rose-600">Scrie-ne numele tău.</p>}
      </div>

      <div className="fl">
        <input id="f-phone" value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder=" " className={cx(field, tried && !phoneOk ? bad : ok)} aria-invalid={tried && !phoneOk} />
        <label htmlFor="f-phone" className="text-[15px]">Telefon mobil</label>
        <span className={cx("pointer-events-none absolute right-4 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-[#49bfb5] text-white transition-all duration-500", phoneOk ? "scale-100 opacity-100" : "scale-50 opacity-0")}>
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
        {tried && !phoneOk && <p className="rise mt-1.5 pl-1 text-[12px] text-rose-600">Introdu un număr de mobil valid, ex. 0747 185 185.</p>}
      </div>

      <div className="fl">
        <select id="f-treat" value={treatment} onChange={(e) => setTreatment(e.target.value)} className={cx(field, ok, "cursor-pointer appearance-none pr-11")}>
          {TREATMENTS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <label htmlFor="f-treat" className="text-[15px]">Pentru ce vii?</label>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b817e]" />
      </div>

      <fieldset className="pt-1">
        <legend className="mb-2 pl-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[#7c918e]">Când ți-ar fi comod?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SLOTS.map((s) => {
            const on = slot === s.k;
            return (
              <button
                key={s.k}
                type="button"
                aria-pressed={on}
                onClick={() => setSlot(s.k)}
                className={cx(
                  "rounded-2xl border px-2 py-2.5 text-center transition-all duration-300 active:scale-[0.97]",
                  on ? "border-[#00403a] bg-[#00403a] text-white shadow-[0_10px_20px_-12px_rgba(0,64,58,0.8)]" : "border-[#e4e9e7] bg-[#fbfaf8] text-[#24403d] hover:border-[#b9d9d5]",
                )}
              >
                <span className="block text-[13px] font-semibold leading-tight">{s.k}</span>
                <span className={cx("block text-[11px] leading-tight", on ? "text-[#9fe0d9]" : "text-[#7c918e]")}>{s.t}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="relative grid grid-cols-2 rounded-2xl bg-[#f1efea] p-1" role="radiogroup" aria-label="Ești pacient nou?">
        <span
          className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-xl bg-white shadow-[0_4px_14px_-6px_rgba(0,40,36,0.35)] transition-transform duration-500 ease-[var(--ease)]"
          style={{ transform: isNew ? "translateX(0)" : "translateX(100%)" }}
        />
        {[
          [true, "Sunt pacient nou"],
          [false, "Am mai fost la Noal"],
        ].map(([v, label]) => (
          <button
            key={String(v)}
            type="button"
            role="radio"
            aria-checked={isNew === v}
            onClick={() => setIsNew(v as boolean)}
            className={cx("relative z-10 h-10 rounded-xl text-[13px] font-semibold transition-colors duration-300", isNew === v ? "text-[#00403a]" : "text-[#6b817e] hover:text-[#24403d]")}
          >
            {label as string}
          </button>
        ))}
      </div>

      <div className="fl">
        <textarea id="f-note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder=" " className={cx(field, ok, "h-auto resize-none pb-3")} />
        <label htmlFor="f-note" className="text-[15px]">
          Mesaj <span className="text-[#a3b3b0]">(opțional)</span>
        </label>
      </div>

      <label className="group flex cursor-pointer items-start gap-3 pt-1 text-[12.5px] leading-snug text-[#4e6461]">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="peer sr-only" aria-invalid={tried && !consent} />
        <span
          className={cx(
            "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-all duration-300 peer-focus-visible:ring-4 peer-focus-visible:ring-[#49bfb5]/25",
            consent ? "border-[#00403a] bg-[#00403a]" : tried ? "border-rose-400" : "border-[#c9d6d3] group-hover:border-[#49bfb5]",
          )}
        >
          <Check className={cx("h-3.5 w-3.5 text-white transition-all duration-300", consent ? "scale-100 opacity-100" : "scale-50 opacity-0")} strokeWidth={3} />
        </span>
        <span>
          Sunt de acord ca Noal Dental Clinic să mă contacteze telefonic sau pe WhatsApp pentru programare, conform{" "}
          <a href="https://noal.ro/gdpr/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#49bfb5] underline-offset-2">
            politicii GDPR
          </a>
          .{tried && !consent && <span className="rise mt-1 block text-rose-600">Avem nevoie de acordul tău ca să te putem contacta.</span>}
        </span>
      </label>

      <button
        type="submit"
        disabled={state === "loading"}
        className="shine group relative mt-2 flex h-[58px] w-full items-center justify-center gap-3 rounded-full bg-[#00403a] text-[15px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(0,64,58,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0b5a54] active:translate-y-0 disabled:cursor-wait"
      >
        {state === "loading" ? (
          <>
            <span className="spin h-5 w-5 rounded-full border-2 border-white/30 border-t-white" /> Se trimite…
          </>
        ) : (
          <>
            Trimite cererea de programare
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#49bfb5] text-[#00403a]">
              <ArrowSwap />
            </span>
          </>
        )}
      </button>
      <p className="flex items-center justify-center gap-1.5 pt-1 text-[12px] text-[#7c918e]">
        <ShieldCheck className="h-3.5 w-3.5" /> Datele tale sunt folosite doar pentru programare.
      </p>
    </form>
  );
}

/* ───────────────────────── servicii ───────────────────────── */

function Services({ variant, onBook }: { variant: Variant; onBook: () => void }) {
  const start = Math.max(0, SERVICES.findIndex((s) => s.name === variant.service));
  const [preview, setPreview] = useState(start);
  const [open, setOpen] = useState<number | null>(start);
  useEffect(() => {
    setPreview(start);
    setOpen(start);
  }, [start]);
  const cur = SERVICES[preview];

  return (
    <section id="servicii" className="relative scroll-mt-20 bg-white py-24 sm:py-36">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Title
            eyebrow="Serviciile noastre"
            title="Toate specialitățile, sub același acoperiș"
            accent="sub același acoperiș"
            text="Fiecare pacient primește un plan de tratament interdisciplinar, personalizat, explicat pe etape."
          />
          <button data-reveal style={d(300)} type="button" onClick={onBook} className="group inline-flex h-12 items-center gap-3 rounded-full border border-[#d9e3e1] pl-6 pr-1.5 text-[14px] font-semibold text-[#00403a] transition hover:border-[#00403a] hover:bg-[#00403a] hover:text-white">
            Programează o consultație
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#49bfb5] text-[#00403a]">
              <ArrowSwap />
            </span>
          </button>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="hidden lg:block">
            <div data-reveal="scale" className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[#e9efed]">
                {SERVICES.map((s, i) => (
                  <Image
                    key={s.slug}
                    src={s.image!}
                    alt={i === preview ? s.name : ""}
                    fill
                    sizes="40vw"
                    className={cx(
                      "object-cover transition-all duration-[1400ms] ease-[var(--ease)]",
                      i === preview ? "scale-100 opacity-100" : "scale-110 opacity-0",
                    )}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#001f1c]/80 via-[#001f1c]/5 to-transparent" />
                <div className="absolute left-6 top-6 rounded-full bg-white/15 px-3.5 py-1.5 text-[12px] font-medium text-white ring-1 ring-inset ring-white/25 backdrop-blur-md">
                  Specialitate <span className="tabular-nums">{String(preview + 1).padStart(2, "0")}</span> / {String(SERVICES.length).padStart(2, "0")}
                </div>
                <div className="absolute inset-x-7 bottom-7 text-white">
                  <p key={cur.slug} className="rise font-serif text-[46px] leading-none">
                    {cur.name}
                  </p>
                  <div className="mt-5 h-[2px] w-full overflow-hidden rounded bg-white/20">
                    <div className="h-full bg-[#49bfb5] transition-all duration-700 ease-[var(--ease)]" style={{ width: `${((preview + 1) / SERVICES.length) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ul className="border-t border-[#e6ecea]">
            {SERVICES.map((s, i) => {
              const isOpen = open === i;
              const active = preview === i || isOpen;
              const forYou = s.name === variant.service && variant.key !== "default";
              return (
                <li key={s.slug} data-reveal style={d(i * 50)} className="border-b border-[#e6ecea]" onMouseEnter={() => setPreview(i)}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(isOpen ? null : i);
                      setPreview(i);
                    }}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-7"
                  >
                    <span className="w-8 shrink-0 font-serif text-[18px] italic text-[#49bfb5] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={cx(
                        "flex-1 font-serif text-[30px] leading-[1.02] tracking-[-0.01em] transition-all duration-500 ease-[var(--ease)] sm:text-[44px]",
                        active ? "translate-x-1.5 text-[#00403a]" : "text-[#00403a]/35 group-hover:text-[#00403a]/70",
                      )}
                    >
                      {s.name}
                    </span>
                    {forYou && (
                      <span className="hidden items-center gap-1 rounded-full bg-[#49bfb5]/15 px-3 py-1 text-[12px] font-semibold text-[#1f857c] sm:inline-flex">
                        <Sparkles className="h-3 w-3" /> Pentru tine
                      </span>
                    )}
                    <span
                      className={cx(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease)]",
                        isOpen ? "rotate-45 border-[#00403a] bg-[#00403a] text-white" : "border-[#d9e3e1] text-[#00403a] group-hover:border-[#00403a]",
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="acc" data-open={isOpen}>
                    <div>
                      <div className="flex flex-col gap-5 pb-8 pl-[52px] sm:pl-[64px] lg:pr-16">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl lg:hidden">
                          <Image src={s.image!} alt="" fill sizes="90vw" className="object-cover" />
                        </div>
                        <p className="max-w-lg text-[16px] leading-[1.7] text-[#4e6461]">{s.text}</p>
                        <div className="flex flex-wrap gap-2.5">
                          <button type="button" onClick={onBook} className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#00403a] px-5 text-[14px] font-semibold text-white transition hover:bg-[#0b5a54]">
                            Programează-te <ArrowSwap />
                          </button>
                          <a
                            href={waLink(`Bună, aș dori informații despre ${s.name.toLowerCase()}.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#d9e3e1] px-5 text-[14px] font-semibold text-[#00403a] transition hover:border-[#25D366] hover:text-[#128C4B]"
                          >
                            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Întreabă-ne
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── echipa ───────────────────────── */

function Team({ onBook }: { onBook: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [prog, setProg] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProg(max > 0 ? el.scrollLeft / max : 0);
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  };
  useEffect(onScroll, []);
  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  };

  return (
    <section id="echipa" className="scroll-mt-20 overflow-hidden bg-white py-24 sm:py-36">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Title
            eyebrow="Specialiștii noștri"
            title="În spatele fiecărui zâmbet există o echipă"
            accent="o echipă"
            text="Specialiștii de care ai nevoie lucrează în aceeași clinică, cu un singur obiectiv: să te simți tratat corect, explicat complet și înțeles."
          />
          <div data-reveal style={d(300)} className="flex gap-2.5">
            {[
              [-1, ArrowLeft, edges.start, "Medicul anterior"],
              [1, ArrowRight, edges.end, "Medicul următor"],
            ].map(([dir, Icon, disabled, label]) => {
              const I = Icon as React.ElementType;
              return (
                <button
                  key={label as string}
                  type="button"
                  aria-label={label as string}
                  disabled={disabled as boolean}
                  onClick={() => go(dir as number)}
                  className="grid h-14 w-14 place-items-center rounded-full border border-[#d9e3e1] text-[#00403a] transition-all duration-300 hover:border-[#00403a] hover:bg-[#00403a] hover:text-white disabled:pointer-events-none disabled:opacity-35"
                >
                  <I className="h-5 w-5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        className="snap-x team-track mt-14 flex gap-5 overflow-x-auto scroll-smooth pb-2"
      >
        {TEAM.map((m, i) => (
          <figure key={m.name} data-card data-reveal style={d(i * 70)} className="group relative team-card shrink-0 snap-start">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] bg-[#e9efed]">
              <Image src={m.photo} alt={m.name} fill sizes="(min-width:1024px) 25vw, 80vw" className="object-cover object-top transition-transform duration-[1400ms] ease-[var(--ease)] group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001f1c]/85 via-[#001f1c]/0 via-45% to-transparent" />
              <span className="absolute right-4 top-4 rounded-full bg-white/15 px-2.5 py-1 font-serif text-[14px] italic text-white ring-1 ring-inset ring-white/25 backdrop-blur-md">
                {String(i + 1).padStart(2, "0")}
              </span>
              <figcaption className="absolute inset-x-5 bottom-5 text-white">
                <p className="font-serif text-[28px] leading-none">{m.name.replace("Dr. ", "")}</p>
                <p className="mt-2 text-[13px] leading-snug text-white/75 transition-all duration-500 group-hover:text-white">{m.role}</p>
              </figcaption>
            </div>
          </figure>
        ))}
        <div data-card className="relative flex team-card shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[28px] bg-[#00403a] p-8 text-white">
          <div className="blob pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#49bfb5]/30 blur-3xl" />
          <p className="relative font-serif text-[34px] leading-[1.02]">
            Nu știi la ce <span className="italic text-[#7fd6cd]">specialist</span> ai nevoie?
          </p>
          <div className="relative">
            <p className="text-[15px] leading-relaxed text-[#cdeaeb]/80">Începe cu o consultație. Te îndrumăm noi către medicul potrivit.</p>
            <button type="button" onClick={onBook} className="shine group mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#49bfb5] text-[15px] font-semibold text-[#00403a]">
              Programează-te <ArrowSwap />
            </button>
          </div>
        </div>
        <div className="w-px shrink-0" />
      </div>

      <div className="mx-auto mt-10 max-w-[1320px] px-5 sm:px-8">
        <div className="h-[2px] overflow-hidden rounded-full bg-[#e6ecea]">
          <div className="h-full rounded-full bg-[#00403a] transition-[width] duration-300" style={{ width: `${18 + prog * 82}%` }} />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── pagina ───────────────────────── */

export default function Landing() {
  const params = useSearchParams();
  const key = (params.get("tratament") || params.get("serviciu") || "default").toLowerCase();
  const variant = VARIANTS[key] ?? VARIANTS.default;
  const utm = useMemo(() => {
    const o: Record<string, string> = {};
    params.forEach((v, k) => {
      if (k.startsWith("utm_") || k === "fbclid" || k === "gclid") o[k] = v;
    });
    return o;
  }, [params]);
  const wa = waLink(variant.wa);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);
  const [showFloat, setShowFloat] = useState(false);
  const [bubble, setBubble] = useState<"hidden" | "shown" | "closed">("hidden");
  const [formInView, setFormInView] = useState(true);
  const progress = useRef<HTMLDivElement>(null);

  // apariții la scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll(".lp [data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // antet, bară de progres, parallax
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      const h = window.innerHeight;
      setScrolled(y > 24);
      setShowFloat(y > 760);
      const max = document.documentElement.scrollHeight - h;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (reduce) return;
      for (const el of layers) {
        const r = (el.parentElement ?? el).getBoundingClientRect();
        if (r.bottom < -200 || r.top > h + 200) continue;
        const speed = parseFloat(el.dataset.parallax || "0.1");
        const off = (r.top + r.height / 2 - h / 2) * -speed;
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0) scale(1.2)`;
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  // bara de jos pe mobil dispare cât timp formularul e pe ecran
  useEffect(() => {
    const el = document.getElementById("programare");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!showFloat || bubble !== "hidden") return;
    const t = setTimeout(() => setBubble("shown"), 1600);
    return () => clearTimeout(t);
  }, [showFloat, bubble]);

  const scrollToForm = () => {
    document.getElementById("programare")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => document.getElementById("f-name")?.focus({ preventScroll: true }), 700);
  };

  const longTitle = variant.title.length > 32;

  return (
    <div className="bg-white text-[#0f2624]">
      {/* ── Antet ── */}
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease)]",
          scrolled ? "border-b border-black/[0.06] bg-white/75 shadow-[0_10px_40px_-24px_rgba(0,40,36,0.35)] backdrop-blur-xl" : "border-b border-transparent",
        )}
      >
        <div className={cx("mx-auto flex max-w-[1320px] items-center gap-8 px-5 transition-all duration-500 ease-[var(--ease)] sm:px-8", scrolled ? "h-[68px]" : "h-[88px]")}>
          <a href="#" aria-label="Noal Dental Clinic" className="shrink-0">
            <Image
              src="/noal/logo-color.png"
              alt="Noal Dental Clinic"
              width={768}
              height={335}
              priority
              className={cx("w-auto transition-all duration-500", scrolled ? "h-9" : "h-11")}
            />
          </a>
          <nav className="hidden items-center gap-8 text-[14px] font-medium text-[#24403d] lg:flex" aria-label="Secțiuni">
            {[
              ["Servicii", "#servicii"],
              ["Echipa", "#echipa"],
              ["Clinica", "#clinica"],
              ["Întrebări", "#intrebari"],
              ["Contact", "#contact"],
            ].map(([t, h]) => (
              <a key={h} href={h} className="nav-link transition-colors hover:text-[#00403a]">
                {t}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <a href={CONTACT.phoneHref} className="group hidden items-center gap-2.5 text-[14px] font-semibold text-[#00403a] md:flex">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#d9e3e1] transition-all duration-300 group-hover:border-[#00403a] group-hover:bg-[#00403a] group-hover:text-white">
                <Phone className="h-4 w-4" />
              </span>
              <span className="tabular-nums">{CONTACT.phone}</span>
            </a>
            <button type="button" onClick={scrollToForm} className="shine group flex h-11 items-center gap-2 rounded-full bg-[#00403a] pl-5 pr-1.5 text-[14px] font-semibold text-white transition hover:bg-[#0b5a54]">
              Programează-te
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#49bfb5] text-[#00403a]">
                <ArrowSwap className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
        <div ref={progress} className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#49bfb5] to-[#1f857c]" />
      </header>

      {/* ── Hero ── */}
      <section className="grain relative overflow-hidden bg-[#f6f3ee] pt-[88px]">
        <div className="blob pointer-events-none absolute -right-40 -top-48 h-[680px] w-[680px] rounded-full bg-[#49bfb5]/25 blur-[120px]" />
        <div className="blob pointer-events-none absolute -bottom-64 -left-40 h-[520px] w-[520px] rounded-full bg-[#cdeaeb] blur-[110px] [animation-delay:-6s]" />
        <div className="relative mx-auto grid max-w-[1320px] items-start gap-12 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[1fr_500px] lg:gap-16 lg:pb-24 lg:pt-10">
          <div className="lg:pt-14">
            <p data-reveal className="inline-flex max-w-full items-center gap-2.5 whitespace-nowrap rounded-full bg-white/70 py-1.5 pl-2 pr-4 text-[13px] font-medium text-[#24403d] ring-1 ring-black/[0.06] backdrop-blur">
              <span className="flex items-center gap-1.5 rounded-full bg-[#e6f6f3] px-2.5 py-0.5 text-[12px] font-semibold text-[#1f857c]">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#2fa69c]" /> Programări deschise
              </span>
              <span className="truncate">{variant.eyebrow}</span>
            </p>
            <h1
              data-reveal="words"
              className={cx(
                "mt-7 text-balance font-serif leading-[0.94] tracking-[-0.02em] text-[#00403a]",
                longTitle ? "text-[46px] sm:text-[64px] lg:text-[74px]" : "text-[58px] sm:text-[84px] lg:text-[104px]",
              )}
            >
              <Words text={variant.title} accent={variant.accent} base={150} step={70} />
            </h1>
            <p data-reveal style={d(550)} className="mt-7 max-w-[560px] text-pretty text-[18px] leading-[1.65] text-[#4e6461]">
              {variant.lead}
            </p>
            <div data-reveal style={d(700)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={scrollToForm}
                className="shine group flex h-[60px] items-center justify-center gap-3 rounded-full bg-[#00403a] pl-7 pr-2 text-[16px] font-semibold text-white shadow-[0_20px_40px_-20px_rgba(0,64,58,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0b5a54]"
              >
                Programează o consultație
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#49bfb5] text-[#00403a]">
                  <ArrowSwap className="h-5 w-5" />
                </span>
              </button>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-[60px] items-center justify-center gap-3 rounded-full bg-white px-7 text-[16px] font-semibold text-[#00403a] ring-1 ring-black/[0.08] transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#25D366]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366] text-white transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110">
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                </span>
                Discută cu noi pe WhatsApp
              </a>
            </div>

            <div data-reveal style={d(850)} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {TEAM.slice(0, 5).map((m, i) => (
                    <Image
                      key={m.name}
                      src={m.photo}
                      alt=""
                      width={88}
                      height={88}
                      className="h-11 w-11 rounded-full object-cover object-top ring-[3px] ring-[#f6f3ee] transition-transform duration-500 hover:z-10 hover:-translate-y-1"
                      style={{ zIndex: 5 - i }}
                    />
                  ))}
                </div>
                <div className="text-[14px] leading-tight">
                  <p className="font-semibold text-[#00403a]">7 medici specialiști</p>
                  <p className="text-[#6b817e]">toate specialitățile, într-o clinică</p>
                </div>
              </div>
              <span className="hidden h-10 w-px bg-black/10 sm:block" />
              <div className="flex items-center gap-3 text-[14px] leading-tight">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-black/[0.06]">
                  <Clock className="h-[18px] w-[18px] text-[#1f857c]" />
                </span>
                <div>
                  <p className="font-semibold text-[#00403a]">Luni – Vineri</p>
                  <p className="text-[#6b817e]">09:00 – 20:00</p>
                </div>
              </div>
            </div>
          </div>

          <div id="programare" data-reveal="scale" style={d(250)} className="relative scroll-mt-24">
            <div className="absolute -inset-4 rounded-[44px] bg-white/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_50px_100px_-40px_rgba(0,48,42,0.45)] ring-1 ring-black/[0.05]">
              <div className="relative h-[156px] overflow-hidden">
                <Image src={variant.image} alt="" fill priority sizes="500px" className="kenburns object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00403a] via-[#00403a]/60 to-[#00403a]/10" />
                <span className="floaty absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[12px] font-medium text-white ring-1 ring-inset ring-white/25 backdrop-blur-md">
                  <Phone className="h-3 w-3" /> Te sunăm noi
                </span>
                <div className="absolute inset-x-7 bottom-5 text-white">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9fe0d9]">Programare online · 30 de secunde</p>
                  <h2 className="mt-2 font-serif text-[34px] leading-none">
                    Programează o <span className="italic text-[#9fe0d9]">consultație</span>
                  </h2>
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <BookingForm variant={variant} utm={utm} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Imagine mare ── */}
      <section className="bg-[#f6f3ee] px-3 pb-3 sm:px-5 sm:pb-5">
        <div data-reveal="scale" className="relative mx-auto h-[68vh] min-h-[440px] max-w-[1640px] overflow-hidden rounded-[28px] sm:rounded-[44px]">
          <div data-parallax="0.12" className="absolute inset-0 will-change-transform">
            <Image src="/noal/NOAL-14FEB-7.jpg" alt="Medic Noal tratând un pacient în cabinet" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#001f1c]/85 via-[#001f1c]/20 to-transparent" />
          <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[13px] font-medium text-white ring-1 ring-inset ring-white/25 backdrop-blur-md sm:right-8 sm:top-8">
            <Sparkles className="h-3.5 w-3.5 text-[#9fe0d9]" /> Microscop dentar · tehnologie modernă
          </span>
          <div className="absolute inset-x-6 bottom-6 flex flex-col items-start justify-between gap-6 sm:inset-x-10 sm:bottom-10 lg:flex-row lg:items-end">
            <h2 data-reveal="words" className="max-w-3xl font-serif text-[44px] leading-[0.96] text-white sm:text-[72px]">
              <Words text="O singură clinică. Toate specialitățile." accent="Toate specialitățile." accentClass="italic text-[#9fe0d9]" />
            </h2>
            <figure data-reveal style={d(400)} className="floaty-slow hidden max-w-sm items-center gap-4 rounded-3xl bg-white/12 p-4 pr-6 ring-1 ring-inset ring-white/20 backdrop-blur-xl sm:flex">
              <Image src="/noal/carmen-cirstea.jpg" alt="" width={112} height={112} className="h-14 w-14 shrink-0 rounded-full object-cover object-top" />
              <blockquote>
                <p className="font-serif text-[19px] italic leading-snug text-white">„Păstrăm ce poate fi păstrat și schimbăm doar ce e necesar.”</p>
                <footer className="mt-1 text-[12px] text-[#9fe0d9]">Dr. Carmen Cîrstea · Fondator</footer>
              </blockquote>
            </figure>
          </div>
        </div>
      </section>

      {/* ── Bandă cu specialități ── */}
      <section className="marquee-wrap overflow-hidden border-b border-[#eef1f0] bg-white py-10 sm:py-14" aria-label="Specialități">
        <div className="marquee flex w-max items-center">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center" aria-hidden={k === 1}>
              {SERVICES.map((s, i) => (
                <span key={s.slug} className="flex items-center">
                  <span className={cx("whitespace-nowrap px-8 font-serif text-[44px] leading-none sm:text-[64px]", i % 2 ? "italic text-[#2fa69c]" : "text-[#00403a]")}>{s.name}</span>
                  <span className="text-[22px] text-[#49bfb5]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── Cifre ── */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {[
            [7, "medici specialiști", "într-o singură echipă"],
            [9, "specialități", "sub același acoperiș"],
            [11, "ore de program", "zilnic, de luni până vineri"],
            [1, "plan de tratament", "explicat pe etape, fără jargon"],
          ].map(([n, t, s], i) => (
            <div key={t as string} data-reveal style={d(i * 100)} className={cx("py-12 sm:py-16", i % 2 === 1 && "border-l border-[#eef1f0] pl-6 sm:pl-10", i >= 2 && "border-t border-[#eef1f0] lg:border-t-0", i === 2 && "lg:border-l lg:pl-10")}>
              <p className="font-serif text-[72px] leading-none text-[#00403a] sm:text-[96px]">
                <Counter to={n as number} pad />
              </p>
              <p className="mt-3 text-[16px] font-semibold text-[#00403a]">{t as string}</p>
              <p className="mt-0.5 text-[14px] text-[#6b817e]">{s as string}</p>
            </div>
          ))}
        </div>
      </section>

      <Services variant={variant} onBook={scrollToForm} />

      {/* ── Fondator ── */}
      <section className="relative overflow-hidden bg-[#00403a] py-24 text-white sm:py-36">
        <div className="blob pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#49bfb5]/20 blur-[120px]" />
        <div className="relative mx-auto grid max-w-[1320px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[480px_1fr] lg:gap-24">
          <div data-reveal="scale" className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px]">
              <div data-parallax="0.06" className="absolute inset-0">
                <Image src="/noal/carmen-cirstea.jpg" alt="Dr. Carmen Cîrstea, fondatoarea Noal Dental Clinic" fill sizes="(min-width:1024px) 480px, 90vw" className="object-cover object-top" />
              </div>
            </div>
            <div className="absolute -bottom-10 -right-4 grid h-36 w-36 place-items-center rounded-full bg-[#49bfb5] text-[#00403a] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] sm:-right-10">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
                <defs>
                  <path id="circ" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                </defs>
                <text fontSize="9.4" letterSpacing="2.4" fill="#00403a" style={{ fontFamily: "var(--font-geist-sans)", fontWeight: 600 }}>
                  <textPath href="#circ">FONDATOR · NOAL DENTAL CLINIC · </textPath>
                </text>
              </svg>
              <span className="font-serif text-[40px] italic leading-none">N</span>
            </div>
          </div>
          <div>
            <Eyebrow dark>Dedicați zâmbetelor</Eyebrow>
            <p className="mt-6 font-serif text-[120px] leading-[0.5] text-[#49bfb5]/40" aria-hidden>
              “
            </p>
            <blockquote data-reveal="words" className="text-balance font-serif text-[40px] leading-[1.04] tracking-[-0.01em] sm:text-[60px]">
              <Words text="Nu este o simplă lucrare, este o construcție personalizată." accent="construcție personalizată." step={50} accentClass="italic text-[#7fd6cd]" />
            </blockquote>
            <p data-reveal style={d(300)} className="mt-8 max-w-2xl text-[17px] leading-[1.75] text-[#cdeaeb]/80">
              Noal este un sistem creat pentru tine și pentru nevoile tale. Parodontologia, protetica și implantologia nu sunt capitole separate, ci etape care se
              așează în aceeași logică, într-o ordine medicală corectă. În centrul acestui sistem este ideea de rezervă biologică: păstrăm ce poate fi păstrat și
              schimbăm doar ce e necesar.
            </p>
            <div data-reveal style={d(450)} className="mt-10 flex items-center gap-5">
              <span className="h-px w-12 bg-[#49bfb5]" />
              <div>
                <p className="font-serif text-[34px] italic leading-none text-[#9fe0d9]">Carmen Cîrstea</p>
                <p className="mt-1.5 text-[13px] uppercase tracking-[0.18em] text-[#cdeaeb]/60">Medic coordonator · Fondator</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Principii ── */}
      <section className="bg-[#f6f3ee] py-24 sm:py-36">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Title
            eyebrow="Cadrul pentru zâmbet"
            title="Un parcurs construit împreună, pas cu pas"
            accent="pas cu pas"
            text="Povestea Noal începe cu un cadru adecvat, adaptat nevoilor tale și stilului tău de viață."
            center
          />
          <div className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <div key={p.title} data-reveal style={d(i * 120)} className="group">
                <div className="relative h-px bg-[#00403a]/10">
                  <div className="grow-x absolute inset-0 bg-[#00403a]" style={d(300 + i * 150)} />
                </div>
                <p className="mt-7 font-serif text-[22px] italic text-[#2fa69c]">0{i + 1}</p>
                <h3 className="mt-3 font-serif text-[32px] leading-[1.05] text-[#00403a] transition-transform duration-500 group-hover:translate-x-1">{p.title}</h3>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#4e6461]">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Team onBook={scrollToForm} />

      {/* ── Clinica ── */}
      <section id="clinica" className="scroll-mt-20 bg-[#f6f3ee] py-24 sm:py-36">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Title
            eyebrow="Clinica Noal"
            title="Tehnologia este unealta. Experiența este ceea ce rămâne."
            accent="Experiența"
            text="Diferența o face felul în care te simți când intri pe ușă: de la primul „bună ziua”, pe tot parcursul tratamentului și până pleci cu toate nevoile rezolvate."
          />
          <div className="mt-16 grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[230px] sm:gap-4 lg:grid-cols-4">
            {GALLERY.map((g, i) => (
              <div
                key={g.src}
                data-reveal="scale"
                style={d((i % 4) * 90)}
                className={cx(
                  "group relative overflow-hidden rounded-[24px] bg-[#e9efed]",
                  i === 0 && "col-span-2 row-span-2",
                  i === 2 && "row-span-2",
                  (i === 4 || i === 5) && "col-span-2",
                )}
              >
                <div data-parallax="0.05" className="absolute inset-0">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease)] group-hover:scale-[1.06]" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#001f1c]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <p className="absolute inset-x-5 bottom-4 translate-y-3 text-[14px] font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{g.alt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pași ── */}
      <section className="bg-white py-24 sm:py-36">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Title eyebrow="Simplu" title="Cum faci o programare" accent="o programare" center />
          <ol data-reveal="fade" className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8">
            <div className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-px bg-[#e6ecea] md:block">
              <div className="grow-x absolute inset-0 bg-gradient-to-r from-[#49bfb5] to-[#00403a]" style={d(300)} />
            </div>
            {[
              ["Ne trimiți cererea", "Completezi formularul sau ne scrii pe WhatsApp. Durează mai puțin de un minut."],
              ["Stabilim ora împreună", "Te contactăm în programul clinicii și alegem intervalul care ți se potrivește."],
              ["Prima consultație", "Te ascultăm, te examinăm și îți explicăm planul de tratament pe etape, fără jargon."],
            ].map(([t, s], i) => (
              <li key={t} data-reveal style={d(250 + i * 200)} className="relative text-center">
                <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-white font-serif text-[28px] italic text-[#00403a] ring-1 ring-[#d9e3e1] transition-all duration-500 hover:bg-[#00403a] hover:text-white">
                  {i + 1}
                </span>
                <h3 className="mt-7 font-serif text-[30px] leading-tight text-[#00403a]">{t}</h3>
                <p className="mx-auto mt-3 max-w-xs text-[15px] leading-[1.7] text-[#4e6461]">{s}</p>
              </li>
            ))}
          </ol>
          <div data-reveal style={d(300)} className="mt-16 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button type="button" onClick={scrollToForm} className="shine group flex h-[60px] items-center justify-center gap-3 rounded-full bg-[#00403a] pl-7 pr-2 text-[16px] font-semibold text-white transition hover:-translate-y-0.5">
              Completează formularul
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#49bfb5] text-[#00403a]">
                <ArrowSwap className="h-5 w-5" />
              </span>
            </button>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="shine flex h-[60px] items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 text-[16px] font-semibold text-white shadow-[0_18px_36px_-18px_rgba(37,211,102,0.9)] transition hover:-translate-y-0.5">
              <WhatsAppIcon className="h-5 w-5" /> Scrie-ne pe WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Întrebări ── */}
      <section id="intrebari" className="scroll-mt-20 bg-[#f6f3ee] py-24 sm:py-36">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-[420px_1fr] lg:gap-20">
          <div>
            <Title eyebrow="Întrebări frecvente" title="Ce ne întreabă pacienții" accent="pacienții" />
            <a data-reveal style={d(300)} href={wa} target="_blank" rel="noopener noreferrer" className="group mt-10 flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-black/[0.05] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(0,40,36,0.4)]">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block text-[15px] font-semibold text-[#00403a]">Ai altă întrebare?</span>
                <span className="block text-[13px] text-[#6b817e]">Scrie-ne pe WhatsApp, îți răspundem noi.</span>
              </span>
              <ArrowSwap up className="h-5 w-5 text-[#00403a]" />
            </a>
          </div>
          <div className="border-t border-[#00403a]/10">
            {FAQ.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} data-reveal style={d(i * 70)} className="border-b border-[#00403a]/10">
                  <button type="button" onClick={() => setOpenFaq(open ? null : i)} aria-expanded={open} className="group flex w-full items-center justify-between gap-6 py-7 text-left">
                    <span className={cx("font-serif text-[24px] leading-tight transition-colors duration-300 sm:text-[30px]", open ? "text-[#00403a]" : "text-[#00403a]/70 group-hover:text-[#00403a]")}>{f.q}</span>
                    <span className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease)]", open ? "rotate-45 border-[#00403a] bg-[#00403a] text-white" : "border-[#00403a]/15 text-[#00403a] group-hover:border-[#00403a]")}>
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="acc" data-open={open}>
                    <div>
                      <p className="max-w-2xl pb-8 pr-14 text-[16px] leading-[1.75] text-[#4e6461]">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="scroll-mt-20 bg-white py-24 sm:py-36">
        <div className="mx-auto grid max-w-[1320px] gap-5 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr]">
          <div data-reveal="left" onMouseMove={spotlight} className="spot relative overflow-hidden rounded-[32px] bg-[#00403a] p-8 text-white sm:p-12">
            <div className="blob pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#49bfb5]/25 blur-3xl" />
            <div className="relative">
              <Eyebrow dark>Cum ne găsești</Eyebrow>
              <h2 className="mt-5 font-serif text-[46px] leading-[1] sm:text-[56px]">
                Te așteptăm în <span className="italic text-[#7fd6cd]">Sector 3</span>
              </h2>
              <ul className="mt-10 divide-y divide-white/10 text-[15px]">
                {[
                  [MapPin, <>{CONTACT.street}<br /><span className="text-[#cdeaeb]/70">{CONTACT.area}</span></>, CONTACT.mapsHref],
                  [Clock, CONTACT.hours, null],
                  [Phone, <span className="font-semibold tabular-nums">{CONTACT.phone}</span>, CONTACT.phoneHref],
                  [Mail, CONTACT.email, `mailto:${CONTACT.email}`],
                ].map(([Icon, content, href], i) => {
                  const I = Icon as React.ElementType;
                  const inner = (
                    <>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-[#49bfb5] group-hover:text-[#00403a]">
                        <I className="h-[18px] w-[18px]" />
                      </span>
                      <span className="flex-1 pt-2 leading-snug">{content as React.ReactNode}</span>
                      {href ? <ArrowUpRight className="mt-2.5 h-4 w-4 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" /> : null}
                    </>
                  );
                  return (
                    <li key={i}>
                      {href ? (
                        <a href={href as string} target={(href as string).startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex gap-4 py-4">
                          {inner}
                        </a>
                      ) : (
                        <div className="group flex gap-4 py-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="shine mt-8 flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#25D366] text-[15px] font-semibold text-white">
                <WhatsAppIcon className="h-5 w-5" /> Discută cu noi pe WhatsApp
              </a>
            </div>
          </div>
          <div data-reveal="scale" style={d(150)} className="min-h-[420px] overflow-hidden rounded-[32px] bg-[#e9efed] ring-1 ring-black/[0.05]">
            <iframe title="Harta: Noal Dental Clinic, Strada Matei Basarab 20" src={CONTACT.mapsEmbed} className="h-full min-h-[420px] w-full grayscale-[30%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      {/* ── Final ── */}
      <section className="relative overflow-hidden bg-[#00403a] px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="relative mx-auto max-w-[1640px] overflow-hidden rounded-[28px] sm:rounded-[44px]">
          <div data-parallax="0.1" className="absolute inset-0">
            <Image src="/noal/NOAL-14FEB-100.jpg" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-[#00403a]/85" />
          <div className="blob pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#49bfb5]/35 blur-[100px]" />
          <div className="relative mx-auto max-w-4xl px-6 py-24 text-center text-white sm:py-32">
            <Eyebrow dark center>
              Fă primul pas
            </Eyebrow>
            <h2 data-reveal="words" className="mt-6 text-balance font-serif text-[48px] leading-[0.98] sm:text-[84px]">
              <Words text="Zâmbetul tău se construiește împreună cu tine." accent="împreună cu tine." step={55} accentClass="italic text-[#7fd6cd]" />
            </h2>
            <p data-reveal style={d(400)} className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-[#cdeaeb]/80">
              O consultație cu explicații clare și un plan de tratament pe etape, construit pentru tine.
            </p>
            <div data-reveal style={d(550)} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <button type="button" onClick={scrollToForm} className="shine group flex h-[60px] items-center justify-center gap-3 rounded-full bg-[#49bfb5] pl-7 pr-2 text-[16px] font-semibold text-[#00403a] transition hover:-translate-y-0.5 hover:bg-[#5fd0c6]">
                Programează-te
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#00403a] text-white">
                  <ArrowSwap className="h-5 w-5" />
                </span>
              </button>
              <a href={CONTACT.phoneHref} className="flex h-[60px] items-center justify-center gap-2.5 rounded-full bg-white/10 px-7 text-[16px] font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15">
                <Phone className="h-5 w-5" /> <span className="tabular-nums">{CONTACT.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Subsol ── */}
      <footer className="bg-[#00403a] pb-32 pt-16 text-[#cdeaeb]/75 lg:pb-14">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image src="/noal/logo-white.png" alt="Noal Dental Clinic" width={768} height={335} className="h-11 w-auto" />
            <p className="mt-5 max-w-xs font-serif text-[22px] italic leading-snug text-white/90">Zâmbetul din povestea ta.</p>
          </div>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-[#7fd6cd]">Vizitează-ne</p>
            <p className="mt-4 text-[14px] leading-relaxed">
              {CONTACT.street}
              <br />
              {CONTACT.area}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-[#7fd6cd]">Program</p>
            <p className="mt-4 text-[14px] leading-relaxed">
              Luni – Vineri
              <br />
              09:00 – 20:00
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-[#7fd6cd]">Contact</p>
            <p className="mt-4 space-y-1 text-[14px] leading-relaxed">
              <a href={CONTACT.phoneHref} className="block tabular-nums hover:text-white">{CONTACT.phone}</a>
              <a href={`mailto:${CONTACT.email}`} className="block hover:text-white">{CONTACT.email}</a>
            </p>
          </div>
        </div>
        <div className="mx-auto mt-14 flex max-w-[1320px] flex-col gap-4 border-t border-white/10 px-5 pt-8 text-[13px] sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Noal Dental Clinic</p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legal">
            <a href="https://noal.ro/gdpr/" target="_blank" rel="noopener noreferrer" className="hover:text-white">GDPR</a>
            <a href="https://noal.ro/politica-cookie/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Politica cookie</a>
            <a href="https://noal.ro/termeni-si-conditii/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Termeni și condiții</a>
            <a href="https://noal.ro" target="_blank" rel="noopener noreferrer" className="hover:text-white">noal.ro</a>
          </nav>
        </div>
      </footer>

      {/* ── WhatsApp flotant (desktop) ── */}
      <div className={cx("fixed bottom-7 right-7 z-50 hidden flex-col items-end gap-3 transition-all duration-700 ease-[var(--ease)] lg:flex", showFloat ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0")}>
        {bubble === "shown" && (
          <div className="rise relative w-[290px] rounded-[24px] rounded-br-md bg-white p-4 pr-10 shadow-[0_24px_60px_-24px_rgba(0,40,36,0.45)] ring-1 ring-black/[0.05]">
            <button type="button" onClick={() => setBubble("closed")} aria-label="Închide" className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full text-[#7c918e] transition hover:bg-[#f1efea] hover:text-[#00403a]">
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2.5">
              <span className="relative">
                <Image src="/noal/carmen-cirstea.jpg" alt="" width={72} height={72} className="h-9 w-9 rounded-full object-cover object-top" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#25D366] ring-2 ring-white" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-semibold text-[#00403a]">Noal Dental Clinic</p>
                <p className="text-[11px] text-[#7c918e]">răspundem în programul clinicii</p>
              </div>
            </div>
            <p className="mt-3 rounded-2xl rounded-tl-md bg-[#f1f7f6] px-3.5 py-2.5 text-[14px] leading-snug text-[#24403d]">Bună! Cu ce vă putem ajuta? Scrieți-ne și vă răspundem pe WhatsApp.</p>
          </div>
        )}
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discută cu noi pe WhatsApp"
          className="group flex h-16 items-center rounded-full bg-[#25D366] pl-[18px] pr-[18px] text-white shadow-[0_18px_40px_-12px_rgba(37,211,102,0.75)] transition-all duration-500 ease-[var(--ease)] hover:-translate-y-1 hover:pr-6"
        >
          <span className="relative grid h-7 w-7 place-items-center">
            <span className="absolute -inset-2 animate-ping rounded-full bg-white/25 [animation-duration:2.4s]" />
            <WhatsAppIcon className="relative h-7 w-7" />
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-semibold transition-all duration-500 ease-[var(--ease)] group-hover:ml-3 group-hover:max-w-[240px]">Discută cu noi pe WhatsApp</span>
        </a>
      </div>

      {/* ── Bară fixă pe mobil ── */}
      <div
        className={cx(
          "fixed inset-x-3 bottom-3 z-50 grid grid-cols-[auto_1fr_1.25fr] gap-2 rounded-[22px] bg-white/85 p-2 shadow-[0_20px_50px_-20px_rgba(0,40,36,0.5)] ring-1 ring-black/[0.06] backdrop-blur-xl transition-all duration-500 ease-[var(--ease)] lg:hidden",
          formInView ? "pointer-events-none translate-y-[140%] opacity-0" : "translate-y-0 opacity-100",
        )}
      >
        <a href={CONTACT.phoneHref} aria-label={`Sună la ${CONTACT.phone}`} className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f1efea] text-[#00403a] active:scale-95">
          <Phone className="h-5 w-5" />
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-[14px] font-semibold text-white active:scale-95">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </a>
        <button type="button" onClick={scrollToForm} className="h-12 rounded-2xl bg-[#00403a] text-[14px] font-semibold text-white active:scale-95">
          Programează-te
        </button>
      </div>
    </div>
  );
}
