"use client";

import { PortfolioData } from "@/types/portfolio";
import MinimalistTheme from "./themes/MinimalistTheme";
import GenZPopTheme from "./themes/GenZPopTheme";
import DarkModeTheme from "./themes/DarkModeTheme";
import RetroY2KTheme from "./themes/RetroY2KTheme";
import ProfessionalTheme from "./themes/ProfessionalTheme";
import CreativeTheme from "./themes/CreativeTheme";

export default function PortfolioRenderer({ data }: { data: PortfolioData }) {
  switch (data.style) {
    case "genzpop":     return <GenZPopTheme data={data} />;
    case "darkmode":    return <DarkModeTheme data={data} />;
    case "retroy2k":    return <RetroY2KTheme data={data} />;
    case "professional": return <ProfessionalTheme data={data} />;
    case "creative":   return <CreativeTheme data={data} />;
    case "minimalist":
    default:            return <MinimalistTheme data={data} />;
  }
}
