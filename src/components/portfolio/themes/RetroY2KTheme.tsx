import { PortfolioData } from "@/types/portfolio";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import SocialBar from "../SocialBar";
import ContentPreview from "../ContentPreview";

export default function RetroY2KTheme({ data }: { data: PortfolioData }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-cyan-100">
      {/* Noise overlay feel */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Top badge */}
        <div className="flex justify-center mb-8">
          <div className="px-6 py-2 bg-gradient-to-r from-pink-300 to-cyan-300 rounded-full border-2 border-white shadow-lg shadow-pink-200/50 text-xs font-bold uppercase tracking-widest text-purple-900">
            ✦ Welcome to my space ✦
          </div>
        </div>

        {/* Hero card */}
        <div className="relative rounded-3xl bg-white border-4 border-pink-300 shadow-[8px_8px_0px_0px_rgba(236,72,153,0.3)] p-8 mb-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-200 to-pink-200 rounded-full -translate-y-16 translate-x-16 opacity-60" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-200 to-purple-200 rounded-full translate-y-12 -translate-x-12 opacity-60" />
          <div className="relative">
            <p className="text-xs uppercase tracking-widest text-pink-500 font-bold mb-2">{data.title || "Digital Creator"}</p>
            <h1 className="text-4xl sm:text-5xl font-black text-purple-900 tracking-tight">{data.name}</h1>
            {data.tagline && (
              <p className="mt-2 text-purple-600 font-semibold text-lg italic">&ldquo;{data.tagline}&rdquo;</p>
            )}
            {data.bio && (
              <p className="text-gray-600 mt-4 leading-relaxed">{data.bio}</p>
            )}
            <div className="flex flex-wrap gap-4 mt-5 text-sm text-gray-500">
              {data.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-pink-400" />{data.location}</span>}
              {data.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 hover:text-pink-500 transition"><Mail className="w-4 h-4 text-pink-400" />{data.email}</a>}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          {/* Skills */}
          {data.skills.length > 0 && (
            <div className="rounded-3xl bg-gradient-to-br from-yellow-100 to-pink-100 border-4 border-yellow-300 shadow-[6px_6px_0px_0px_rgba(234,179,8,0.3)] p-5">
              <h2 className="font-black text-purple-900 uppercase tracking-wider text-sm mb-3">✦ Skills</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((s) => (
                  <span key={s} className="px-3 py-1 rounded-full bg-white border-2 border-pink-300 text-pink-700 text-xs font-bold">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Connect */}
          <div className="rounded-3xl bg-gradient-to-br from-cyan-100 to-purple-100 border-4 border-cyan-300 shadow-[6px_6px_0px_0px_rgba(6,182,212,0.3)] p-5">
            <h2 className="font-black text-purple-900 uppercase tracking-wider text-sm mb-3">✦ Find Me</h2>
            <SocialBar socials={data.socials} variant="pill" />
            {Object.values(data.socials).filter(Boolean).length === 0 && (
              <p className="text-xs text-gray-500 italic">Just vibe here 💫</p>
            )}
          </div>
        </div>

        {/* Projects */}
        {data.projects.length > 0 && (
          <div className="rounded-3xl bg-white border-4 border-purple-300 shadow-[8px_8px_0px_0px_rgba(147,51,234,0.2)] p-6">
            <h2 className="font-black text-purple-900 uppercase tracking-wider text-sm mb-5">✦ My Work</h2>
            <div className="flex flex-col gap-4">
              {data.projects.map((p, i) => (
                <div key={i} className="p-4 rounded-2xl bg-purple-50 border-2 border-purple-200">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-purple-900">{p.title}</h3>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-700 transition">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  {p.description && <p className="text-gray-600 text-sm mt-1">{p.description}</p>}
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {p.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-white border border-pink-200 text-pink-600">{t}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <ContentPreview socials={data.socials} variant="retro" />
      </div>
    </div>
  );
}
