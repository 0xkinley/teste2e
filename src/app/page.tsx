import Link from "next/link";
import { Sparkles, Palette, Share2, FileText } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 text-white overflow-hidden">
      {/* Background orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Hero */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur mb-8 text-sm text-indigo-300">
            <Sparkles className="w-4 h-4" />
            Your portfolio, your personality
          </div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter leading-none mb-6">
            Build a portfolio
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              that&apos;s actually you.
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-xl mx-auto leading-relaxed mb-10">
            Answer a few questions. Pick a vibe. Connect your socials — only the ones you want to share.
            We&apos;ll build a beautiful portfolio that reflects your personality.
          </p>
          <Link
            href="/create"
            className="inline-block px-10 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg shadow-2xl shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-transform"
          >
            Create my portfolio →
          </Link>
          <p className="text-gray-600 text-sm mt-4">Free · No account needed · Takes ~3 minutes</p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
          {[
            {
              icon: Palette,
              title: "6 Unique Themes",
              desc: "From Gen-Z Pop to Minimalist — each one feels completely different.",
              color: "text-pink-400",
            },
            {
              icon: Share2,
              title: "Connect Selectively",
              desc: "LinkedIn, GitHub, YouTube, Insta, TikTok — only add what you want to show.",
              color: "text-cyan-400",
            },
            {
              icon: FileText,
              title: "Resume Upload",
              desc: "Drop your resume and we auto-fill your skills and experience.",
              color: "text-yellow-400",
            },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur">
              <f.icon className={`w-6 h-6 ${f.color} mb-3`} />
              <h3 className="font-bold text-white mb-1">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Theme previews */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-white mb-2">Pick your style</h2>
          <p className="text-gray-500 text-sm">Six distinct personalities. All fully responsive.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { name: "Gen-Z Pop", bg: "bg-gradient-to-br from-pink-600 to-blue-600", text: "text-white" },
            { name: "Minimalist", bg: "bg-white", text: "text-gray-900" },
            { name: "Dark Mode", bg: "bg-gradient-to-br from-gray-950 to-purple-950", text: "text-white" },
            { name: "Retro Y2K", bg: "bg-gradient-to-br from-pink-200 to-cyan-200", text: "text-purple-900" },
            { name: "Professional", bg: "bg-gradient-to-br from-slate-800 to-slate-900", text: "text-white" },
            { name: "Creative Chaos", bg: "bg-gradient-to-br from-yellow-400 to-red-400", text: "text-white" },
          ].map((s) => (
            <div key={s.name} className={`h-20 rounded-2xl ${s.bg} flex items-center justify-center border border-white/10`}>
              <span className={`font-bold text-sm ${s.text}`}>{s.name}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/create"
            className="inline-block px-10 py-4 rounded-2xl bg-white text-gray-900 font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition-transform"
          >
            Start building →
          </Link>
        </div>
      </div>
    </main>
  );
}
