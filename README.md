# Noal Dental Clinic: CRM cu asistent AI (demo de interfață)

Next.js (App Router) + Tailwind. Fără bază de date și fără apeluri API: toate datele sunt fictive, în memorie (`lib/data.ts`).
Ceasul demo este fixat la luni, 14 decembrie 2026, 10:24. Clinica are un singur cabinet și un singur medic.

```bash
npm install
npm run dev
```

Pagini:
- **Azi**: indicatori, agenda zilei cu linia orei curente, „Acum în cabinet”, decizii pentru recepție, pipeline, ce a făcut asistentul.
- **Lead-uri**: pipeline (Nou, În conversație, Programare propusă, Confirmat, Necesită recepție) sau listă, cu filtre. Click pe un lead deschide fișa: rezumatul asistentului, ce a aflat, programarea, pasul următor, istoricul. Conversațiile nu sunt afișate în CRM.
- **Agendă**: săptămâna luni–vineri, 09:00–20:00, sau o zi în detaliu.
- **Pacienți**: fișe, planuri de tratament, recall.
- **Asistent AI**: canale, automatizări (comutatoare), limite fixe, jurnal.
- **Rapoarte**: tendință săptămânală, surse, pâlnie cerere → vizită.

„Confirmă programarea” schimbă statusul în „Confirmat”, adaugă evenimentele în istoric și pune programarea în agendă.
Căutare globală: ⌘K / Ctrl+K. Datele se resetează la reîncărcare.
