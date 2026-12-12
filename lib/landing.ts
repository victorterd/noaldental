// Conținut preluat de pe noal.ro. Fără prețuri, fără promisiuni medicale.

export const CONTACT = {
  phone: "0747 185 185",
  phoneHref: "tel:+40747185185",
  whatsapp: "40747185185",
  email: "receptie@noal.ro",
  street: "Strada Matei Basarab nr. 20",
  area: "Sector 3, 030674, București",
  hours: "Luni – Vineri: 09:00 – 20:00",
  mapsHref: "https://www.google.com/maps/dir/?api=1&destination=Str.+Matei+Basarab+Nr.+20,+Sector+3,+Bucuresti",
  mapsEmbed: "https://www.google.com/maps?q=Strada+Matei+Basarab+20,+Sector+3,+Bucuresti&output=embed",
};

export function waLink(text: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

export type Service = { slug: string; name: string; text: string; image?: string };

export const SERVICES: Service[] = [
  { slug: "profilaxie", image: "/noal/NOAL-14FEB-97.jpg", name: "Profilaxie", text: "Sănătatea pe termen lung a dinților și a gingiilor poate fi menținută prin proceduri simple și regulate de igienă dentară." },
  { slug: "ortodontie", image: "/noal/NOAL-14FEB-95.jpg", name: "Ortodonție", text: "Prevenim și corectăm anomaliile dinților și ale maxilarelor, la copii și la adulți." },
  { slug: "estetica", image: "/noal/NOAL-14FEB-30.jpg", name: "Estetică dentară", text: "Tratamentele de estetică dentară sunt una dintre cele mai importante variabile pentru încrederea în sine." },
  { slug: "pedodontie", image: "/noal/NOAL-14FEB-100.jpg", name: "Pedodonție", text: "Tratamente terapeutice și preventive pentru copii și adolescenți, adaptate ritmului lor." },
  { slug: "implant", image: "/noal/NOAL-14FEB-111.jpg", name: "Implantologie", text: "Implanturile dentare sunt cea mai bună opțiune pentru înlocuirea dinților lipsă." },
  { slug: "parodontologie", image: "/noal/NOAL-14FEB-57.jpg", name: "Parodontologie", text: "Diagnosticul și tratamentul bolilor care afectează gingiile și țesuturile de susținere ale dintelui." },
  { slug: "chirurgie", image: "/noal/NOAL-14FEB-123.jpg", name: "Chirurgie dentară", text: "Restaurarea și corectarea dinților, gingiilor și maxilarelor prin intervenție chirurgicală." },
  { slug: "protetica", image: "/noal/NOAL-14FEB-51.jpg", name: "Protetică dentară", text: "Refacerea dinților prin lucrări fixe sau mobile: fațete, coroane, punți dentare și proteze." },
  { slug: "endodontie", image: "/noal/NOAL-14FEB-50.jpg", name: "Endodonție", text: "Vindecarea „interiorului dintelui”: camera pulpară, canalele și nervii, prin eliminarea infecției." },
];

export type Doctor = { name: string; role: string; photo: string };

export const TEAM: Doctor[] = [
  { name: "Dr. Carmen Cîrstea", role: "Medic coordonator planuri de tratament · Fondator", photo: "/noal/carmen-cirstea.jpg" },
  { name: "Dr. Cristian Rotaru", role: "Medic specialist chirurg oro-maxilo-facial", photo: "/noal/cristian-rotaru.jpg" },
  { name: "Dr. Andrei Iacob", role: "Medic primar ortodonție și ortopedie dento-facială", photo: "/noal/andrei-iacob.jpg" },
  { name: "Dr. Nicoleta Marcu", role: "Medic specialist parodontologie", photo: "/noal/nicoleta-marcu.jpg" },
  { name: "Dr. Mădălina Nancu", role: "Medic specialist endodonție", photo: "/noal/madalina-nancu.jpg" },
  { name: "Dr. Alexandra Nicolae", role: "Medic specialist ortodonție", photo: "/noal/alexandra-nicolae.jpg" },
  { name: "Dr. Daniela Neacșu", role: "Medic stomatologie generală", photo: "/noal/daniela-neacsu.jpg" },
];

export const PRINCIPLES = [
  { title: "Claritatea comunicării", text: "Îți explicăm ce urmează în planul tău de tratament, după ce am discutat și am etapizat totul în funcție de nevoile tale." },
  { title: "Atenția la detalii", text: "Tehnică riguroasă, precizie și personalizarea fiecărui caz." },
  { title: "Empatia", text: "Adaptăm protocoalele în funcție de fiecare pacient, astfel încât ritmul tău să fie respectat." },
  { title: "Consecvența", text: "Îngrijire pe termen lung și mentenanța rezultatului obținut." },
];

export const GALLERY = [
  { src: "/noal/NOAL-14FEB-102.jpg", alt: "Logo Noal Dental Clinic pe peretele clinicii" },
  { src: "/noal/NOAL-14FEB-51.jpg", alt: "Microscop dentar în cabinet" },
  { src: "/noal/NOAL-14FEB-100.jpg", alt: "Recepția clinicii Noal" },
  { src: "/noal/NOAL-14FEB-95.jpg", alt: "Unit dentar pregătit pentru pacient" },
  { src: "/noal/NOAL-14FEB-30.jpg", alt: "Instrumentar pentru estetică dentară" },
  { src: "/noal/NOAL-14FEB-2.jpg", alt: "Intrarea în Noal Dental Clinic" },
];

export const FAQ = [
  {
    q: "Ce se întâmplă la prima consultație?",
    a: "Discutăm despre ce îți dorești și ce te deranjează, te examinăm și, dacă e nevoie, facem investigațiile necesare. Apoi îți explicăm planul de tratament pe etape, pe înțelesul tău, fără jargon.",
  },
  {
    q: "Cum aflu cât costă tratamentul?",
    a: "Costul depinde de planul de tratament stabilit după consultație. Îl primești explicat pe etape, ca să știi exact ce, cum și de ce se face, înainte de a începe.",
  },
  {
    q: "Am nevoie de mai mulți specialiști. Trebuie să merg în mai multe locuri?",
    a: "Nu. La Noal, specialiștii de care ai nevoie lucrează în aceeași clinică: chirurgie, ortodonție, parodontologie, endodonție, protetică și estetică dentară.",
  },
  {
    q: "Tratați și copii?",
    a: "Da. Pedodonția se ocupă de tratamentele preventive și terapeutice pentru copii și adolescenți, într-un ritm potrivit lor.",
  },
  {
    q: "Unde vă aflați și când aveți program?",
    a: `${CONTACT.street}, ${CONTACT.area}. ${CONTACT.hours}.`,
  },
];

// Variante pentru campanii: /programare?tratament=implant&utm_source=meta
export type Variant = {
  key: string;
  service: string;
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  wa: string;
  accent: string;
};

export const VARIANTS: Record<string, Variant> = {
  default: {
    key: "default",
    accent: "povestea ta",
    service: "Consultație",
    eyebrow: "Clinică stomatologică · Sector 3, București",
    title: "Zâmbetul din povestea ta",
    lead: "Un plan de tratament clar, explicat pas cu pas, construit împreună cu tine de o echipă multidisciplinară, sub același acoperiș.",
    image: "/noal/NOAL-14FEB-7.jpg",
    wa: "Bună, aș dori să fac o programare.",
  },
  implant: {
    key: "implant",
    accent: "planificat corect",
    service: "Implantologie",
    eyebrow: "Implantologie · Noal Dental Clinic",
    title: "Implant dentar, planificat corect de la prima consultație",
    lead: "Parodontologia, protetica și implantologia nu sunt capitole separate, ci etape așezate în aceeași logică medicală. Păstrăm ce poate fi păstrat și schimbăm doar ce e necesar.",
    image: "/noal/NOAL-14FEB-111.jpg",
    wa: "Bună, aș dori o consultație pentru implant dentar.",
  },
  ortodontie: {
    key: "ortodontie",
    accent: "la orice vârstă",
    service: "Ortodonție",
    eyebrow: "Ortodonție pentru copii și adulți",
    title: "Dinți aliniați, la orice vârstă",
    lead: "Prevenim și corectăm anomaliile dinților și ale maxilarelor, cu un medic primar în ortodonție și ortopedie dento-facială în echipă.",
    image: "/noal/NOAL-14FEB-95.jpg",
    wa: "Bună, aș dori o consultație de ortodonție.",
  },
  estetica: {
    key: "estetica",
    accent: "ai încredere",
    service: "Estetică dentară",
    eyebrow: "Estetică dentară",
    title: "Un zâmbet în care ai încredere",
    lead: "Fațete, coroane și tratamente estetice planificate atent, pentru un rezultat care arată natural și durează.",
    image: "/noal/NOAL-14FEB-30.jpg",
    wa: "Bună, aș dori o consultație de estetică dentară.",
  },
  profilaxie: {
    key: "profilaxie",
    accent: "un control",
    service: "Profilaxie",
    eyebrow: "Igienizare și control",
    title: "Sănătatea dinților începe cu un control",
    lead: "Detartraj, igienizare profesională și un control atent, ca să menții dinții și gingiile sănătoase pe termen lung.",
    image: "/noal/NOAL-14FEB-97.jpg",
    wa: "Bună, aș dori o programare pentru igienizare și control.",
  },
  pedodontie: {
    key: "pedodontie",
    accent: "fără teamă",
    service: "Pedodonție",
    eyebrow: "Stomatologie pentru copii",
    title: "Prima vizită la dentist, fără teamă",
    lead: "Tratamente preventive și terapeutice pentru copii și adolescenți, într-un ritm potrivit lor și cu explicații pe înțelesul fiecăruia.",
    image: "/noal/NOAL-14FEB-100.jpg",
    wa: "Bună, aș dori o programare pentru copilul meu.",
  },
};
