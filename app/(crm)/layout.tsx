import type { Metadata } from "next";
import { StoreProvider } from "@/lib/store";
import Shell from "@/components/shell/Shell";

export const metadata: Metadata = {
  title: "Noal Dental Clinic · CRM (demo)",
  description: "Demo de interfață: CRM cu asistent AI pentru o clinică dentară. Date fictive.",
  robots: { index: false, follow: false },
};

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="crm-root min-h-screen bg-[#eef5f5]">
      <StoreProvider>
        <Shell>{children}</Shell>
      </StoreProvider>
    </div>
  );
}
