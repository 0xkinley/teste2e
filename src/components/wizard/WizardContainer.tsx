"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useWizard } from "./WizardContext";
import Step0Welcome from "./steps/Step0Welcome";
import Step1About from "./steps/Step1About";
import Step2Style from "./steps/Step2Style";
import Step3Work from "./steps/Step3Work";
import Step4Socials from "./steps/Step4Socials";
import Step5Resume from "./steps/Step5Resume";

const STEPS = [
  Step0Welcome,
  Step1About,
  Step2Style,
  Step3Work,
  Step4Socials,
  Step5Resume,
];

const STEP_LABELS = ["Intro", "About", "Style", "Work", "Connect", "Resume"];

export default function WizardContainer() {
  const { step, totalSteps } = useWizard();
  const StepComponent = STEPS[step];
  const progress = ((step + 1) / totalSteps) * 100;

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Progress */}
      {step > 0 && (
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {STEP_LABELS.slice(1).map((label, i) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    i < step - 1
                      ? "bg-indigo-600"
                      : i === step - 1
                      ? "bg-indigo-600 ring-2 ring-indigo-300"
                      : "bg-gray-200"
                  }`}
                />
                <span className={`text-xs ${i < step ? "text-indigo-600 font-medium" : "text-gray-400"}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
              animate={{ width: `${((step - 1) / (totalSteps - 2)) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
          </div>
        </div>
      )}

      {/* Step content */}
      <div className="bg-white rounded-3xl shadow-xl shadow-gray-100/80 border border-gray-100 p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <div key={step}>
            <StepComponent />
          </div>
        </AnimatePresence>
      </div>

      {/* Step indicator */}
      {step > 0 && (
        <p className="text-center text-xs text-gray-400 mt-4">
          Step {step} of {totalSteps - 1}
        </p>
      )}
    </div>
  );
}
