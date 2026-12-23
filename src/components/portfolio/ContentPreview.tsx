import { SocialLinks } from "@/types/portfolio";

function ensureHttp(url: string): string {
  return url.startsWith("http") ? url : `https://${url}`;
}

interface Props {
  socials: SocialLinks;
  variant?: "dark" | "light" | "retro" | "creative";
}

export default function ContentPreview({ socials, variant = "light" }: Props) {
  const hasYT = !!socials.youtube;
  const hasIG = !!socials.instagram;
  if (!hasYT && !hasIG) return null;

  const isDark = variant === "dark";
  const isRetro = variant === "retro";
  const isCreative = variant === "creative";

  const cardBase = isDark
    ? "bg-white/5 border border-white/10 hover:border-violet-500/40"
    : isRetro
    ? "bg-white border-2 border-pink-200 shadow-[4px_4px_0px_0px_rgba(236,72,153,0.2)]"
    : isCreative
    ? "bg-white border-2 border-gray-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)]"
    : "bg-gray-50 border border-gray-200 hover:border-gray-300";

  const headingClass = isDark
    ? "text-xs font-mono uppercase tracking-widest text-cyan-400"
    : isRetro
    ? "font-black text-purple-900 uppercase tracking-wider text-sm"
    : isCreative
    ? "font-black text-gray-900 text-lg"
    : "text-xs uppercase tracking-widest text-gray-400";

  const labelClass = isDark
    ? "text-gray-400"
    : isRetro
    ? "text-purple-700 font-bold"
    : isCreative
    ? "text-gray-900 font-black"
    : "text-gray-500";

  const ctaClass = isDark
    ? "text-cyan-400 hover:text-cyan-300"
    : isRetro
    ? "text-pink-600 font-bold hover:text-pink-800"
    : isCreative
    ? "text-red-500 font-black hover:text-red-700"
    : "text-indigo-600 hover:text-indigo-800";

  const thumbnailBg = [
    isDark ? "bg-violet-900/40" : isCreative ? "bg-yellow-100" : "bg-indigo-50",
    isDark ? "bg-pink-900/30" : isCreative ? "bg-red-100" : "bg-purple-50",
    isDark ? "bg-blue-900/40" : isCreative ? "bg-blue-100" : "bg-blue-50",
  ];

  return (
    <div className="mt-8">
      {isRetro ? (
        <h2 className={headingClass + " mb-4"}>✦ My Content</h2>
      ) : isCreative ? (
        <h2 className="mb-4">
          <span className="bg-green-400 text-gray-900 px-3 py-1 rounded-xl -rotate-1 inline-block font-black text-sm uppercase">
            Content
          </span>
        </h2>
      ) : isDark ? (
        <h2 className={headingClass + " mb-4"}>// Content</h2>
      ) : (
        <h2 className={headingClass + " mb-5"}>Content</h2>
      )}

      <div className="flex flex-col gap-4">
        {/* YouTube */}
        {hasYT && (
          <div className={`rounded-2xl p-4 transition ${cardBase}`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-sm font-semibold ${labelClass} flex items-center gap-2`}>
                <span className="text-xs font-bold">▶</span> YouTube — Most viewed
              </span>
              <a
                href={ensureHttp(socials.youtube!)}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-xs font-medium transition ${ctaClass}`}
              >
                View channel →
              </a>
            </div>
            {/* Placeholder video thumbnails */}
            <div className="grid grid-cols-3 gap-2">
              {thumbnailBg.map((bg, i) => (
                <a
                  key={i}
                  href={ensureHttp(socials.youtube!)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`aspect-video rounded-xl ${bg} flex items-center justify-center group hover:opacity-80 transition`}
                >
                  <div className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center group-hover:scale-110 transition">
                    <span className="text-xs">▶</span>
                  </div>
                </a>
              ))}
            </div>
            <p className={`text-xs mt-2 ${isDark ? "text-gray-600" : "text-gray-400"}`}>
              Connect your YouTube to show live view counts
            </p>
          </div>
        )}

        {/* Instagram */}
        {hasIG && (
          <div className={`rounded-2xl p-4 transition ${cardBase}`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-sm font-semibold ${labelClass} flex items-center gap-2`}>
                <span className="text-xs font-bold">ig</span> Instagram — Top posts
              </span>
              <a
                href={ensureHttp(
                  socials.instagram!.startsWith("@")
                    ? `instagram.com/${socials.instagram!.slice(1)}`
                    : socials.instagram!
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-xs font-medium transition ${ctaClass}`}
              >
                View profile →
              </a>
            </div>
            {/* Placeholder post grid */}
            <div className="grid grid-cols-3 gap-1.5">
              {thumbnailBg.map((bg, i) => (
                <a
                  key={i}
                  href={ensureHttp(
                    socials.instagram!.startsWith("@")
                      ? `instagram.com/${socials.instagram!.slice(1)}`
                      : socials.instagram!
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`aspect-square rounded-xl ${bg} flex items-center justify-center hover:opacity-80 transition`}
                >
                  <span className={`text-xs ${isDark ? "text-white/30" : "text-gray-400"}`}>ig</span>
                </a>
              ))}
            </div>
            <p className={`text-xs mt-2 ${isDark ? "text-gray-600" : "text-gray-400"}`}>
              Connect your Instagram to show live post reach
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
