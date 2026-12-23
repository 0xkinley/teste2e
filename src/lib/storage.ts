import { PortfolioData } from "@/types/portfolio";

const KEY = "portfolios";

export function savePortfolio(data: PortfolioData): void {
  const all = getAllPortfolios();
  all[data.id] = data;
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function getPortfolio(id: string): PortfolioData | null {
  const all = getAllPortfolios();
  return all[id] ?? null;
}

export function getAllPortfolios(): Record<string, PortfolioData> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function generateId(): string {
  return crypto.randomUUID();
}
