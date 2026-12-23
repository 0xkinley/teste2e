"use client";

import { motion } from "framer-motion";
import { useWizard } from "../WizardContext";

export default function Step1About() {
  const { data, updateData, next, back } = useWizard();

  const valid = data.name.trim().length > 0;

  return (
    <motion.div
      className="flex flex-col gap-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Tell me about you</h2>
        <p className="text-gray-500 mt-1">The basics — keep it real, keep it you.</p>
      </div>

      <div className="flex flex-col gap-4">
        <Field
          label="What's your name? *"
          placeholder="e.g. Alex Rivera"
          value={data.name}
          onChange={(v) => updateData({ name: v })}
        />
        <Field
          label="What do you do? (your title or role)"
          placeholder="e.g. Product Designer · Full-Stack Dev · Filmmaker"
          value={data.title}
          onChange={(v) => updateData({ title: v })}
        />
        <Field
          label="One punchy tagline about yourself"
          placeholder="e.g. I turn chaotic ideas into clean products"
          value={data.tagline}
          onChange={(v) => updateData({ tagline: v })}
        />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">
            A little about you — in your own words
          </label>
          <textarea
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none transition"
            placeholder="e.g. I'm a 24-year-old developer obsessed with building things people actually enjoy using. I love music, hiking, and terrible puns."
            value={data.bio}
            onChange={(e) => updateData({ bio: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field
            label="Location (optional)"
            placeholder="e.g. San Francisco / Remote"
            value={data.location ?? ""}
            onChange={(v) => updateData({ location: v })}
          />
          <Field
            label="Email (optional)"
            placeholder="you@email.com"
            value={data.email ?? ""}
            onChange={(v) => updateData({ email: v })}
            type="email"
          />
        </div>
      </div>

      <Nav onBack={back} onNext={next} nextDisabled={!valid} />
    </motion.div>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function Nav({
  onBack,
  onNext,
  nextDisabled,
}: {
  onBack: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
}) {
  return (
    <div className="flex gap-3 mt-2">
      <button
        onClick={onBack}
        className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition"
      >
        ← Back
      </button>
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed"
      >
        Continue →
      </button>
    </div>
  );
}
