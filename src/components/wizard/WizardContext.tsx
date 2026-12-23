"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { PortfolioData, PortfolioStyle } from "@/types/portfolio";
import { generateId } from "@/lib/storage";

type WizardData = Omit<PortfolioData, "createdAt" | "id">;

interface WizardContextType {
  step: number;
  totalSteps: number;
  data: WizardData;
  updateData: (patch: Partial<WizardData>) => void;
  next: () => void;
  back: () => void;
  portfolioId: string;
}

export type { WizardData };

const WizardContext = createContext<WizardContextType | null>(null);

const DEFAULTS: WizardData = {
  name: "",
  title: "",
  tagline: "",
  bio: "",
  location: "",
  email: "",
  style: "minimalist" as PortfolioStyle,
  skills: [],
  projects: [],
  experience: "",
  socials: {},
  resumeText: "",
  resumeFileName: "",
};

export function WizardProvider({
  children,
  onComplete,
}: {
  children: ReactNode;
  onComplete: (id: string, data: WizardData) => void;
}) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(DEFAULTS);
  const [portfolioId] = useState(generateId);

  const totalSteps = 6;

  function updateData(patch: Partial<WizardData>) {
    setData((prev) => ({ ...prev, ...patch }));
  }

  function next() {
    if (step >= totalSteps - 1) {
      onComplete(portfolioId, data);
    } else {
      setStep((s) => s + 1);
    }
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  return (
    <WizardContext.Provider
      value={{ step, totalSteps, data, updateData, next, back, portfolioId }}
    >
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard() {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error("useWizard must be inside WizardProvider");
  return ctx;
}
