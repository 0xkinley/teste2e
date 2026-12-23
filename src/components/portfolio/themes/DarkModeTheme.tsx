import { PortfolioData } from "@/types/portfolio";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import SocialBar from "../SocialBar";
import ContentPreview from "../ContentPreview";

export default function DarkModeTheme({ data }: { data: PortfolioData }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Glow top */}
      <div className="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />

      <div className="max-w-2xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/5 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-violet-300 font-medium">{data.title || "Available for work"}</span>
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-white mb-3">{data.name}</h1>
          {data.tagline && (
            <p className="text-lg text-cyan-400 font-mono">&gt; {data.tagline}</p>
          )}
          {data.bio && (
            <p className="text-gray-400 mt-5 text-base leading-relaxed">{data.bio}</p>
          )}
          <div className="flex flex-wrap gap-4 mt-6 text-sm text-gray-600">
            {data.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{data.location}</span>}
            {data.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 hover:text-violet-400 transition"><Mail className="w-4 h-4" />{data.email}</a>}
          </div>
          <div className="mt-6">
            <SocialBar socials={data.socials} variant="pill" />
          </div>
        </div>

        {/* Skills */}
        {data.skills.length > 0 && (
          <section className="mb-14">
            <h2 className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-5">// Skills</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {data.skills.map((s) => (
                <div key={s} className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/5 hover:border-violet-500/40 text-sm text-gray-400 hover:text-white transition text-center">
                  {s}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <section>
            <h2 className="font-mono text-xs text-cyan-400 uppercase tracking-widest mb-5">// Projects</h2>
            <div className="flex flex-col gap-4">
              {data.projects.map((p, i) => (
                <div key={i} className="group p-5 rounded-2xl border border-white/5 hover:border-violet-500/30 bg-white/[0.02] transition">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-white">{p.title}</h3>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-gray-700 group-hover:text-cyan-400 transition ml-2">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  {p.description && <p className="text-gray-500 text-sm">{p.description}</p>}
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded bg-violet-500/10 text-violet-400 border border-violet-500/20 font-mono">{t}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <ContentPreview socials={data.socials} variant="dark" />
      </div>
    </div>
  );
}
