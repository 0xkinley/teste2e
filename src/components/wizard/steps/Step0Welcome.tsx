"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useWizard } from "../WizardContext";

export default function Step0Welcome() {
  const { next } = useWizard();

  return (
    <motion.div
      className="flex flex-col items-center text-center gap-8 py-6"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full animate-bounce" />
      </div>

      <div className="space-y-3">
        <h1 className="text-4xl font-bold text-gray-900 leading-tight">
          Let&apos;s build your
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {" "}portfolio
          </span>
        </h1>
        <p className="text-lg text-gray-500 max-w-sm leading-relaxed">
          A few quick questions and we&apos;ll craft something that actually
          feels like{" "}
          <span className="font-semibold text-gray-700">you</span>.
        </p>
      </div>

      <div className="flex flex-col gap-2 text-sm text-gray-400">
        <p>✦ Share only what you&apos;re comfortable with</p>
        <p>✦ Every field is optional except your name</p>
        <p>✦ Takes about 3 minutes</p>
      </div>

      <button
        onClick={next}
        className="mt-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg shadow-lg shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-transform duration-150"
      >
        Let&apos;s go →
      </button>
    </motion.div>
  );
}
