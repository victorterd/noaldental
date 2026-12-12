# Noal Dental Clinic: panou programări AI (demo)

Demo web al panoului clinicii pentru asistentul AI de programări.
Next.js (App Router) + Tailwind. Fără bază de date și fără apeluri API: toate datele sunt fictive, în memorie (`lib/data.ts`).

```bash
npm install
npm run dev
```

Apoi deschideți http://localhost:3000.

- Sus: cereri, programări propuse, confirmate, timp mediu de răspuns.
- Lead-uri cu filtre după sursă (Meta / Google / Site) și status.
- Conversație în stil WhatsApp (doar citire) și detaliile programării.
- „Confirmă programarea” pe lead-urile cu status „Programare propusă”: statusul devine „Confirmat”, asistentul trimite mesajul de confirmare, iar programarea apare în calendar.
- Calendar săptămânal, luni–vineri, 9:00–20:00.

Datele se resetează la reîncărcarea paginii.
