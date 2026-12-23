import { PortfolioData } from "@/types/portfolio";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import SocialBar from "../SocialBar";
import ContentPreview from "../ContentPreview";

export default function CreativeTheme({ data }: { data: PortfolioData }) {
  return (
    <div className="min-h-screen bg-yellow-50 overflow-hidden">
      {/* Decorative blobs */}
      <div className="fixed top-0 right-0 w-72 h-72 bg-red-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-2xl mx-auto px-6 py-16 relative">
        {/* Offset name block */}
        <div className="mb-16">
          <div className="relative">
            <div className="absolute -left-4 top-0 w-2 h-full bg-red-400 rounded-full" />
            <h1 className="text-6xl sm:text-8xl font-black text-gray-900 leading-none tracking-tighter pl-4">
              {data.name.split(" ").map((word, i) => (
                <span key={i} className={`block ${i % 2 === 1 ? "pl-8 text-red-500" : ""}`}>
                  {word}
                </span>
              ))}
            </h1>
          </div>

          {data.title && (
            <div className="mt-4 inline-block bg-gray-900 text-yellow-400 px-4 py-2 font-mono text-sm font-bold rounded-xl">
              {data.title}
            </div>
          )}

          {data.tagline && (
            <p className="mt-5 text-2xl font-bold text-gray-700 max-w-sm">{data.tagline}</p>
          )}

          {data.bio && (
            <p className="mt-5 text-gray-600 leading-relaxed max-w-md">{data.bio}</p>
          )}

          <div className="flex flex-wrap gap-4 mt-6 text-sm text-gray-500">
            {data.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-red-400" />{data.location}</span>}
            {data.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 hover:text-red-500 transition"><Mail className="w-4 h-4 text-red-400" />{data.email}</a>}
          </div>
          <div className="mt-5">
            <SocialBar socials={data.socials} variant="default" />
          </div>
        </div>

        {/* Skills — big horizontal scroll */}
        {data.skills.length > 0 && (
          <div className="mb-14 -mx-6 px-6">
            <h2 className="font-black text-2xl text-gray-900 mb-4">
              <span className="bg-blue-400 text-white px-3 py-1 rounded-xl -rotate-1 inline-block">Skills</span>
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((s, i) => (
                <span
                  key={s}
                  className={`px-4 py-2 rounded-2xl font-bold text-sm border-2 border-gray-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.9)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition ${
                    i % 4 === 0 ? "bg-red-400 text-white" :
                    i % 4 === 1 ? "bg-yellow-300 text-gray-900" :
                    i % 4 === 2 ? "bg-blue-400 text-white" :
                    "bg-green-400 text-gray-900"
                  }`}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects — staggered layout */}
        {data.projects.length > 0 && (
          <div>
            <h2 className="font-black text-2xl text-gray-900 mb-6">
              <span className="bg-red-400 text-white px-3 py-1 rounded-xl rotate-1 inline-block">Work</span>
            </h2>
            <div className="grid gap-4">
              {data.projects.map((p, i) => (
                <div
                  key={i}
                  className={`p-5 rounded-2xl border-2 border-gray-900 shadow-[5px_5px_0px_0px_rgba(0,0,0,0.9)] ${
                    i % 3 === 0 ? "bg-white" :
                    i % 3 === 1 ? "bg-yellow-100" :
                    "bg-red-50"
                  } ${i % 2 === 1 ? "ml-4" : "mr-4"}`}
                >
                  <div className="flex items-start justify-between">
                    <h3 className="font-black text-gray-900 text-lg">{p.title}</h3>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  {p.description && <p className="text-gray-600 text-sm mt-1.5 leading-relaxed">{p.description}</p>}
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {p.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-gray-900 text-white font-mono">{t}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <ContentPreview socials={data.socials} variant="creative" />
      </div>
    </div>
  );
}
