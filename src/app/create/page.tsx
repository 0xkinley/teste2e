"use client";

import { useRouter } from "next/navigation";
import { WizardProvider, WizardData } from "@/components/wizard/WizardContext";
import WizardContainer from "@/components/wizard/WizardContainer";
import { savePortfolio } from "@/lib/storage";
import { PortfolioData } from "@/types/portfolio";

export default function CreatePage() {
  const router = useRouter();

  function handleComplete(id: string, wizardData: WizardData) {
    const portfolio: PortfolioData = {
      ...wizardData,
      id,
      createdAt: Date.now(),
    };
    savePortfolio(portfolio);
    router.push(`/portfolio/${id}`);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-8 px-4">
      <WizardProvider onComplete={handleComplete}>
        <WizardContainer />
      </WizardProvider>
    </div>
  );
}
