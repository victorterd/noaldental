import type { Metadata } from "next";
import { Suspense } from "react";
import Landing from "./Landing";

export const metadata: Metadata = {
  title: "Programează-te la Noal Dental Clinic | Stomatologie București, Sector 3",
  description:
    "Clinică stomatologică în București, Sector 3: implantologie, ortodonție, estetică dentară, profilaxie, pedodonție. Programează o consultație sau scrie-ne pe WhatsApp: 0747 185 185.",
  openGraph: {
    title: "Noal Dental Clinic · Zâmbetul din povestea ta",
    description: "Programează o consultație la Noal Dental Clinic, București, Sector 3.",
    images: ["/noal/NOAL-14FEB-7.jpg"],
    locale: "ro_RO",
    type: "website",
  },
};

export default function ProgramarePage() {
  return (
    <Suspense>
      <Landing />
    </Suspense>
  );
}
