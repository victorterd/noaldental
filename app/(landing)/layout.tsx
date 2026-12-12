import { Geist, Instrument_Serif } from "next/font/google";

const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});
const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist-sans" });

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${serif.variable} ${geist.variable} lp font-geist`}>
      {/* Ascunde elementele animate înainte de primul paint, doar când rulează JS. */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('lp-js')" }} />
      {children}
    </div>
  );
}
