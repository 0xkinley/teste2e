export type PortfolioStyle =
  | "genzpop"
  | "minimalist"
  | "darkmode"
  | "retroy2k"
  | "professional"
  | "creative";

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  website?: string;
  youtube?: string;
  instagram?: string;
  tiktok?: string;
  twitter?: string;
}

export interface Project {
  title: string;
  description: string;
  url?: string;
  tags: string[];
}

export interface PortfolioData {
  // Personal
  name: string;
  title: string;
  tagline: string;
  bio: string;
  location?: string;
  email?: string;

  // Style
  style: PortfolioStyle;

  // Skills & Work
  skills: string[];
  projects: Project[];
  experience: string;

  // Social
  socials: SocialLinks;

  // Resume data (parsed)
  resumeText?: string;
  resumeFileName?: string;

  // Meta
  createdAt: number;
  id: string;
}

export const STYLE_META: Record<
  PortfolioStyle,
  {
    label: string;
    description: string;
    vibe: string;
    emoji: string;
    colors: string[];
    preview: string;
  }
> = {
  genzpop: {
    label: "Gen-Z Pop",
    description: "Bold, bright, unapologetically you",
    vibe: "Hot pinks, electric gradients, chunky fonts",
    emoji: "⚡",
    colors: ["#FF006E", "#FB5607", "#FFBE0B", "#3A86FF"],
    preview: "bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500",
  },
  minimalist: {
    label: "Minimalist",
    description: "Let your work speak. Nothing extra.",
    vibe: "Clean whites, single accent, breathing room",
    emoji: "◻️",
    colors: ["#1a1a1a", "#f5f5f5", "#6366f1"],
    preview: "bg-white border-2 border-gray-200",
  },
  darkmode: {
    label: "Dark Aesthetic",
    description: "Moody, sleek, and seriously cool",
    vibe: "Deep blacks, neon glows, cyber vibes",
    emoji: "🌑",
    colors: ["#0a0a0a", "#7c3aed", "#06b6d4"],
    preview: "bg-gradient-to-br from-gray-950 via-purple-950 to-gray-900",
  },
  retroy2k: {
    label: "Retro Y2K",
    description: "Bring back the early internet energy",
    vibe: "Pastels, chrome, pixel nostalgia",
    emoji: "💿",
    colors: ["#c0c0c0", "#ff99cc", "#99ccff", "#ffcc99"],
    preview: "bg-gradient-to-br from-pink-200 via-purple-100 to-cyan-200",
  },
  professional: {
    label: "Professional",
    description: "Polished, structured, executive presence",
    vibe: "Navy, stone, trusted typography",
    emoji: "💼",
    colors: ["#1e3a5f", "#f5f0eb", "#c9a84c"],
    preview: "bg-gradient-to-br from-slate-800 to-slate-900",
  },
  creative: {
    label: "Creative Chaos",
    description: "Rules? Never heard of them.",
    vibe: "Asymmetric layouts, expressive, art-forward",
    emoji: "🎨",
    colors: ["#ff4444", "#44ff88", "#4488ff", "#ffdd44"],
    preview: "bg-gradient-to-br from-yellow-400 via-red-400 to-pink-500",
  },
};
