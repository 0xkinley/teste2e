import { SocialLinks } from "@/types/portfolio";

const ICONS: Record<
  keyof SocialLinks,
  { label: string; icon: string; color?: string }
> = {
  linkedin: { label: "LinkedIn", icon: "in", color: "#0A66C2" },
  github: { label: "GitHub", icon: "gh", color: "#24292e" },
  website: { label: "Website", icon: "🌐" },
  youtube: { label: "YouTube", icon: "▶", color: "#FF0000" },
  instagram: { label: "Instagram", icon: "ig", color: "#E1306C" },
  tiktok: { label: "TikTok", icon: "tt", color: "#010101" },
  twitter: { label: "X", icon: "𝕏", color: "#1DA1F2" },
};

function ensureHttp(url: string): string {
  if (!url) return url;
  return url.startsWith("http") ? url : `https://${url}`;
}

export default function SocialBar({
  socials,
  variant = "default",
}: {
  socials: SocialLinks;
  variant?: "default" | "minimal" | "pill";
}) {
  const entries = (Object.entries(socials) as [keyof SocialLinks, string][]).filter(
    ([, v]) => v
  );
  if (!entries.length) return null;

  if (variant === "minimal") {
    return (
      <div className="flex flex-wrap gap-3">
        {entries.map(([key, url]) => (
          <a
            key={key}
            href={ensureHttp(url)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-gray-900 transition underline underline-offset-2"
          >
            {ICONS[key]?.label ?? key}
          </a>
        ))}
      </div>
    );
  }

  if (variant === "pill") {
    return (
      <div className="flex flex-wrap gap-2">
        {entries.map(([key, url]) => (
          <a
            key={key}
            href={ensureHttp(url)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-sm font-medium hover:bg-white/20 transition"
          >
            <span className="text-xs font-bold">{ICONS[key]?.icon}</span>
            {ICONS[key]?.label}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {entries.map(([key, url]) => (
        <a
          key={key}
          href={ensureHttp(url)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 text-xs font-bold transition"
          title={ICONS[key]?.label}
        >
          {ICONS[key]?.icon}
        </a>
      ))}
    </div>
  );
}
