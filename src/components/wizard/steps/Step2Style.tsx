"use client";

import { motion } from "framer-motion";
import { useWizard } from "../WizardContext";
import { STYLE_META, PortfolioStyle } from "@/types/portfolio";

export default function Step2Style() {
  const { data, updateData, next, back } = useWizard();

  return (
    <motion.div
      className="flex flex-col gap-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Pick your vibe</h2>
        <p className="text-gray-500 mt-1">
          How do you want the world to see you?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(Object.entries(STYLE_META) as [PortfolioStyle, typeof STYLE_META[PortfolioStyle]][]).map(
          ([key, meta]) => {
            const selected = data.style === key;
            return (
              <button
                key={key}
                onClick={() => updateData({ style: key })}
                className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 hover:scale-[1.02] active:scale-95 ${
                  selected
                    ? "border-indigo-500 shadow-lg shadow-indigo-100"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div
                  className={`w-full h-16 rounded-xl mb-3 ${meta.preview} overflow-hidden`}
                >
                  <div className="w-full h-full flex items-center justify-center text-2xl">
                    {meta.emoji}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900 text-sm">
                    {meta.label}
                  </span>
                  {selected && (
                    <span className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{meta.description}</p>
                <p className="text-xs text-gray-400 mt-1 italic">{meta.vibe}</p>
              </button>
            );
          }
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={back}
          className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition"
        >
          ← Back
        </button>
        <button
          onClick={next}
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow hover:scale-[1.02] active:scale-95 transition-transform"
        >
          Continue →
        </button>
      </div>
    </motion.div>
  );
}
