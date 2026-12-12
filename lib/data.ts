// Date fictive, ținute în memorie. Nicio bază de date, niciun API.

export type Status = "nou" | "conversatie" | "propusa" | "confirmat" | "receptie";
export type Source = "Meta" | "Google" | "Site";

export type Message =
  | { kind: "patient"; text: string; time: string }
  | { kind: "assistant"; text: string; time: string }
  | { kind: "system"; text: string; time?: string }
  | { kind: "day"; text: string };

export type Appointment = {
  day: number; // 0 = luni … 4 = vineri
  start: string; // "HH:MM"
  duration: number; // minute
  type: string;
  doctor: string;
};

export type Lead = {
  id: string;
  name: string;
  salutation: string; // „domnule Popescu”, „doamna Ionescu”
  phone: string;
  treatment: string;
  source: Source;
  campaign: string;
  status: Status;
  requestDay: "Azi" | "Ieri";
  requestTime: string;
  responseSec: number | null; // timpul până la primul răspuns al asistentului
  followUp?: boolean;
  handoffReason?: string;
  appointment?: Appointment;
  messages: Message[];
};

export const STATUS_META: Record<Status, { label: string; dot: string; pill: string }> = {
  nou: { label: "Nou", dot: "bg-sky-500", pill: "bg-sky-50 text-sky-800 ring-sky-200" },
  conversatie: {
    label: "În conversație",
    dot: "bg-amber-500",
    pill: "bg-amber-50 text-amber-800 ring-amber-200",
  },
  propusa: {
    label: "Programare propusă",
    dot: "bg-violet-500",
    pill: "bg-violet-50 text-violet-800 ring-violet-200",
  },
  confirmat: {
    label: "Confirmat",
    dot: "bg-emerald-600",
    pill: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  },
  receptie: {
    label: "Necesită recepție",
    dot: "bg-rose-500",
    pill: "bg-rose-50 text-rose-800 ring-rose-200",
  },
};

export const STATUS_ORDER: Status[] = ["nou", "conversatie", "propusa", "confirmat", "receptie"];
export const SOURCES: Source[] = ["Meta", "Google", "Site"];

export const WEEK_DAYS = [
  { name: "Luni", date: 14 },
  { name: "Marți", date: 15 },
  { name: "Miercuri", date: 16 },
  { name: "Joi", date: 17 },
  { name: "Vineri", date: 18 },
];
export const WEEK_LABEL = "14–18 decembrie 2026";

export function formatAppointmentDate(a: Appointment) {
  const d = WEEK_DAYS[a.day];
  return `${d.name.toLowerCase()}, ${d.date} decembrie`;
}

export function endTime(a: Appointment) {
  const [h, m] = a.start.split(":").map(Number);
  const total = h * 60 + m + a.duration;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export function confirmationText(lead: Lead) {
  const a = lead.appointment!;
  return `Vești bune, ${lead.salutation}! Programarea dumneavoastră este confirmată: ${formatAppointmentDate(
    a,
  )}, ora ${a.start}, ${a.type.toLowerCase()} cu ${a.doctor}. Vă rugăm să ajungeți cu 10 minute mai devreme. Cu o zi înainte vă trimitem un mesaj de reamintire. Vă așteptăm cu drag la Noal Dental Clinic!`;
}

export function formatDuration(sec: number) {
  if (sec < 60) return `${Math.round(sec)} sec`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m} min ${s} s`;
}

const DR_IMPLANT = "dr. Ioana Marinescu";
const DR_ORTO = "dr. Radu Stan";
const DR_GENERAL = "dr. Andreea Dobre";

const andrei: Lead = {
  id: "L-1042",
  name: "Andrei Popescu",
  salutation: "domnule Popescu",
  phone: "+40 721 384 905",
  treatment: "Implant dentar",
  source: "Meta",
  campaign: "Implant – Iarnă 2026",
  status: "confirmat",
  requestDay: "Azi",
  requestTime: "08:42",
  responseSec: 14,
  appointment: { day: 1, start: "10:00", duration: 45, type: "Consultație de implantologie", doctor: DR_IMPLANT },
  messages: [],
};
andrei.messages = [
  { kind: "day", text: "Azi" },
  {
    kind: "patient",
    time: "08:42",
    text: "Bună ziua! Am văzut reclama pe Facebook. Mă interesează un implant dentar.",
  },
  {
    kind: "assistant",
    time: "08:42",
    text: "Bună ziua, domnule Popescu! Vă mulțumim că ne-ați scris. Sunt asistentul virtual al Noal Dental Clinic și vă ajut cu programarea. Este vorba de un singur dinte sau de mai mulți?",
  },
  { kind: "patient", time: "08:44", text: "Îmi lipsește un molar jos, pe stânga, de vreo doi ani." },
  {
    kind: "assistant",
    time: "08:44",
    text: "Vă mulțumesc. Ați mai făcut până acum o consultație sau o radiografie pentru această zonă?",
  },
  { kind: "patient", time: "08:46", text: "Nu, nimic încă. Cât costă un implant?" },
  {
    kind: "assistant",
    time: "08:46",
    text: "Costul depinde de planul de tratament, pe care îl stabilește medicul după consultație și radiografie, așa că nu vă pot da o sumă aici. Vă propun o consultație de implantologie cu dr. Ioana Marinescu. Preferați dimineața sau după-amiaza?",
  },
  { kind: "patient", time: "08:48", text: "Dimineața, dacă se poate. Marți sau miercuri." },
  {
    kind: "assistant",
    time: "08:48",
    text: "Sigur. Am liber marți, 15 decembrie, la ora 10:00, sau miercuri, 16 decembrie, la ora 9:30. Care variantă vă convine?",
  },
  { kind: "patient", time: "08:49", text: "Marți la 10 e perfect." },
  {
    kind: "assistant",
    time: "08:49",
    text: "Am notat: marți, 15 decembrie, ora 10:00, consultație de implantologie. Colegii de la recepție confirmă programarea în scurt timp și vă scriu imediat aici.",
  },
  { kind: "patient", time: "08:50", text: "Super, mulțumesc!" },
  { kind: "system", time: "09:03", text: "Programare confirmată de recepție" },
  { kind: "assistant", time: "09:03", text: confirmationText(andrei) },
  { kind: "patient", time: "09:05", text: "Mulțumesc frumos, ne vedem marți!" },
];

const maria: Lead = {
  id: "L-1038",
  name: "Maria Ionescu",
  salutation: "doamna Ionescu",
  phone: "+40 744 210 677",
  treatment: "Albire dentară",
  source: "Google",
  campaign: "Căutare – Albire dentară București",
  status: "conversatie",
  requestDay: "Ieri",
  requestTime: "17:20",
  responseSec: 22,
  followUp: true,
  messages: [
    { kind: "day", text: "Ieri" },
    {
      kind: "patient",
      time: "17:20",
      text: "Bună ziua, aș vrea să aflu mai multe despre albirea dentară.",
    },
    {
      kind: "assistant",
      time: "17:20",
      text: "Bună ziua, doamna Ionescu! Vă mulțumim pentru interes. Sunt asistentul virtual al Noal Dental Clinic. Ca să vă îndrum corect: ați mai făcut albire până acum?",
    },
    { kind: "patient", time: "17:23", text: "Nu, niciodată." },
    {
      kind: "assistant",
      time: "17:23",
      text: "Înțeleg. Înainte de albire, medicul face o scurtă consultație, ca să vadă dacă dinții și gingiile sunt pregătite. Doriți să vă propun câteva intervale libere săptămâna viitoare?",
    },
    { kind: "system", text: "Fără răspuns de la pacient · follow-up automat programat după 16 ore" },
    { kind: "day", text: "Azi" },
    {
      kind: "assistant",
      time: "09:30",
      text: "Bună dimineața, doamna Ionescu! Revin cu un mesaj scurt, poate ieri nu ați avut timp. Avem încă locuri libere săptămâna viitoare pentru consultația de albire. Dacă doriți, vă trimit câteva variante de oră. Vă stăm la dispoziție!",
    },
  ],
};

const cristina: Lead = {
  id: "L-1041",
  name: "Cristina Dumitrescu",
  salutation: "doamna Dumitrescu",
  phone: "+40 755 902 318",
  treatment: "Control după extracție",
  source: "Site",
  campaign: "Formular de contact",
  status: "receptie",
  requestDay: "Azi",
  requestTime: "07:58",
  responseSec: 9,
  handoffReason:
    "Întrebare medicală: durere și umflătură la trei zile după o extracție; pacienta întreabă dacă poate lua un antibiotic rămas de la un tratament anterior. Asistentul nu oferă sfaturi medicale.",
  messages: [
    { kind: "day", text: "Azi" },
    {
      kind: "patient",
      time: "07:58",
      text: "Bună ziua. Mi-am scos o măsea acum 3 zile la dumneavoastră și acum mă doare și mi s-a umflat obrazul. E normal? Pot să iau antibioticul care mi-a rămas de data trecută?",
    },
    {
      kind: "assistant",
      time: "07:58",
      text: "Bună ziua, doamna Dumitrescu! Îmi pare rău că vă confruntați cu acest disconfort. Nu pot oferi sfaturi medicale sau recomandări de medicamente: situația dumneavoastră trebuie evaluată de un medic.",
    },
    {
      kind: "assistant",
      time: "07:59",
      text: "Am transmis conversația unei colege de la recepție, care vă contactează cât mai repede pentru o evaluare la clinică. Dacă simptomele se agravează sau apare febra, vă rugăm să solicitați ajutor medical de urgență.",
    },
    { kind: "system", time: "07:59", text: "Conversație predată recepției · întrebare medicală" },
    { kind: "patient", time: "08:01", text: "Bine, mulțumesc. Aștept telefonul." },
  ],
};

const mihai: Lead = {
  id: "L-1046",
  name: "Mihai Georgescu",
  salutation: "domnule Georgescu",
  phone: "+40 730 556 142",
  treatment: "Aparat dentar",
  source: "Meta",
  campaign: "Ortodonție adulți – Instagram",
  status: "propusa",
  requestDay: "Azi",
  requestTime: "10:12",
  responseSec: 18,
  appointment: { day: 2, start: "17:00", duration: 45, type: "Consultație de ortodonție", doctor: DR_ORTO },
  messages: [
    { kind: "day", text: "Azi" },
    {
      kind: "patient",
      time: "10:12",
      text: "Salut, aș vrea informații despre aparat dentar pentru mine, am 29 de ani.",
    },
    {
      kind: "assistant",
      time: "10:12",
      text: "Bună ziua, domnule Georgescu! Vă mulțumim pentru mesaj. Tratamentul ortodontic se poate face și la vârsta adultă, iar primul pas este o consultație de ortodonție. Ce zi v-ar fi comodă?",
    },
    { kind: "patient", time: "10:14", text: "Miercuri, după 17, că ies de la birou." },
    {
      kind: "assistant",
      time: "10:14",
      text: "Am găsit loc miercuri, 16 decembrie, la ora 17:00, cu dr. Radu Stan. Am trimis propunerea către recepție și vă confirm aici imediat ce este gata.",
    },
    { kind: "patient", time: "10:15", text: "Ok, mersi!" },
  ],
};

const elena: Lead = {
  id: "L-1044",
  name: "Elena Vasilescu",
  salutation: "doamna Vasilescu",
  phone: "+40 723 118 460",
  treatment: "Detartraj și igienizare",
  source: "Google",
  campaign: "Căutare – Igienizare dentară",
  status: "propusa",
  requestDay: "Azi",
  requestTime: "09:31",
  responseSec: 12,
  appointment: { day: 3, start: "12:30", duration: 60, type: "Igienizare profesională", doctor: DR_GENERAL },
  messages: [
    { kind: "day", text: "Azi" },
    { kind: "patient", time: "09:31", text: "Bună ziua, aș dori o programare pentru detartraj." },
    {
      kind: "assistant",
      time: "09:31",
      text: "Bună ziua, doamna Vasilescu! Cu plăcere vă ajut. Ce zi și ce interval v-ar conveni săptămâna viitoare?",
    },
    { kind: "patient", time: "09:33", text: "Joi, în pauza de prânz." },
    {
      kind: "assistant",
      time: "09:33",
      text: "Joi, 17 decembrie, la ora 12:30, avem loc la dr. Andreea Dobre. Ședința durează aproximativ o oră. Am trimis propunerea către recepție și vă confirm aici în scurt timp.",
    },
    { kind: "patient", time: "09:34", text: "Mulțumesc!" },
  ],
};

const vlad: Lead = {
  id: "L-1047",
  name: "Vlad Constantin",
  salutation: "domnule Constantin",
  phone: "+40 787 640 293",
  treatment: "Coroană dentară",
  source: "Site",
  campaign: "Formular de programare",
  status: "nou",
  requestDay: "Azi",
  requestTime: "10:41",
  responseSec: null,
  messages: [
    { kind: "day", text: "Azi" },
    { kind: "system", time: "10:41", text: "Cerere primită din formularul de pe site" },
    {
      kind: "patient",
      time: "10:41",
      text: "Aș dori o programare pentru o coroană dentară. Prefer după-amiaza.",
    },
  ],
};

const ana: Lead = {
  id: "L-1035",
  name: "Ana Radu",
  salutation: "doamna Radu",
  phone: "+40 746 327 851",
  treatment: "Consultație generală",
  source: "Meta",
  campaign: "Control anual – Facebook",
  status: "confirmat",
  requestDay: "Ieri",
  requestTime: "19:05",
  responseSec: 31,
  appointment: { day: 0, start: "15:00", duration: 30, type: "Consultație și control", doctor: DR_GENERAL },
  messages: [],
};
ana.messages = [
  { kind: "day", text: "Ieri" },
  {
    kind: "patient",
    time: "19:05",
    text: "Bună seara, aș vrea un control general, nu am mai fost la dentist de mult.",
  },
  {
    kind: "assistant",
    time: "19:05",
    text: "Bună seara, doamna Radu! Ne bucurăm că ne-ați scris. Vă propun o consultație de control: luni, 14 decembrie, la ora 15:00, v-ar fi potrivit?",
  },
  { kind: "patient", time: "19:08", text: "Da, perfect." },
  {
    kind: "assistant",
    time: "19:08",
    text: "Am notat propunerea. Colegii de la recepție o confirmă, iar eu vă scriu aici imediat ce este gata.",
  },
  { kind: "day", text: "Azi" },
  { kind: "system", time: "08:30", text: "Programare confirmată de recepție" },
  { kind: "assistant", time: "08:30", text: confirmationText(ana) },
  { kind: "patient", time: "08:41", text: "Mulțumesc, ne vedem luni!" },
];

const bogdan: Lead = {
  id: "L-1045",
  name: "Bogdan Matei",
  salutation: "domnule Matei",
  phone: "+40 768 904 115",
  treatment: "Fațete dentare",
  source: "Google",
  campaign: "Căutare – Fațete ceramice",
  status: "conversatie",
  requestDay: "Azi",
  requestTime: "10:05",
  responseSec: 16,
  messages: [
    { kind: "day", text: "Azi" },
    { kind: "patient", time: "10:05", text: "Bună, cât costă fațetele ceramice?" },
    {
      kind: "assistant",
      time: "10:05",
      text: "Bună ziua, domnule Matei! Costul depinde de numărul de dinți și de planul stabilit de medic la consultație, așa că nu vă pot oferi o sumă aici. Vă pot programa la o consultație de estetică dentară, unde primiți un plan personalizat. Doriți?",
    },
    { kind: "patient", time: "10:07", text: "Mă mai gândesc. Câte fațete se pun de obicei?" },
    {
      kind: "assistant",
      time: "10:07",
      text: "Numărul diferă de la pacient la pacient și îl stabilește medicul după examinare. Dacă doriți, vă propun câteva intervale pentru consultație, fără nicio obligație.",
    },
  ],
};

// Ordonate de la cea mai recentă cerere la cea mai veche.
export const INITIAL_LEADS: Lead[] = [vlad, mihai, bogdan, elena, andrei, cristina, ana, maria];

// Programări deja existente în agenda clinicii (pacienți care nu provin din lead-uri).
export const EXISTING_APPOINTMENTS: Appointment[] = [
  { day: 0, start: "09:30", duration: 90, type: "Tratament de canal", doctor: DR_GENERAL },
  { day: 0, start: "12:00", duration: 60, type: "Obturație", doctor: DR_GENERAL },
  { day: 0, start: "17:30", duration: 60, type: "Igienizare", doctor: DR_GENERAL },
  { day: 1, start: "12:00", duration: 60, type: "Obturație", doctor: DR_GENERAL },
  { day: 1, start: "16:00", duration: 30, type: "Control", doctor: DR_ORTO },
  { day: 1, start: "18:30", duration: 60, type: "Ajustare aparat", doctor: DR_ORTO },
  { day: 2, start: "09:00", duration: 60, type: "Extracție", doctor: DR_IMPLANT },
  { day: 2, start: "13:30", duration: 45, type: "Ortodonție – control", doctor: DR_ORTO },
  { day: 3, start: "10:00", duration: 90, type: "Implant – etapa 2", doctor: DR_IMPLANT },
  { day: 3, start: "15:00", duration: 60, type: "Albire", doctor: DR_GENERAL },
  { day: 4, start: "11:00", duration: 60, type: "Coroană – probă", doctor: DR_IMPLANT },
  { day: 4, start: "14:30", duration: 45, type: "Control", doctor: DR_GENERAL },
  { day: 4, start: "18:00", duration: 60, type: "Igienizare", doctor: DR_GENERAL },
];
