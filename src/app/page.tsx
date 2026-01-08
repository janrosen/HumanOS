import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="text-white font-semibold text-lg">HumanOS</span>
          </div>
          <Link
            href="/demo-mode"
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            Demo Mode
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Design for Every Body
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Digital Humans + Adaptive Furniture. A human-centered AI platform
            that transforms how we design, fit, and experience workplace seating.
          </p>
        </div>

        {/* Three Pillars */}
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-20">
          {[
            { label: "Digital Humans", desc: "Population-wide simulation" },
            { label: "AI Design Engine", desc: "Ergonomic optimization" },
            { label: "Adaptive Products", desc: "Personalized comfort" },
          ].map((pillar, i) => (
            <div
              key={pillar.label}
              className={`bg-slate-800/50 border border-slate-700/50 rounded-xl px-6 py-4 text-center animate-fade-in stagger-${i + 1}`}
              style={{ opacity: 0 }}
            >
              <div className="text-white font-medium">{pillar.label}</div>
              <div className="text-sm text-slate-500">{pillar.desc}</div>
            </div>
          ))}
        </div>

        {/* App Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Studio Card */}
          <Link
            href="/studio"
            className="group bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-blue-500/50 hover:bg-slate-800/80 transition-all duration-300 animate-fade-in stagger-3"
            style={{ opacity: 0 }}
          >
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
              <svg
                className="w-6 h-6 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              HumanOS Studio
            </h2>
            <p className="text-slate-400 mb-4">
              Designer & R&D prototype. Build and validate chair designs against
              diverse population cohorts with AI-powered ergonomics simulation.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Cohort Builder", "Simulation", "Coverage Score"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-slate-700/50 text-slate-300 px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center text-blue-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
              Launch Studio
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </Link>

          {/* Companion Card */}
          <Link
            href="/companion"
            className="group bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all duration-300 animate-fade-in stagger-4"
            style={{ opacity: 0 }}
          >
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
              <svg
                className="w-6 h-6 text-emerald-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              HumanOS Companion
            </h2>
            <p className="text-slate-400 mb-4">
              User-facing mobile experience. Create your Fit Profile, receive
              personalized wellness nudges, and optimize your workspace.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Fit Profile", "360° Health", "Privacy Controls"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-slate-700/50 text-slate-300 px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center text-emerald-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
              Launch Companion
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </Link>
        </div>

        {/* Footer info */}
        <div className="mt-20 text-center text-slate-500 text-sm">
          <p>MillerKnoll HumanOS Demo Suite</p>
          <p className="mt-1">Working prototype for strategic demonstration</p>
        </div>
      </main>
    </div>
  );
}
