"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Share2, Edit3, Check, Pencil } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";

export default function PortfolioToolbar({ portfolio }: { portfolio: PortfolioData }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-gray-900/90 backdrop-blur border border-white/10 shadow-2xl text-white text-sm">
        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-medium text-white">{portfolio.name}&apos;s portfolio</span>
        </div>

        <div className="w-px h-5 bg-white/10" />

        <button
          onClick={copyLink}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 transition text-xs font-medium"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Share2 className="w-3.5 h-3.5" />}
          {copied ? "Copied!" : "Share"}
        </button>

        <button
          onClick={() => router.push("/create")}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition text-xs font-semibold"
        >
          <Pencil className="w-3.5 h-3.5" />
          Make yours
        </button>

        <button
          onClick={() => setShowBanner(false)}
          className="text-gray-600 hover:text-gray-400 transition text-lg leading-none ml-1"
        >
          ×
        </button>
      </div>
    </div>
  );
}
