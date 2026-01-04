"use client"

const steps = [
  {
    number: "1",
    title: "Connect Your Site",
    description: "Add your domain and connect Google Search Console & Analytics for complete visibility.",
    icon: "add_link",
  },
  {
    number: "2",
    title: "Get Full SEO Audit",
    description: "Our engine scans every page for technical issues, content gaps, and ranking opportunities.",
    icon: "troubleshoot",
    badge: "AI POWERED",
  },
  {
    number: "3",
    title: "Track & Dominate",
    description: "Monitor rankings, outperform competitors, and watch your organic traffic soar.",
    icon: "trending_up",
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-20 bg-[#101c22] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-[#101c22] to-[#101c22] pointer-events-none"></div>

      <div className="w-full relative z-10">
        <div className="flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col gap-4 text-center items-center px-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-2">
              <span className="material-symbols-outlined text-[16px]">bolt</span>
              <span>Quick Setup</span>
            </div>
            <h2 className="text-white tracking-tight text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
              From Zero to <span className="text-primary">SEO Hero</span> in Minutes
            </h2>
            <p className="text-slate-400 text-lg font-normal leading-normal max-w-[720px]">
              No complex setup. No technical knowledge required. Just connect and start optimizing.
            </p>
          </div>

          {/* Steps Grid - Full Width */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`relative p-8 lg:p-10 border border-[#223c49] bg-[#182b34] transition-all hover:bg-[#1a3340] ${
                  step.badge ? "md:scale-105 z-10 md:-my-4 bg-gradient-to-br from-primary/20 to-[#182b34]" : ""
                }`}
              >
                {step.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-primary text-[#101c22] text-xs font-bold rounded-full shadow-lg">
                      {step.badge}
                    </span>
                  </div>
                )}

                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                      {step.number}
                    </span>
                    <h3 className="text-white text-xl lg:text-2xl font-bold">{step.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm max-w-xs">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
