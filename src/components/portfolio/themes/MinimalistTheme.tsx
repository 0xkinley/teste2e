import { PortfolioData } from "@/types/portfolio";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import SocialBar from "../SocialBar";
import ContentPreview from "../ContentPreview";

export default function MinimalistTheme({ data }: { data: PortfolioData }) {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-['Inter',sans-serif]">
      {/* Hero */}
      <div className="max-w-2xl mx-auto px-6 py-24">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">{data.title}</p>
          <h1 className="text-5xl font-bold tracking-tight text-gray-950 mb-4">{data.name}</h1>
          {data.tagline && (
            <p className="text-xl text-indigo-600 font-medium">{data.tagline}</p>
          )}
          {data.bio && (
            <p className="text-gray-600 mt-5 text-lg leading-relaxed max-w-lg">{data.bio}</p>
          )}
          <div className="flex flex-wrap gap-4 mt-6 text-sm text-gray-500">
            {data.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{data.location}</span>}
            {data.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 hover:text-gray-900 transition"><Mail className="w-4 h-4" />{data.email}</a>}
          </div>
          <div className="mt-6">
            <SocialBar socials={data.socials} variant="minimal" />
          </div>
        </div>

        <hr className="border-gray-100 mb-12" />

        {/* Skills */}
        {data.skills.length > 0 && (
          <section className="mb-14">
            <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-5">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((s) => (
                <span key={s} className="px-3 py-1.5 rounded-full border border-gray-200 text-sm text-gray-700">{s}</span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <section className="mb-14">
            <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-5">Work</h2>
            <div className="flex flex-col gap-6">
              {data.projects.map((p, i) => (
                <div key={i} className="group">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-gray-900 text-lg">{p.title}</h3>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-gray-300 group-hover:text-gray-900 transition">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  {p.description && <p className="text-gray-500 mt-1 text-sm leading-relaxed">{p.description}</p>}
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {p.tags.map((t) => <span key={t} className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded">{t}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <ContentPreview socials={data.socials} variant="light" />
      </div>
    </div>
  );
}
