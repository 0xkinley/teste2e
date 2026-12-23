import { PortfolioData } from "@/types/portfolio";
import { Mail, MapPin, ExternalLink, Briefcase } from "lucide-react";
import SocialBar from "../SocialBar";
import ContentPreview from "../ContentPreview";

export default function ProfessionalTheme({ data }: { data: PortfolioData }) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <div className="bg-slate-900 text-white py-4">
        <div className="max-w-3xl mx-auto px-6 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tight">{data.name}</span>
          <div className="flex items-center gap-4 text-sm text-slate-300">
            {data.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{data.location}</span>}
            {data.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 hover:text-white transition"><Mail className="w-3.5 h-3.5" />{data.email}</a>}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-10 pb-10 border-b border-slate-200">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shrink-0">
              <Briefcase className="w-7 h-7 text-slate-300" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{data.name}</h1>
              {data.title && <p className="text-slate-600 font-medium mt-0.5">{data.title}</p>}
              {data.tagline && <p className="text-amber-700 font-semibold mt-1 italic">{data.tagline}</p>}
            </div>
          </div>
          {data.bio && (
            <p className="text-slate-600 mt-5 leading-relaxed max-w-2xl">{data.bio}</p>
          )}
          <div className="mt-5">
            <SocialBar socials={data.socials} variant="minimal" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Main content */}
          <div className="col-span-2 space-y-10">
            {data.projects.length > 0 && (
              <section>
                <h2 className="text-xs uppercase tracking-widest font-bold text-slate-500 mb-5 flex items-center gap-2">
                  <span className="w-6 h-px bg-amber-500" />
                  Selected Work
                </h2>
                <div className="space-y-5">
                  {data.projects.map((p, i) => (
                    <div key={i} className="bg-white rounded-xl border border-slate-200 p-5 hover:border-amber-300 transition group">
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-slate-900">{p.title}</h3>
                        {p.url && (
                          <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-slate-300 group-hover:text-amber-600 transition">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      {p.description && <p className="text-slate-600 text-sm mt-1 leading-relaxed">{p.description}</p>}
                      {p.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {p.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">{t}</span>)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {data.skills.length > 0 && (
              <div>
                <h2 className="text-xs uppercase tracking-widest font-bold text-slate-500 mb-3 flex items-center gap-2">
                  <span className="w-4 h-px bg-amber-500" />
                  Expertise
                </h2>
                <div className="flex flex-col gap-1.5">
                  {data.skills.map((s) => (
                    <div key={s} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <ContentPreview socials={data.socials} variant="light" />
          </div>
        </div>
      </div>
    </div>
  );
}
