"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getPortfolio } from "@/lib/storage";
import { PortfolioData } from "@/types/portfolio";
import PortfolioRenderer from "@/components/portfolio/PortfolioRenderer";
import PortfolioToolbar from "@/components/portfolio/PortfolioToolbar";

export default function PortfolioPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getPortfolio(id);
    setPortfolio(data);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 text-center px-4">
        <p className="text-6xl">🤔</p>
        <h1 className="text-2xl font-bold text-gray-900">Portfolio not found</h1>
        <p className="text-gray-500">This portfolio doesn&apos;t exist or was cleared from browser storage.</p>
        <button
          onClick={() => router.push("/create")}
          className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
        >
          Create a new one
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <PortfolioToolbar portfolio={portfolio} />
      <PortfolioRenderer data={portfolio} />
    </div>
  );
}
