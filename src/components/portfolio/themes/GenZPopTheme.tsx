import { PortfolioData } from "@/types/portfolio";
import { Mail, MapPin, ExternalLink, Zap } from "lucide-react";
import SocialBar from "../SocialBar";
import ContentPreview from "../ContentPreview";

export default function GenZPopTheme({ data }: { data: PortfolioData }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-yellow-500/10 rounded-full blur-2xl animate-pulse delay-1000" />
      </div>

      {/* Hero - full-screen bento */}
      <div className="max-w-3xl mx-auto px-4 py-16 grid gap-4">
        {/* Main card */}
        <div className="rounded-3xl bg-gradient-to-br from-pink-600 via-purple-600 to-blue-600 p-px">
          <div className="rounded-3xl bg-[#0d0d0d] p-8 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <Zap className="w-6 h-6 text-yellow-400" fill="currentColor" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-4">
              {data.title || "Portfolio"}
            </span>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-white mb-3 leading-none">
              {data.name}
            </h1>
            {data.tagline && (
              <p className="text-xl font-semibold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                {data.tagline}
              </p>
            )}
            {data.bio && (
              <p className="text-gray-400 mt-4 text-base leading-relaxed max-w-lg">{data.bio}</p>
            )}
            <div className="flex flex-wrap gap-3 mt-6 text-sm text-gray-500">
              {data.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{data.location}</span>}
              {data.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 hover:text-pink-400 transition"><Mail className="w-3.5 h-3.5" />{data.email}</a>}
            </div>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Socials */}
          <div className="rounded-3xl bg-gradient-to-br from-yellow-500/10 to-pink-500/10 border border-white/5 p-5">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">Find me</p>
            <SocialBar socials={data.socials} variant="pill" />
            {Object.values(data.socials).filter(Boolean).length === 0 && (
              <p className="text-gray-600 text-sm">Just vibe with the work ✨</p>
            )}
          </div>

          {/* Skills */}
          {data.skills.length > 0 && (
            <div className="rounded-3xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/5 p-5">
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">My stack</p>
              <div className="flex flex-wrap gap-1.5">
                {data.skills.slice(0, 10).map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Projects */}
        {data.projects.length > 0 && (
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4 px-1">Projects</p>
            <div className="grid gap-3">
              {data.projects.map((p, i) => (
                <div key={i} className="rounded-2xl bg-white/[0.03] border border-white/5 hover:border-pink-500/30 p-5 transition group">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-white text-lg">{p.title}</h3>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-gray-700 group-hover:text-pink-400 transition">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  {p.description && <p className="text-gray-500 text-sm leading-relaxed">{p.description}</p>}
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20">{t}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <ContentPreview socials={data.socials} variant="dark" />
      </div>
    </div>
  );
}
