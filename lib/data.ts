// Date fictive, ținute în memorie. Nicio bază de date, niciun API.
// Ceasul demo: luni, 14 decembrie 2026, ora 10:24.

export const NOW = { day: 0, min: 10 * 60 + 24 };
export const NOW_LABEL = "Luni, 14 decembrie 2026";
export const NOW_TIME = "10:24";
export const USER = { first: "Carmen", full: "dr. Carmen Cîrstea", initials: "CC", role: "Medic · administrator clinică" };

export const DAY_START = 9 * 60;
export const DAY_END = 20 * 60;

export const WEEK = [
  { short: "Lun", name: "Luni", date: 14 },
  { short: "Mar", name: "Marți", date: 15 },
  { short: "Mie", name: "Miercuri", date: 16 },
  { short: "Joi", name: "Joi", date: 17 },
  { short: "Vin", name: "Vineri", date: 18 },
];

// ---------- Clinica: un singur cabinet, un singur medic ----------

export const CLINIC = {
  name: "Noal Dental Clinic",
  city: "București",
  doctor: "dr. Carmen Cîrstea",
  room: "Cabinetul Noal",
};

// ---------- Lead-uri ----------

export type Status = "nou" | "conversatie" | "propusa" | "confirmat" | "receptie";
export type Source = "Meta" | "Google" | "Site";
export type Channel = "WhatsApp" | "Instagram" | "Messenger" | "Formular site";

export const STATUS: Record<Status, { label: string; short: string; dot: string; pill: string; soft: string }> = {
  nou: { label: "Nou", short: "Nou", dot: "bg-sky-500", pill: "bg-sky-50 text-sky-800 ring-sky-200", soft: "bg-sky-50" },
  conversatie: {
    label: "În conversație",
    short: "Conversație",
    dot: "bg-amber-500",
    pill: "bg-amber-50 text-amber-800 ring-amber-200",
    soft: "bg-amber-50",
  },
  propusa: {
    label: "Programare propusă",
    short: "Propusă",
    dot: "bg-violet-500",
    pill: "bg-violet-50 text-violet-800 ring-violet-200",
    soft: "bg-violet-50",
  },
  confirmat: {
    label: "Confirmat",
    short: "Confirmat",
    dot: "bg-emerald-600",
    pill: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    soft: "bg-emerald-50",
  },
  receptie: {
    label: "Necesită recepție",
    short: "Recepție",
    dot: "bg-rose-500",
    pill: "bg-rose-50 text-rose-800 ring-rose-200",
    soft: "bg-rose-50",
  },
};
export const STATUS_ORDER: Status[] = ["nou", "conversatie", "propusa", "confirmat", "receptie"];
export const SOURCES: Source[] = ["Meta", "Google", "Site"];
export const SOURCE_COLOR: Record<Source, string> = { Meta: "#2f6fd0", Google: "#e0a020", Site: "#18a39b" };

export type LeadAppointment = { day: number; start: number; duration: number; type: string };

export type TimelineEvent = { when: string; text: string; actor: "lead" | "ai" | "staff" | "system" };

export type Lead = {
  id: string;
  name: string;
  phone: string;
  treatment: string;
  source: Source;
  channel: Channel;
  campaign: string;
  status: Status;
  received: string; // afișare
  receivedAgo: number; // minute în urmă, pentru sortare
  responseSec: number;
  score: number; // intenția estimată de AI, 0–100
  summary: string;
  facts: { label: string; value: string }[];
  nextStep: string;
  timeline: TimelineEvent[];
  appointment?: LeadAppointment;
  handoffReason?: string;
  assignee?: string;
  followUp?: boolean;
  confirmedNow?: boolean;
};

export const INITIAL_LEADS: Lead[] = [
  {
    id: "L-1052",
    name: "Cătălin Barbu",
    phone: "+40 722 410 386",
    treatment: "Implant dentar",
    source: "Google",
    channel: "WhatsApp",
    campaign: "Căutare – Implant dentar București",
    status: "nou",
    received: "Azi, 10:21",
    receivedAgo: 3,
    responseSec: 11,
    score: 55,
    summary:
      "Cerere nouă din anunțul Google pentru implant. Asistentul a trimis primul mesaj și a întrebat câți dinți lipsesc. Pacientul nu a răspuns încă.",
    facts: [
      { label: "Interes", value: "Implant dentar" },
      { label: "Pacient", value: "Nou" },
      { label: "Preferință orar", value: "Încă necunoscută" },
      { label: "Urgență", value: "Nesemnalată" },
    ],
    nextStep: "Asistentul așteaptă răspunsul. Dacă nu răspunde, trimite automat un follow-up după 16 ore.",
    timeline: [
      { when: "10:21", actor: "lead", text: "A trimis o cerere de pe pagina de implant (anunț Google)" },
      { when: "10:21", actor: "ai", text: "Primul mesaj trimis pe WhatsApp în 11 secunde" },
    ],
  },
  {
    id: "L-1047",
    name: "Vlad Constantin",
    phone: "+40 787 640 293",
    treatment: "Coroană dentară",
    source: "Site",
    channel: "Formular site",
    campaign: "Formular de programare",
    status: "nou",
    received: "Azi, 10:19",
    receivedAgo: 5,
    responseSec: 9,
    score: 62,
    summary:
      "A completat formularul de pe site pentru o coroană dentară și preferă după-amiaza. Asistentul i-a scris pe WhatsApp pentru a afla dacă este pacient al clinicii.",
    facts: [
      { label: "Interes", value: "Coroană dentară" },
      { label: "Pacient", value: "Necunoscut" },
      { label: "Preferință orar", value: "După-amiaza" },
      { label: "Urgență", value: "Nesemnalată" },
    ],
    nextStep: "Când pacientul răspunde, asistentul propune un interval după-amiaza la dr. Carmen Cîrstea.",
    timeline: [
      { when: "10:19", actor: "lead", text: "Formular completat: „Aș dori o programare pentru o coroană. Prefer după-amiaza.”" },
      { when: "10:19", actor: "ai", text: "Mesaj de bun venit trimis pe WhatsApp în 9 secunde" },
    ],
  },
  {
    id: "L-1046",
    name: "Mihai Georgescu",
    phone: "+40 730 556 142",
    treatment: "Aparat dentar",
    source: "Meta",
    channel: "Instagram",
    campaign: "Ortodonție adulți – Instagram",
    status: "propusa",
    received: "Azi, 10:12",
    receivedAgo: 12,
    responseSec: 18,
    score: 84,
    summary:
      "29 de ani, vrea aparat dentar. Poate veni doar după ora 17. Asistentul a găsit loc miercuri la 17:00 la dr. Carmen Cîrstea și a trimis propunerea către recepție.",
    facts: [
      { label: "Interes", value: "Ortodonție, adult" },
      { label: "Pacient", value: "Nou" },
      { label: "Preferință orar", value: "Miercuri, după 17:00" },
      { label: "Urgență", value: "Scăzută" },
    ],
    nextStep: "Confirmați programarea. Asistentul îi trimite imediat confirmarea pe Instagram.",
    timeline: [
      { when: "10:12", actor: "lead", text: "Mesaj din reclama de ortodonție pe Instagram" },
      { when: "10:12", actor: "ai", text: "Răspuns în 18 secunde, a întrebat de disponibilitate" },
      { when: "10:14", actor: "ai", text: "A propus miercuri, 16 decembrie, 17:00, dr. Carmen Cîrstea" },
      { when: "10:15", actor: "lead", text: "A acceptat intervalul propus" },
    ],
    appointment: { day: 2, start: 17 * 60, duration: 45, type: "Consultație de ortodonție" },
  },
  {
    id: "L-1045",
    name: "Bogdan Matei",
    phone: "+40 768 904 115",
    treatment: "Fațete dentare",
    source: "Google",
    channel: "WhatsApp",
    campaign: "Căutare – Fațete ceramice",
    status: "conversatie",
    received: "Azi, 10:05",
    receivedAgo: 19,
    responseSec: 16,
    score: 48,
    summary:
      "A întrebat de prețul fațetelor ceramice. Asistentul a explicat că planul și costul se stabilesc la consultație și i-a oferit o programare fără obligații. Pacientul încă se gândește.",
    facts: [
      { label: "Interes", value: "Estetică dentară, fațete" },
      { label: "Pacient", value: "Nou" },
      { label: "Obiecție", value: "Vrea să afle prețul înainte" },
      { label: "Urgență", value: "Scăzută" },
    ],
    nextStep: "Asistentul revine mâine dimineață cu două intervale libere pentru consultație.",
    timeline: [
      { when: "10:05", actor: "lead", text: "A întrebat cât costă fațetele ceramice" },
      { when: "10:05", actor: "ai", text: "A explicat că prețul se stabilește la consultație, fără a da o sumă" },
      { when: "10:07", actor: "lead", text: "„Mă mai gândesc.”" },
      { when: "10:07", actor: "ai", text: "A oferit o consultație fără obligații" },
    ],
  },
  {
    id: "L-1044",
    name: "Elena Vasilescu",
    phone: "+40 723 118 460",
    treatment: "Detartraj și igienizare",
    source: "Google",
    channel: "WhatsApp",
    campaign: "Căutare – Igienizare dentară",
    status: "propusa",
    received: "Azi, 09:31",
    receivedAgo: 53,
    responseSec: 12,
    score: 91,
    summary:
      "Vrea o igienizare în pauza de prânz. Asistentul a găsit joi la 12:30, ședință de o oră, și a trimis propunerea către recepție.",
    facts: [
      { label: "Interes", value: "Detartraj și igienizare" },
      { label: "Pacient", value: "Existent, ultima vizită acum 14 luni" },
      { label: "Preferință orar", value: "Joi, în pauza de prânz" },
      { label: "Urgență", value: "Scăzută" },
    ],
    nextStep: "Confirmați programarea. Asistentul îi trimite confirmarea și un reminder cu o zi înainte.",
    timeline: [
      { when: "09:31", actor: "lead", text: "A cerut o programare pentru detartraj" },
      { when: "09:31", actor: "ai", text: "Răspuns în 12 secunde, a recunoscut pacienta din fișă" },
      { when: "09:33", actor: "ai", text: "A propus joi, 17 decembrie, 12:30, dr. Carmen Cîrstea" },
      { when: "09:34", actor: "lead", text: "A acceptat intervalul propus" },
    ],
    appointment: { day: 3, start: 12 * 60 + 30, duration: 60, type: "Igienizare profesională" },
  },
  {
    id: "L-1050",
    name: "Irina Moldovan",
    phone: "+40 741 905 228",
    treatment: "Ortodonție copii",
    source: "Meta",
    channel: "Messenger",
    campaign: "Ortodonție copii – Facebook",
    status: "propusa",
    received: "Azi, 09:12",
    receivedAgo: 72,
    responseSec: 14,
    score: 88,
    summary:
      "Scrie pentru fiica ei, Ana, 11 ani: dinți înghesuiți, recomandare de la medicul de familie. Asistentul a propus vineri la 16:00, după școală.",
    facts: [
      { label: "Interes", value: "Ortodonție copii" },
      { label: "Pacient", value: "Ana Moldovan, 11 ani" },
      { label: "Preferință orar", value: "După ora 15, după școală" },
      { label: "Urgență", value: "Scăzută" },
    ],
    nextStep: "Confirmați programarea. Asistentul îi amintește mamei să aducă radiografiile anterioare, dacă există.",
    timeline: [
      { when: "09:12", actor: "lead", text: "Mesaj pe Messenger pentru fiica ei de 11 ani" },
      { when: "09:12", actor: "ai", text: "Răspuns în 14 secunde, a întrebat vârsta și programul" },
      { when: "09:16", actor: "ai", text: "A propus vineri, 18 decembrie, 16:00, dr. Carmen Cîrstea" },
      { when: "09:18", actor: "lead", text: "A acceptat intervalul propus" },
    ],
    appointment: { day: 4, start: 16 * 60, duration: 45, type: "Consultație de ortodonție copii" },
  },
  {
    id: "L-1042",
    name: "Andrei Popescu",
    phone: "+40 721 384 905",
    treatment: "Implant dentar",
    source: "Meta",
    channel: "WhatsApp",
    campaign: "Implant – Iarnă 2026",
    status: "confirmat",
    received: "Azi, 08:42",
    receivedAgo: 102,
    responseSec: 14,
    score: 93,
    summary:
      "Îi lipsește un molar inferior stânga de aproximativ doi ani, fără radiografie recentă. A întrebat de preț. Asistentul a explicat că estimarea se face la consultație și l-a programat marți la 10:00.",
    facts: [
      { label: "Interes", value: "Implant, un dinte" },
      { label: "Pacient", value: "Nou" },
      { label: "Preferință orar", value: "Dimineața, marți sau miercuri" },
      { label: "De pregătit", value: "Radiografie panoramică la consultație" },
    ],
    nextStep: "Reminder automat luni la 10:00, cu adresa și indicațiile de acces.",
    timeline: [
      { when: "08:42", actor: "lead", text: "Mesaj din reclama de implant pe Facebook" },
      { when: "08:42", actor: "ai", text: "Răspuns în 14 secunde" },
      { when: "08:48", actor: "ai", text: "A propus marți, 15 decembrie, 10:00, dr. Carmen Cîrstea" },
      { when: "09:03", actor: "staff", text: "Recepția a confirmat programarea" },
      { when: "09:03", actor: "ai", text: "Confirmare trimisă pacientului pe WhatsApp" },
    ],
    appointment: { day: 1, start: 10 * 60, duration: 45, type: "Consultație de implantologie" },
  },
  {
    id: "L-1041",
    name: "Cristina Dumitrescu",
    phone: "+40 755 902 318",
    treatment: "Control după extracție",
    source: "Site",
    channel: "WhatsApp",
    campaign: "Formular de contact",
    status: "receptie",
    received: "Azi, 07:58",
    receivedAgo: 146,
    responseSec: 9,
    score: 97,
    summary:
      "Pacientă a clinicii, extracție acum 3 zile. Semnalează durere și umflătură și întreabă dacă poate lua un antibiotic rămas de la un tratament anterior. Asistentul nu a dat sfaturi medicale și a predat cazul recepției.",
    handoffReason: "Întrebare medicală după o intervenție. Necesită evaluarea unui medic.",
    facts: [
      { label: "Pacient", value: "Existent, extracție pe 11 decembrie" },
      { label: "Intervenție", value: "Extracție molar, 11 decembrie" },
      { label: "Semnalează", value: "Durere și umflătură" },
      { label: "Urgență", value: "Ridicată" },
    ],
    nextStep: "Sunați pacienta și programați un control astăzi, dacă medicul are loc.",
    timeline: [
      { when: "07:58", actor: "lead", text: "Mesaj despre durere și umflătură după extracție" },
      { when: "07:58", actor: "ai", text: "Nu a oferit sfaturi medicale; a anunțat că o contactează recepția" },
      { when: "07:59", actor: "system", text: "Caz predat recepției · marcat urgent" },
    ],
  },
  {
    id: "L-1049",
    name: "Sorin Pavel",
    phone: "+40 734 662 019",
    treatment: "Durere dentară",
    source: "Google",
    channel: "WhatsApp",
    campaign: "Căutare – Urgență stomatologică",
    status: "receptie",
    received: "Azi, 07:40",
    receivedAgo: 164,
    responseSec: 13,
    score: 90,
    summary:
      "Cere o programare chiar azi pentru durere. Agenda de azi nu are un interval suficient de lung, așa că asistentul a predat recepției decizia de a strecura un control scurt.",
    handoffReason: "Cere programare azi; agenda nu are un interval liber suficient de lung.",
    facts: [
      { label: "Interes", value: "Consultație azi" },
      { label: "Pacient", value: "Nou" },
      { label: "Disponibil", value: "Oricând azi" },
      { label: "Urgență", value: "Ridicată" },
    ],
    nextStep: "Verificați locurile libere de azi, de la 11:30 sau 16:00, și sunați pacientul.",
    timeline: [
      { when: "07:40", actor: "lead", text: "Cere o programare azi, cât mai repede" },
      { when: "07:40", actor: "ai", text: "Răspuns în 13 secunde; nu a găsit un interval potrivit azi" },
      { when: "07:41", actor: "system", text: "Caz predat recepției pentru o decizie de program" },
    ],
  },
  {
    id: "L-1048",
    name: "Teodora Ene",
    phone: "+40 752 318 774",
    treatment: "Albire dentară",
    source: "Site",
    channel: "Formular site",
    campaign: "Pagina Albire",
    status: "confirmat",
    received: "Ieri, 16:30",
    receivedAgo: 1074,
    responseSec: 24,
    score: 86,
    summary:
      "A cerut albire înainte de sărbători. Asistentul a verificat că a avut o igienizare recentă și a propus vineri la 10:00. Recepția a confirmat azi dimineață.",
    facts: [
      { label: "Interes", value: "Albire în cabinet" },
      { label: "Pacient", value: "Existent, igienizare în octombrie" },
      { label: "Preferință orar", value: "Dimineața" },
      { label: "Termen", value: "Înainte de 20 decembrie" },
    ],
    nextStep: "Reminder automat joi la 10:00.",
    timeline: [
      { when: "Ieri, 16:30", actor: "lead", text: "Formular completat pe pagina de albire" },
      { when: "Ieri, 16:30", actor: "ai", text: "Răspuns în 24 de secunde" },
      { when: "Ieri, 16:41", actor: "ai", text: "A propus vineri, 18 decembrie, 10:00, dr. Carmen Cîrstea" },
      { when: "Azi, 08:15", actor: "staff", text: "Recepția a confirmat programarea" },
    ],
    appointment: { day: 4, start: 10 * 60, duration: 90, type: "Albire în cabinet" },
  },
  {
    id: "L-1035",
    name: "Ana Radu",
    phone: "+40 746 327 851",
    treatment: "Consultație generală",
    source: "Meta",
    channel: "Messenger",
    campaign: "Control anual – Facebook",
    status: "confirmat",
    received: "Ieri, 19:05",
    receivedAgo: 919,
    responseSec: 31,
    score: 89,
    summary:
      "Nu a mai fost la dentist de mult și vrea un control general. Programată azi la 15:00 la dr. Carmen Cîrstea, confirmată de recepție.",
    facts: [
      { label: "Interes", value: "Control general" },
      { label: "Pacient", value: "Nou" },
      { label: "Preferință orar", value: "După-amiaza" },
      { label: "Urgență", value: "Scăzută" },
    ],
    nextStep: "Reminder trimis azi la 09:00, confirmat de pacientă.",
    timeline: [
      { when: "Ieri, 19:05", actor: "lead", text: "Mesaj pe Messenger, reclama de control anual" },
      { when: "Ieri, 19:05", actor: "ai", text: "Răspuns în 31 de secunde" },
      { when: "Ieri, 19:08", actor: "ai", text: "A propus luni, 14 decembrie, 15:00, dr. Carmen Cîrstea" },
      { when: "Azi, 08:30", actor: "staff", text: "Recepția a confirmat programarea" },
      { when: "Azi, 09:00", actor: "ai", text: "Reminder trimis, pacienta a răspuns „Ne vedem!”" },
    ],
    appointment: { day: 0, start: 15 * 60, duration: 30, type: "Consultație și control" },
  },
  {
    id: "L-1038",
    name: "Maria Ionescu",
    phone: "+40 744 210 677",
    treatment: "Albire dentară",
    source: "Google",
    channel: "WhatsApp",
    campaign: "Căutare – Albire dentară București",
    status: "conversatie",
    received: "Sâm., 17:20",
    receivedAgo: 2464,
    responseSec: 22,
    score: 41,
    followUp: true,
    summary:
      "Interesată de albire, nu a mai făcut niciodată. Asistentul a explicat că primul pas este o scurtă consultație. Pacienta nu a mai răspuns, așa că asistentul a trimis automat un follow-up.",
    facts: [
      { label: "Interes", value: "Albire dentară" },
      { label: "Pacient", value: "Nou" },
      { label: "Ultimul răspuns", value: "Sâmbătă, 17:23" },
      { label: "Follow-up", value: "Trimis duminică, 09:30" },
    ],
    nextStep: "Dacă nu răspunde până miercuri, asistentul închide conversația politicos și o trece în lista de reactivare.",
    timeline: [
      { when: "Sâm., 17:20", actor: "lead", text: "A întrebat despre albirea dentară" },
      { when: "Sâm., 17:20", actor: "ai", text: "Răspuns în 22 de secunde, a întrebat dacă a mai făcut albire" },
      { when: "Sâm., 17:23", actor: "ai", text: "A oferit intervale pentru consultație" },
      { when: "Dum., 09:30", actor: "ai", text: "Follow-up automat trimis după 16 ore fără răspuns" },
    ],
  },
];

// ---------- Agenda ----------

export type ApptStatus = "confirmat" | "neconfirmat" | "propus" | "liber";
export type Appt = {
  id: string;
  day: number;
  start: number;
  duration: number;
  patient: string;
  type: string;
  status: ApptStatus;
  viaAI?: boolean;
  leadId?: string;
  offeredTo?: number;
};

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PATIENTS_POOL = [
  "Elena S.", "Ion P.", "Maria D.", "Cristian V.", "Alexandra M.", "Dan G.", "Ioana R.", "Mihaela C.",
  "Sorin A.", "Gabriela T.", "Florin M.", "Corina L.", "Radu C.", "Ana M.", "Victor L.", "Diana P.",
  "Paul E.", "Raluca D.", "Bogdan C.", "Alina V.", "Mirela A.", "Cosmin R.", "Larisa B.", "Tudor N.",
  "Simona F.", "Adrian H.", "Oana I.", "Lucian Ș.", "Bianca Z.", "Marius O.", "Carmen T.", "Ștefan D.",
];

const TREATMENTS: [string, number][] = [
  ["Consultație", 30], ["Obturație", 60], ["Tratament de canal", 90], ["Igienizare", 60], ["Detartraj", 45],
  ["Control", 30], ["Extracție", 60], ["Coroană – probă", 45], ["Ajustare aparat", 30], ["Control post-operator", 30],
];

// Locuri libere oferite de asistent pacienților din lista de așteptare.
const OPEN_SLOTS: Appt[] = [
  { id: "free-1", day: 0, start: 11 * 60 + 30, duration: 45, patient: "Loc liber", type: "Oferit la 3 pacienți", status: "liber", offeredTo: 3 },
  { id: "free-2", day: 0, start: 16 * 60, duration: 30, patient: "Loc liber", type: "Oferit la 2 pacienți", status: "liber", offeredTo: 2 },
  { id: "free-3", day: 2, start: 9 * 60, duration: 60, patient: "Loc liber", type: "Oferit la 4 pacienți", status: "liber", offeredTo: 4 },
];

export function leadToAppt(l: Lead): Appt | null {
  if (!l.appointment || (l.status !== "propusa" && l.status !== "confirmat")) return null;
  const parts = l.name.split(" ");
  return {
    id: `appt-${l.id}`,
    day: l.appointment.day,
    start: l.appointment.start,
    duration: l.appointment.duration,
    patient: `${parts[0]} ${parts[1][0]}.`,
    type: l.appointment.type,
    status: l.status === "confirmat" ? "confirmat" : "propus",
    viaAI: true,
    leadId: l.id,
  };
}

function buildBaseSchedule(): Appt[] {
  const rand = mulberry32(1412);
  const reserved = [...INITIAL_LEADS.map((l) => l.appointment).filter(Boolean), ...OPEN_SLOTS] as {
    day: number;
    start: number;
    duration: number;
  }[];
  const out: Appt[] = [];
  let n = 0;
  for (let day = 0; day < 5; day++) {
    const lunch = 13 * 60 + 30;
    let t = DAY_START;
    while (t < DAY_END) {
      const [type, duration] = TREATMENTS[Math.floor(rand() * TREATMENTS.length)];
      const end = t + duration;
      if (end > DAY_END) break;
      const clash = reserved.find((r) => r.day === day && r.start < end && r.start + r.duration > t);
      if (clash) {
        t = clash.start + clash.duration;
        continue;
      }
      if (t < lunch + 30 && end > lunch) {
        t = lunch + 30;
        continue;
      }
      const r = rand();
      out.push({
        id: `a-${n++}`,
        day,
        start: t,
        duration,
        patient: PATIENTS_POOL[Math.floor(rand() * PATIENTS_POOL.length)],
        type,
        status: (day > 0 || t > NOW.min) && r < 0.14 ? "neconfirmat" : "confirmat",
        viaAI: r > 0.8,
      });
      t = end + (rand() < 0.22 ? 30 : 0);
    }
  }
  return [...out, ...OPEN_SLOTS];
}

export const BASE_SCHEDULE: Appt[] = buildBaseSchedule();

// ---------- Pacienți ----------

export type PatientStatus = "activ" | "recall" | "nou" | "inactiv";
export type Patient = {
  id: string;
  name: string;
  phone: string;
  age: number;
  lastVisit: string;
  next: string | null;
  plan: string;
  progress: number; // 0–1
  status: PatientStatus;
  aiNote: string;
  source: Source | "Recomandare";
};

export const PATIENTS: Patient[] = [
  { id: "P-2201", name: "Andrei Popescu", phone: "+40 721 384 905", age: 46, lastVisit: "—", next: "Mar, 15 dec · 10:00", plan: "Consultație implant", progress: 0.1, status: "nou", aiNote: "Lead Meta, programat de asistent", source: "Meta" },
  { id: "P-2202", name: "Ana Radu", phone: "+40 746 327 851", age: 34, lastVisit: "—", next: "Azi · 15:00", plan: "Control general", progress: 0.1, status: "nou", aiNote: "Reminder confirmat azi, 09:02", source: "Meta" },
  { id: "P-1874", name: "Gabriela Tudose", phone: "+40 723 559 102", age: 52, lastVisit: "02 dec 2026", next: "Joi, 17 dec · 10:00", plan: "Implant · etapa 2 din 3", progress: 0.66, status: "activ", aiNote: "Reminder programat miercuri, 10:00", source: "Recomandare" },
  { id: "P-1650", name: "Radu Constantinescu", phone: "+40 744 812 337", age: 29, lastVisit: "30 nov 2026", next: "Mie, 16 dec · 13:30", plan: "Aparat fix · luna 7 din 18", progress: 0.39, status: "activ", aiNote: "Confirmat prin WhatsApp", source: "Google" },
  { id: "P-1432", name: "Elena Vasilescu", phone: "+40 723 118 460", age: 41, lastVisit: "08 oct 2025", next: "Joi, 17 dec · 12:30 (propus)", plan: "Igienizare", progress: 0, status: "recall", aiNote: "Recall 6 luni depășit; a răspuns azi", source: "Google" },
  { id: "P-1398", name: "Teodora Ene", phone: "+40 752 318 774", age: 31, lastVisit: "21 oct 2026", next: "Vin, 18 dec · 10:00", plan: "Albire în cabinet", progress: 0.5, status: "activ", aiNote: "Programată de asistent", source: "Site" },
  { id: "P-1301", name: "Mihaela Cristea", phone: "+40 765 200 418", age: 58, lastVisit: "12 iun 2026", next: null, plan: "Igienizare la 6 luni", progress: 0, status: "recall", aiNote: "Recall trimis azi, 09:15 · fără răspuns", source: "Recomandare" },
  { id: "P-1288", name: "Florin Manole", phone: "+40 729 774 913", age: 44, lastVisit: "03 dec 2026", next: "Vin, 18 dec · 14:30", plan: "Tratament de canal · 2 din 3", progress: 0.66, status: "activ", aiNote: "Reminder programat joi", source: "Google" },
  { id: "P-1204", name: "Corina Lazăr", phone: "+40 748 330 625", age: 37, lastVisit: "15 nov 2026", next: "Mar, 15 dec · 16:00", plan: "Gutiere · set 9 din 22", progress: 0.41, status: "activ", aiNote: "Confirmat prin SMS", source: "Meta" },
  { id: "P-1120", name: "Victor Lungu", phone: "+40 733 902 140", age: 63, lastVisit: "28 mai 2026", next: null, plan: "Proteză pe implanturi", progress: 0.2, status: "recall", aiNote: "Plan acceptat, nicio programare de 6 luni", source: "Recomandare" },
  { id: "P-0987", name: "Diana Popa", phone: "+40 757 416 288", age: 26, lastVisit: "19 sep 2026", next: null, plan: "Igienizare la 6 luni", progress: 0, status: "activ", aiNote: "Recall programat pe 19 martie", source: "Site" },
  { id: "P-0856", name: "Paul Enache", phone: "+40 726 540 377", age: 49, lastVisit: "04 nov 2025", next: null, plan: "—", progress: 0, status: "inactiv", aiNote: "Inactiv 13 luni · reactivare dezactivată", source: "Google" },
  { id: "P-0790", name: "Raluca Dinu", phone: "+40 740 118 902", age: 35, lastVisit: "10 dec 2026", next: "Joi, 17 dec · 17:30", plan: "Aparat fix · luna 15 din 18", progress: 0.83, status: "activ", aiNote: "Reminder programat miercuri", source: "Meta" },
  { id: "P-0712", name: "Bogdan Cernat", phone: "+40 768 225 041", age: 55, lastVisit: "17 ian 2025", next: null, plan: "—", progress: 0, status: "inactiv", aiNote: "Inactiv 23 de luni", source: "Recomandare" },
];

export const PATIENT_STATUS: Record<PatientStatus, { label: string; pill: string; dot: string }> = {
  activ: { label: "În tratament", pill: "bg-emerald-50 text-emerald-800 ring-emerald-200", dot: "bg-emerald-600" },
  nou: { label: "Pacient nou", pill: "bg-sky-50 text-sky-800 ring-sky-200", dot: "bg-sky-500" },
  recall: { label: "Recall scadent", pill: "bg-amber-50 text-amber-800 ring-amber-200", dot: "bg-amber-500" },
  inactiv: { label: "Inactiv", pill: "bg-stone-100 text-stone-700 ring-stone-200", dot: "bg-stone-400" },
};

// ---------- Asistent AI ----------

export type Automation = { id: string; title: string; desc: string; stat: string; on: boolean };

export const AUTOMATIONS: Automation[] = [
  { id: "instant", title: "Răspuns instant la cereri noi", desc: "Primul mesaj în mai puțin de 30 de secunde, pe canalul pe care a scris pacientul.", stat: "12 cereri azi · 17 sec în medie", on: true },
  { id: "qualify", title: "Calificare și propunere de programare", desc: "Află tratamentul, urgența și programul, apoi propune un interval liber din agendă.", stat: "3 propuneri azi", on: true },
  { id: "followup", title: "Follow-up după 16 ore fără răspuns", desc: "Un singur mesaj scurt de revenire. Nu insistă după aceea.", stat: "1 trimis în ultimele 24 h", on: true },
  { id: "reminder", title: "Reminder cu 24 de ore înainte", desc: "Cere confirmarea prezenței. Dacă pacientul anulează, oferă locul listei de așteptare.", stat: "18 trimise azi · 16 confirmate", on: true },
  { id: "waitlist", title: "Locuri libere către lista de așteptare", desc: "Când se eliberează un interval, îl oferă pacienților care au cerut o dată mai devreme.", stat: "3 locuri oferite azi", on: true },
  { id: "recall", title: "Recall igienizare la 6 luni", desc: "Scrie pacienților a căror ultimă igienizare a fost acum peste 6 luni.", stat: "9 pacienți contactați săptămâna asta", on: true },
  { id: "review", title: "Cerere de recenzie Google după vizită", desc: "Trimisă a doua zi, doar pacienților care au venit la programare.", stat: "Dezactivată", on: false },
  { id: "reactivate", title: "Reactivare pacienți inactivi 12+ luni", desc: "Mesaj de reîntâlnire cu propunerea unui control.", stat: "Dezactivată · 41 pacienți eligibili", on: false },
];

export const GUARDRAILS = [
  "Nu oferă prețuri. Explică faptul că planul și costul se stabilesc la consultație.",
  "Nu pune diagnostice și nu recomandă medicamente.",
  "Predă recepției orice întrebare medicală sau urgență, imediat.",
  "Programările sunt confirmate doar de recepție.",
  "Scrie scurt, cald, cu „dumneavoastră”.",
];

export const CHANNELS = [
  { name: "WhatsApp Business", stat: "38 conversații · 7 zile" },
  { name: "Instagram", stat: "14 conversații · 7 zile" },
  { name: "Messenger", stat: "11 conversații · 7 zile" },
  { name: "Formular site", stat: "9 cereri · 7 zile" },
];

export const AI_ACTIVITY: { time: string; text: string; kind: "lead" | "booking" | "handoff" | "reminder" | "waitlist" | "followup" }[] = [
  { time: "10:21", kind: "lead", text: "A răspuns în 11 sec unei cereri noi pentru implant (Google)" },
  { time: "10:19", kind: "lead", text: "A preluat formularul lui Vlad Constantin și i-a scris pe WhatsApp" },
  { time: "10:14", kind: "booking", text: "A propus miercuri 17:00 lui Mihai Georgescu · așteaptă confirmarea" },
  { time: "09:40", kind: "waitlist", text: "A oferit locul de azi de la 11:30 la 3 pacienți din lista de așteptare" },
  { time: "09:33", kind: "booking", text: "A propus joi 12:30 Elenei Vasilescu · așteaptă confirmarea" },
  { time: "09:16", kind: "booking", text: "A propus vineri 16:00 pentru Ana Moldovan, 11 ani · așteaptă confirmarea" },
  { time: "09:00", kind: "reminder", text: "A trimis 18 remindere pentru programările de mâine · 16 confirmate" },
  { time: "07:59", kind: "handoff", text: "A predat recepției o întrebare medicală (Cristina Dumitrescu)" },
  { time: "07:41", kind: "handoff", text: "A predat recepției o cerere de programare azi (Sorin Pavel)" },
  { time: "Dum. 09:30", kind: "followup", text: "Follow-up automat către Maria Ionescu după 16 ore fără răspuns" },
];

// ---------- Rapoarte (ultimele 30 de zile, fictive) ----------

export const REPORT = {
  bySource: [
    { source: "Meta" as Source, leads: 74, booked: 31 },
    { source: "Google" as Source, leads: 52, booked: 24 },
    { source: "Site" as Source, leads: 31, booked: 8 },
  ],
  funnel: [
    { label: "Cereri primite", value: 157 },
    { label: "Calificate de asistent", value: 118 },
    { label: "Programări propuse", value: 71 },
    { label: "Confirmate de recepție", value: 63 },
    { label: "Prezentate la clinică", value: 57 },
  ],
  weeks: ["26 oct", "2 nov", "9 nov", "16 nov", "23 nov", "30 nov", "7 dec", "14 dec"],
  weeklyLeads: [28, 31, 35, 33, 39, 41, 37, 44],
  weeklyBooked: [14, 15, 18, 17, 21, 22, 20, 24],
  responseBefore: "3 h 12 min",
};

// ---------- Utilitare ----------

export function hhmm(min: number) {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

export function apptDateLabel(a: { day: number; start: number }) {
  const d = WEEK[a.day];
  return `${a.day === NOW.day ? "Azi" : d.name}, ${d.date} decembrie · ${hhmm(a.start)}`;
}

export function formatDuration(sec: number) {
  if (sec < 60) return `${Math.round(sec)} sec`;
  return `${Math.floor(sec / 60)} min ${Math.round(sec % 60)} s`;
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
