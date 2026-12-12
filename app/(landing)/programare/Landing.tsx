"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { CONTACT, FAQ, GALLERY, PRINCIPLES, SERVICES, TEAM, VARIANTS, waLink, type Variant } from "@/lib/landing";

function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.89 9.88Zm8.41-18.3A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.48-8.41Z" />
    </svg>
  );
}

const TREATMENTS = ["Consultație", ...SERVICES.map((s) => s.name), "Nu știu încă"];
const SLOTS = ["Dimineața (09–12)", "La prânz (12–15)", "După-amiaza (15–20)", "Oricând"];

function normPhone(p: string) {
  return p.replace(/[\s.\-()]/g, "");
}

function BookingForm({ variant, utm }: { variant: Variant; utm: Record<string, string> }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState(variant.service);
  const [slot, setSlot] = useState(SLOTS[3]);
  const [isNew, setIsNew] = useState(true);
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  const phoneOk = /^(\+40|0040|0)7\d{8}$/.test(normPhone(phone));
  const nameOk = name.trim().length >= 3;
  const valid = phoneOk && nameOk && consent;

  if (sent) {
    const first = name.trim().split(" ")[0];
    return (
      <div className="text-center" role="status">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#49bfb5]/15 text-[#1f857c]">
          <Check className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h3 className="mt-4 font-display text-[22px] font-semibold text-[#00403a]">Mulțumim, {first}!</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#45605d]">
          Am primit cererea pentru <strong>{treatment.toLowerCase()}</strong>. Te contactăm în cel mai scurt timp, în programul
          clinicii, ca să stabilim împreună ora potrivită.
        </p>
        <a
          href={waLink(`Bună, sunt ${name.trim()}. Am completat formularul pentru ${treatment.toLowerCase()}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] font-semibold text-white transition hover:brightness-95"
        >
          <WhatsAppIcon className="h-5 w-5" /> Vrei mai repede? Scrie-ne pe WhatsApp
        </a>
        <p className="mt-3 text-[12px] text-[#6b817e]">
          Sau sună-ne la{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-[#1f857c]">
            {CONTACT.phone}
          </a>
        </p>
      </div>
    );
  }

  const field =
    "h-12 w-full rounded-xl border border-[#d7e7e6] bg-white px-4 text-[15px] text-[#0f2624] outline-none transition placeholder:text-[#8aa09d] focus:border-[#49bfb5] focus:ring-4 focus:ring-[#49bfb5]/15";

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (valid) setSent(true);
      }}
      className="space-y-3.5"
      aria-label="Formular de programare"
    >
      {Object.entries(utm).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <div>
        <label htmlFor="f-name" className="mb-1.5 block text-[13px] font-medium text-[#24403d]">
          Nume și prenume
        </label>
        <input
          id="f-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          placeholder="ex. Maria Popescu"
          className={cx(field, tried && !nameOk && "border-rose-400")}
          aria-invalid={tried && !nameOk}
        />
        {tried && !nameOk && <p className="mt-1 text-[12px] text-rose-600">Scrie-ne numele tău.</p>}
      </div>
      <div>
        <label htmlFor="f-phone" className="mb-1.5 block text-[13px] font-medium text-[#24403d]">
          Telefon
        </label>
        <input
          id="f-phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="07xx xxx xxx"
          className={cx(field, tried && !phoneOk && "border-rose-400")}
          aria-invalid={tried && !phoneOk}
        />
        {tried && !phoneOk && <p className="mt-1 text-[12px] text-rose-600">Introdu un număr de mobil valid, ex. 0747 185 185.</p>}
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-treat" className="mb-1.5 block text-[13px] font-medium text-[#24403d]">
            Pentru ce vii?
          </label>
          <div className="relative">
            <select id="f-treat" value={treatment} onChange={(e) => setTreatment(e.target.value)} className={cx(field, "appearance-none pr-10")}>
              {TREATMENTS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b817e]" />
          </div>
        </div>
        <div>
          <label htmlFor="f-slot" className="mb-1.5 block text-[13px] font-medium text-[#24403d]">
            Când ți-ar fi comod?
          </label>
          <div className="relative">
            <select id="f-slot" value={slot} onChange={(e) => setSlot(e.target.value)} className={cx(field, "appearance-none pr-10")}>
              {SLOTS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b817e]" />
          </div>
        </div>
      </div>
      <div className="flex gap-2" role="radiogroup" aria-label="Ești pacient nou?">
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
            className={cx(
              "h-10 flex-1 rounded-xl border text-[13px] font-medium transition",
              isNew === v ? "border-[#49bfb5] bg-[#49bfb5]/10 text-[#00403a]" : "border-[#d7e7e6] text-[#45605d] hover:border-[#a9d9d4]",
            )}
          >
            {label as string}
          </button>
        ))}
      </div>
      <div>
        <label htmlFor="f-note" className="mb-1.5 block text-[13px] font-medium text-[#24403d]">
          Mesaj <span className="font-normal text-[#8aa09d]">(opțional)</span>
        </label>
        <textarea
          id="f-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          placeholder="Spune-ne pe scurt ce te deranjează sau ce îți dorești"
          className={cx(field, "h-auto resize-none py-3")}
        />
      </div>
      <label className="flex items-start gap-2.5 text-[12px] leading-snug text-[#45605d]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#1f857c]"
          aria-invalid={tried && !consent}
        />
        <span>
          Sunt de acord ca Noal Dental Clinic să mă contacteze telefonic sau pe WhatsApp pentru programare, conform{" "}
          <a href="https://noal.ro/gdpr/" target="_blank" rel="noopener noreferrer" className="underline">
            politicii GDPR
          </a>
          .
          {tried && !consent && <span className="mt-1 block text-rose-600">Avem nevoie de acordul tău ca să te putem suna.</span>}
        </span>
      </label>
      <button
        type="submit"
        className="flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#00403a] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(0,64,58,0.7)] transition hover:bg-[#0b5a54]"
      >
        <CalendarCheck className="h-5 w-5" /> Trimite cererea de programare
      </button>
      <p className="flex items-center justify-center gap-1.5 text-[12px] text-[#6b817e]">
        <ShieldCheck className="h-3.5 w-3.5" /> Datele tale sunt folosite doar pentru programare.
      </p>
    </form>
  );
}

function SectionTitle({ eyebrow, title, text, center }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={cx("max-w-2xl", center && "mx-auto text-center")}>
      <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#1f857c]">{eyebrow}</p>
      <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#00403a] sm:text-[40px]">{title}</h2>
      {text && <p className="mt-4 text-[16px] leading-relaxed text-[#45605d]">{text}</p>}
    </div>
  );
}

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
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showFloat, setShowFloat] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowFloat(window.scrollY > 760);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const wa = waLink(variant.wa);

  const scrollToForm = () => document.getElementById("programare")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="font-display text-[#0f2624]">
      {/* Antet */}
      <header className="sticky top-0 z-40 border-b border-[#e3efee] bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-6 px-5 sm:px-8">
          <a href="#" aria-label="Noal Dental Clinic">
            <Image src="/noal/logo-color.png" alt="Noal Dental Clinic" width={768} height={335} priority className="h-10 w-auto" />
          </a>
          <nav className="ml-6 hidden items-center gap-7 text-[14px] font-medium text-[#24403d] lg:flex" aria-label="Secțiuni">
            <a href="#servicii" className="hover:text-[#1f857c]">Servicii</a>
            <a href="#echipa" className="hover:text-[#1f857c]">Echipa</a>
            <a href="#clinica" className="hover:text-[#1f857c]">Clinica</a>
            <a href="#intrebari" className="hover:text-[#1f857c]">Întrebări</a>
            <a href="#contact" className="hover:text-[#1f857c]">Contact</a>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <a href={CONTACT.phoneHref} className="hidden items-center gap-2 text-[14px] font-semibold text-[#00403a] md:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#49bfb5]/15 text-[#1f857c]">
                <Phone className="h-4 w-4" />
              </span>
              {CONTACT.phone}
            </a>
            <button
              type="button"
              onClick={scrollToForm}
              className="h-11 rounded-full bg-[#00403a] px-5 text-[14px] font-semibold text-white transition hover:bg-[#0b5a54]"
            >
              Programează-te
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#00403a]">
        <Image src={variant.image} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00403a] via-[#00403a]/90 to-[#00403a]/40" />
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#49bfb5]/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.1fr_480px] lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="text-white lg:pt-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-[#cdeaeb] ring-1 ring-inset ring-white/15">
              <MapPin className="h-3.5 w-3.5" /> {variant.eyebrow}
            </p>
            <h1 className="mt-6 text-balance text-[40px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[56px]">{variant.title}</h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#cdeaeb]/90">{variant.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={scrollToForm}
                className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#49bfb5] px-7 text-[16px] font-semibold text-[#00403a] transition hover:bg-[#5fd0c6]"
              >
                Programează o consultație <ArrowRight className="h-5 w-5" />
              </button>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-white/10 px-7 text-[16px] font-semibold text-white ring-1 ring-inset ring-white/25 transition hover:bg-white/15"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> Discută cu noi pe WhatsApp
              </a>
            </div>
            <ul className="mt-10 grid max-w-xl grid-cols-1 gap-4 text-[14px] text-[#cdeaeb] sm:grid-cols-3">
              {[
                [Users, "7 medici, toate specialitățile"],
                [Clock, "Luni – Vineri, 09:00 – 20:00"],
                [Stethoscope, "Plan de tratament explicat pe etape"],
              ].map(([Icon, t]) => {
                const I = Icon as React.ElementType;
                return (
                  <li key={t as string} className="flex items-start gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10">
                      <I className="h-4 w-4 text-[#49bfb5]" />
                    </span>
                    <span className="pt-1 leading-snug">{t as string}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-10 hidden items-center gap-4 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-inset ring-white/10 lg:flex lg:max-w-xl">
              <Image src="/noal/carmen-cirstea.jpg" alt="Dr. Carmen Cîrstea" width={64} height={64} className="h-16 w-16 rounded-full object-cover object-top" />
              <div>
                <p className="text-[14px] italic leading-relaxed text-white/90">
                  „Păstrăm ce poate fi păstrat și schimbăm doar ce e necesar.”
                </p>
                <p className="mt-1 text-[13px] text-[#49bfb5]">Dr. Carmen Cîrstea · Fondator Noal Dental Clinic</p>
              </div>
            </div>
          </div>

          <div id="programare" className="scroll-mt-24 rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)] sm:p-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#1f857c]">Pacient nou?</p>
            <h2 className="mt-1.5 text-[24px] font-semibold leading-tight text-[#00403a]">Programează o consultație</h2>
            <p className="mb-5 mt-1.5 text-[14px] text-[#45605d]">Completezi în 30 de secunde. Te sunăm noi pentru ora exactă.</p>
            <BookingForm variant={variant} utm={utm} />
          </div>
        </div>
      </section>

      {/* Bandă de încredere */}
      <section className="border-b border-[#e3efee] bg-[#f3faf9]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 sm:px-8 lg:grid-cols-4">
          {[
            ["Multidisciplinar", "chirurgie, ortodonție, parodontologie, endodonție, protetică"],
            ["Tehnologie modernă", "microscop dentar și echipamente de ultimă generație"],
            ["Comunicare clară", "fără jargon, cu răspuns la fiecare întrebare"],
            ["Îngrijire pe termen lung", "mentenanța rezultatului, nu doar tratamentul"],
          ].map(([t, d]) => (
            <div key={t} className="flex gap-3">
              <Check className="mt-1 h-5 w-5 shrink-0 text-[#1f857c]" strokeWidth={2.5} />
              <div>
                <p className="text-[15px] font-semibold text-[#00403a]">{t}</p>
                <p className="text-[13px] leading-snug text-[#5c7270]">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Servicii */}
      <section id="servicii" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              eyebrow="Serviciile noastre"
              title="Toate specialitățile, sub același acoperiș"
              text="Redefinim stomatologia printr-o abordare autentică și dinamică: fiecare pacient primește un plan de tratament interdisciplinar, personalizat."
            />
            <button
              type="button"
              onClick={scrollToForm}
              className="flex h-12 items-center gap-2 rounded-full border border-[#cfe5e3] px-5 text-[14px] font-semibold text-[#00403a] transition hover:border-[#49bfb5]"
            >
              Programează-te <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <article
                key={s.slug}
                className={cx(
                  "group relative overflow-hidden rounded-[24px] border p-7 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(0,64,58,0.35)]",
                  s.name === variant.service ? "border-[#49bfb5] bg-[#49bfb5]/[0.07]" : "border-[#e3efee] bg-white",
                )}
              >
                <span className="text-[14px] font-semibold text-[#49bfb5]">{String(i + 1).padStart(2, "0")}.</span>
                <h3 className="mt-3 text-[20px] font-semibold text-[#00403a]">{s.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5c7270]">{s.text}</p>
                <a
                  href={waLink(`Bună, aș dori informații despre ${s.name.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1f857c]"
                >
                  Întreabă-ne <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fondator */}
      <section className="bg-[#00403a] py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[420px_1fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 rounded-[36px] bg-[#49bfb5]/20" />
            <Image
              src="/noal/carmen-cirstea.jpg"
              alt="Dr. Carmen Cîrstea, fondatoarea Noal Dental Clinic"
              width={768}
              height={1074}
              className="relative aspect-[4/5] w-full rounded-[28px] object-cover object-top"
            />
          </div>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#49bfb5]">Dedicați zâmbetelor</p>
            <blockquote className="mt-5 text-[26px] font-medium leading-[1.35] tracking-[-0.01em] sm:text-[34px]">
              „Nu este o simplă lucrare, este o construcție personalizată.”
            </blockquote>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-[#cdeaeb]/90">
              Noal este un sistem creat pentru tine și pentru nevoile tale. Parodontologia, protetica și implantologia nu sunt capitole
              separate, ci etape care se așează în aceeași logică, într-o ordine medicală corectă. În centrul acestui sistem este ideea de
              rezervă biologică: păstrăm ce poate fi păstrat și schimbăm doar ce e necesar.
            </p>
            <p className="mt-6 text-[16px] font-semibold">Dr. Carmen Cîrstea</p>
            <p className="text-[14px] text-[#49bfb5]">Noal Dental Clinic Founder</p>
          </div>
        </div>
      </section>

      {/* Principii */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle
            eyebrow="Cadrul pentru zâmbet"
            title="Un parcurs construit împreună, pas cu pas"
            text="Povestea Noal începe cu un cadru adecvat, adaptat nevoilor tale și stilului tău de viață."
            center
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <div key={p.title} className="rounded-[24px] bg-[#f3faf9] p-7">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#00403a] text-[15px] font-semibold text-[#49bfb5]">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[18px] font-semibold text-[#00403a]">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5c7270]">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Echipa */}
      <section id="echipa" className="scroll-mt-20 bg-[#f3faf9] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle
            eyebrow="Specialiștii noștri"
            title="În spatele fiecărui zâmbet există o echipă"
            text="Specialiștii de care ai nevoie pentru planul tău de tratament lucrează în aceeași clinică, cu un singur obiectiv: să te simți tratat corect, explicat complet și înțeles."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {TEAM.map((d, i) => (
              <figure key={d.name} className={cx("group", i === 0 && "md:col-span-1")}>
                <div className="overflow-hidden rounded-[24px] bg-white">
                  <Image
                    src={d.photo}
                    alt={d.name}
                    width={600}
                    height={750}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="aspect-[4/5] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3.5 px-1">
                  <p className="text-[16px] font-semibold text-[#00403a]">{d.name}</p>
                  <p className="mt-0.5 text-[13px] leading-snug text-[#5c7270]">{d.role}</p>
                </figcaption>
              </figure>
            ))}
            <div className="flex flex-col justify-between rounded-[24px] bg-[#00403a] p-6 text-white">
              <p className="text-[18px] font-semibold leading-snug">Nu știi la ce specialist ai nevoie?</p>
              <p className="mt-2 text-[14px] text-[#cdeaeb]/85">Începe cu o consultație. Te îndrumăm noi către medicul potrivit.</p>
              <button
                type="button"
                onClick={scrollToForm}
                className="mt-6 flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#49bfb5] text-[15px] font-semibold text-[#00403a]"
              >
                Programează-te <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Clinica */}
      <section id="clinica" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle
            eyebrow="Clinica Noal"
            title="Tehnologia este unealta. Experiența este ceea ce rămâne."
            text="Diferența o face felul în care te simți când intri pe ușă: de la primul „bună ziua”, pe tot parcursul tratamentului și până pleci cu toate nevoile rezolvate."
          />
          <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
            {GALLERY.map((g, i) => (
              <div
                key={g.src}
                className={cx(
                  "relative overflow-hidden rounded-[22px]",
                  i === 0 && "col-span-2 row-span-2",
                )}
              >
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-[1.03]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cum decurge */}
      <section className="bg-[#f3faf9] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle eyebrow="Simplu" title="Cum faci o programare" center />
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              ["Ne trimiți cererea", "Completezi formularul sau ne scrii pe WhatsApp. Durează mai puțin de un minut."],
              ["Stabilim ora împreună", "Te contactăm în programul clinicii și alegem intervalul care ți se potrivește."],
              ["Prima consultație", "Te ascultăm, te examinăm și îți explicăm planul de tratament pe etape, fără jargon."],
            ].map(([t, d], i) => (
              <li key={t} className="relative rounded-[24px] bg-white p-7 shadow-[0_1px_2px_rgba(0,40,36,0.05)]">
                <span className="text-[44px] font-semibold leading-none text-[#49bfb5]/40">0{i + 1}</span>
                <h3 className="mt-4 text-[19px] font-semibold text-[#00403a]">{t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5c7270]">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={scrollToForm}
              className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#00403a] px-7 text-[16px] font-semibold text-white transition hover:bg-[#0b5a54]"
            >
              <CalendarCheck className="h-5 w-5" /> Completează formularul
            </button>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-7 text-[16px] font-semibold text-white transition hover:brightness-95"
            >
              <WhatsAppIcon className="h-5 w-5" /> Scrie-ne pe WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Întrebări */}
      <section id="intrebari" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[380px_1fr]">
          <div>
            <SectionTitle eyebrow="Întrebări frecvente" title="Ce ne întreabă pacienții" />
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-[#1f857c]"
            >
              <MessageSquareText className="h-5 w-5" /> Ai altă întrebare? Scrie-ne pe WhatsApp
            </a>
          </div>
          <div className="divide-y divide-[#e3efee] border-y border-[#e3efee]">
            {FAQ.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-[17px] font-medium text-[#00403a]">{f.q}</span>
                    <span
                      className={cx(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#cfe5e3] transition",
                        open && "rotate-180 border-[#49bfb5] bg-[#49bfb5]/10",
                      )}
                    >
                      <ChevronDown className="h-4 w-4 text-[#1f857c]" />
                    </span>
                  </button>
                  {open && <p className="-mt-1 pb-6 pr-14 text-[15px] leading-relaxed text-[#5c7270]">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 bg-[#f3faf9] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-[28px] bg-[#00403a] p-8 text-white sm:p-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#49bfb5]">Cum ne găsești</p>
            <h2 className="mt-3 text-[30px] font-semibold leading-tight">Te așteptăm în Sector 3</h2>
            <ul className="mt-8 space-y-5 text-[15px]">
              <li className="flex gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#49bfb5]" />
                <span>
                  {CONTACT.street}
                  <br />
                  <span className="text-[#cdeaeb]/80">{CONTACT.area}</span>
                </span>
              </li>
              <li className="flex gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#49bfb5]" /> {CONTACT.hours}
              </li>
              <li className="flex gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#49bfb5]" />
                <a href={CONTACT.phoneHref} className="font-semibold hover:underline">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#49bfb5]" />
                <a href={`mailto:${CONTACT.email}`} className="hover:underline">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 text-[14px] font-semibold ring-1 ring-inset ring-white/20 hover:bg-white/15"
              >
                <MapPin className="h-4 w-4" /> Indicații în Google Maps
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 text-[14px] font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
          <div className="min-h-[360px] overflow-hidden rounded-[28px] border border-[#e3efee] bg-white">
            <iframe
              title="Harta: Noal Dental Clinic, Strada Matei Basarab 20"
              src={CONTACT.mapsEmbed}
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#49bfb5]">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/20 blur-2xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-[28px] font-semibold leading-tight text-[#00403a] sm:text-[34px]">Zâmbetul tău se construiește împreună cu tine.</h2>
            <p className="mt-2 text-[16px] text-[#00403a]/80">Fă primul pas: o consultație cu explicații clare.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={scrollToForm}
              className="flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#00403a] px-7 text-[16px] font-semibold text-white"
            >
              Programează-te <ArrowRight className="h-5 w-5" />
            </button>
            <a
              href={CONTACT.phoneHref}
              className="flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-white px-7 text-[16px] font-semibold text-[#00403a]"
            >
              <Phone className="h-5 w-5" /> {CONTACT.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Subsol */}
      <footer className="bg-[#002a26] pb-28 pt-12 text-[#cdeaeb]/80 lg:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <Image src="/noal/logo-white.png" alt="Noal Dental Clinic" width={768} height={335} className="h-10 w-auto" />
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[13px]" aria-label="Legal">
            <a href="https://noal.ro/gdpr/" target="_blank" rel="noopener noreferrer" className="hover:text-white">GDPR</a>
            <a href="https://noal.ro/politica-cookie/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Politica cookie</a>
            <a href="https://noal.ro/termeni-si-conditii/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Termeni și condiții</a>
            <a href="https://noal.ro" target="_blank" rel="noopener noreferrer" className="hover:text-white">noal.ro</a>
          </nav>
          <p className="text-[13px]">© {new Date().getFullYear()} Noal Dental Clinic</p>
        </div>
      </footer>

      {/* WhatsApp flotant (desktop) */}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Discută cu noi pe WhatsApp"
        className={cx("group fixed bottom-6 right-6 z-50 hidden items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-5 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-all duration-300 hover:-translate-y-0.5 lg:flex", showFloat ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0")}
      >
        <span className="relative grid h-10 w-10 place-items-center rounded-full bg-white/15">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/20" />
          <WhatsAppIcon className="relative h-6 w-6" />
        </span>
        <span className="text-[15px] font-semibold">Discută cu noi pe WhatsApp</span>
      </a>

      {/* Bară fixă pe mobil */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[auto_1fr_1fr] gap-2 border-t border-[#e3efee] bg-white/95 p-3 backdrop-blur lg:hidden">
        <a href={CONTACT.phoneHref} aria-label={`Sună la ${CONTACT.phone}`} className="grid h-12 w-12 place-items-center rounded-2xl border border-[#cfe5e3] text-[#00403a]">
          <Phone className="h-5 w-5" />
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-[14px] font-semibold text-white">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </a>
        <button type="button" onClick={scrollToForm} className="h-12 rounded-2xl bg-[#00403a] text-[14px] font-semibold text-white">
          Programează-te
        </button>
      </div>
    </div>
  );
}
