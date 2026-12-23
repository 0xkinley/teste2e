"use client";

import { motion } from "framer-motion";
import { useWizard } from "../WizardContext";
import { SocialLinks } from "@/types/portfolio";

const PLATFORMS: {
  key: keyof SocialLinks;
  label: string;
  icon: string;
  placeholder: string;
  note?: string;
}[] = [
  {
    key: "linkedin",
    label: "LinkedIn",
    icon: "in",
    placeholder: "linkedin.com/in/yourname",
    note: "Great for professional context",
  },
  {
    key: "github",
    label: "GitHub",
    icon: "gh",
    placeholder: "github.com/yourhandle",
    note: "Show your code",
  },
  {
    key: "website",
    label: "Blog / Website",
    icon: "🌐",
    placeholder: "yoursite.com",
  },
  {
    key: "youtube",
    label: "YouTube",
    icon: "▶",
    placeholder: "youtube.com/@yourchannel",
    note: "Only if public & you want it shown",
  },
  {
    key: "instagram",
    label: "Instagram",
    icon: "ig",
    placeholder: "@yourhandle",
    note: "Skip if private — totally fine",
  },
  {
    key: "tiktok",
    label: "TikTok",
    icon: "tt",
    placeholder: "@yourhandle",
    note: "Only if you want it featured",
  },
  {
    key: "twitter",
    label: "X / Twitter",
    icon: "𝕏",
    placeholder: "@yourhandle",
  },
];

export default function Step4Socials() {
  const { data, updateData, next, back } = useWizard();

  function setSocial(key: keyof SocialLinks, value: string) {
    updateData({ socials: { ...data.socials, [key]: value || undefined } });
  }

  const filledCount = Object.values(data.socials).filter(Boolean).length;

  return (
    <motion.div
      className="flex flex-col gap-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Connect your world</h2>
        <p className="text-gray-500 mt-1 text-sm leading-relaxed">
          Add any profiles you want visible. Skip anything private or just not relevant — no judgment.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-700 leading-relaxed">
        💡 <strong>Your call.</strong> Not everyone has a public TikTok or Insta — your portfolio should reflect what <em>you</em> want to share, not a checklist.
      </div>

      <div className="flex flex-col gap-3">
        {PLATFORMS.map((p) => (
          <div key={p.key} className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-gray-100 text-gray-700 font-bold text-xs flex items-center justify-center shrink-0">
                {p.icon}
              </span>
              <span className="text-sm font-medium text-gray-800">{p.label}</span>
              {p.note && (
                <span className="text-xs text-gray-400 italic">{p.note}</span>
              )}
            </div>
            <input
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-sm"
              placeholder={p.placeholder}
              value={data.socials[p.key] ?? ""}
              onChange={(e) => setSocial(p.key, e.target.value)}
            />
          </div>
        ))}
      </div>

      {filledCount === 0 && (
        <p className="text-xs text-gray-400 text-center">
          No links? That&apos;s completely fine — your portfolio still looks great.
        </p>
      )}

      <div className="flex gap-3">
        <button onClick={back} className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition">← Back</button>
        <button onClick={next} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow hover:scale-[1.02] active:scale-95 transition-transform">
          {filledCount === 0 ? "Skip & Continue →" : "Continue →"}
        </button>
      </div>
    </motion.div>
  );
}
