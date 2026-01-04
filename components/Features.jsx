"use client"

const features = [
  {
    id: "overview",
    title: "SEO Command Center",
    subtitle: "One-Glance SEO Health",
    description: "Your central hub for SEO intelligence. See your health score, traffic trends, Core Web Vitals, indexed pages, and issues — all in one view.",
    icon: "dashboard",
    color: "from-primary to-cyan-500",
    highlights: [
      "SEO Health Score (0-100)",
      "Core Web Vitals (LCP, CLS, INP)",
      "Organic Traffic Trends",
      "Google Search Console Integration",
      "Auto Weekly/Monthly Reports",
      "White-Label PDF Exports",
    ],
  },
  {
    id: "keywords",
    title: "Keyword Research & Rank Tracking",
    subtitle: "Know What to Rank For",
    description: "Discover high-value keywords, track your positions daily, and cluster keywords into pillar content strategies.",
    icon: "key",
    color: "from-emerald-500 to-teal-500",
    highlights: [
      "Keyword Discovery by Country/City",
      "SERP Difficulty Scores",
      "Search Volume & CPC Data",
      "Keyword Clustering (Pillar Strategy)",
      "Daily/Weekly Rank Tracking",
      "Intent Filters (Local, Transactional)",
    ],
  },
  {
    id: "audit",
    title: "On-Page SEO & Technical Audit",
    subtitle: "Fix What's Broken",
    description: "Deep-dive technical audits that catch every issue — from meta tags to mobile usability, with clear fix recommendations.",
    icon: "troubleshoot",
    color: "from-orange-500 to-red-500",
    highlights: [
      "Title & Meta Description Check",
      "H1-H6 Structure Analysis",
      "Broken Links Detection",
      "Image ALT Tag Audit",
      "Schema Markup Validation",
      "Mobile & Page Speed Issues",
    ],
  },
  {
    id: "content",
    title: "Content & Pillar Page Builder",
    subtitle: "Content Strategy Made Easy",
    description: "Plan your content with AI-powered outlines, pillar-cluster architecture, and automatic internal linking suggestions.",
    icon: "edit_note",
    color: "from-violet-500 to-purple-500",
    highlights: [
      "Pillar Page Planning",
      "Blog Cluster Organization",
      "Local SEO Pages (City-Based)",
      "AI Content Outlines",
      "Internal Link Suggestions",
      "WordPress/Next.js Integration",
    ],
  },
  {
    id: "backlinks",
    title: "Backlinks, Local SEO & Competitors",
    subtitle: "Authority & Visibility",
    description: "Monitor your backlink profile, dominate local search, and outmaneuver competitors with gap analysis.",
    icon: "link",
    color: "from-pink-500 to-rose-500",
    highlights: [
      "Backlink Profile Overview",
      "Toxic Link Detection",
      "Google Business Audit",
      "NAP Consistency Check",
      "Competitor Keyword Gap",
      "Backlink Gap Analysis",
    ],
  },
]

export default function Features() {
  return (
    <section id="features" className="w-full py-20 bg-[#182b34]/30">
      <div className="w-full">
        <div className="flex flex-col gap-16">
          {/* Header */}
          <div className="flex flex-col gap-4 text-center items-center px-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-2">
              <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              <span>All-In-One Platform</span>
            </div>
            <h2 className="text-white tracking-tight text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
              5 Powerful Modules, <span className="text-primary">One Platform</span>
            </h2>
            <p className="text-slate-400 text-lg font-normal leading-normal max-w-[720px]">
              Everything you need to dominate search rankings. No more switching between five different tools.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="w-full flex flex-col">
            {features.map((feature, idx) => (
              <div
                key={feature.id}
                className={`w-full border-t border-[#223c49] ${idx === features.length - 1 ? 'border-b' : ''}`}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Content Side */}
                  <div className={`p-8 lg:p-12 xl:p-16 flex flex-col justify-center ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                      <span className="material-symbols-outlined text-white text-2xl">{feature.icon}</span>
                    </div>
                    <span className="text-primary text-sm font-bold uppercase tracking-wider mb-2">{feature.subtitle}</span>
                    <h3 className="text-white text-2xl lg:text-3xl font-bold mb-4">{feature.title}</h3>
                    <p className="text-slate-400 text-base lg:text-lg mb-6 leading-relaxed">{feature.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {feature.highlights.map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                          <span className="text-slate-300 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual Side */}
                  <div className={`bg-[#0d1a20] p-8 lg:p-12 flex items-center justify-center ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="w-full max-w-md">
                      {/* Feature-specific mockup */}
                      {feature.id === "overview" && (
                        <div className="space-y-4">
                          <div className="bg-[#182b34] rounded-xl p-5 border border-[#223c49]">
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-slate-400 text-sm font-bold">SEO Score</span>
                              <span className="text-green-500 text-xs flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm">trending_up</span>+8
                              </span>
                            </div>
                            <div className="text-5xl font-black text-white mb-2">87<span className="text-2xl text-slate-500">/100</span></div>
                            <div className="h-3 bg-[#223c49] rounded-full overflow-hidden">
                              <div className="h-full w-[87%] bg-gradient-to-r from-primary to-emerald-500 rounded-full"></div>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            <div className="bg-[#182b34] rounded-lg p-3 border border-[#223c49] text-center">
                              <div className="text-lg font-bold text-white">2.1s</div>
                              <div className="text-[10px] text-slate-500">LCP</div>
                            </div>
                            <div className="bg-[#182b34] rounded-lg p-3 border border-[#223c49] text-center">
                              <div className="text-lg font-bold text-white">0.05</div>
                              <div className="text-[10px] text-slate-500">CLS</div>
                            </div>
                            <div className="bg-[#182b34] rounded-lg p-3 border border-[#223c49] text-center">
                              <div className="text-lg font-bold text-white">95ms</div>
                              <div className="text-[10px] text-slate-500">INP</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {feature.id === "keywords" && (
                        <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
                          <div className="px-4 py-3 border-b border-[#223c49] flex items-center justify-between">
                            <span className="text-white text-sm font-bold">Keyword Rankings</span>
                            <span className="text-xs text-primary">Kenya</span>
                          </div>
                          <div className="divide-y divide-[#223c49]">
                            {[
                              { kw: "seo agency nairobi", pos: 1, vol: "1.2K", diff: 32 },
                              { kw: "digital marketing kenya", pos: 3, vol: "2.8K", diff: 45 },
                              { kw: "website design nairobi", pos: 7, vol: "890", diff: 28 },
                              { kw: "social media marketing", pos: 12, vol: "3.1K", diff: 67 },
                            ].map((item, i) => (
                              <div key={i} className="px-4 py-3 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <span className={`w-6 h-6 rounded text-xs font-bold flex items-center justify-center ${
                                    item.pos <= 3 ? 'bg-green-500/20 text-green-500' :
                                    item.pos <= 10 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-[#223c49] text-slate-400'
                                  }`}>
                                    {item.pos}
                                  </span>
                                  <span className="text-white text-sm">{item.kw}</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs">
                                  <span className="text-slate-500">{item.vol}</span>
                                  <span className={`px-1.5 py-0.5 rounded ${
                                    item.diff < 40 ? 'bg-green-500/20 text-green-500' :
                                    item.diff < 60 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-red-500/20 text-red-500'
                                  }`}>
                                    {item.diff}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {feature.id === "audit" && (
                        <div className="space-y-4">
                          <div className="bg-[#182b34] rounded-xl p-5 border border-[#223c49]">
                            <div className="flex items-center gap-3 mb-4">
                              <span className="material-symbols-outlined text-primary">fact_check</span>
                              <span className="text-white font-bold">Technical Audit</span>
                            </div>
                            <div className="space-y-3">
                              {[
                                { label: "Critical Issues", count: 3, color: "red" },
                                { label: "Warnings", count: 12, color: "yellow" },
                                { label: "Passed Checks", count: 156, color: "green" },
                              ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <span className={`material-symbols-outlined text-${item.color}-500`}>
                                      {item.color === 'green' ? 'check_circle' : item.color === 'yellow' ? 'warning' : 'error'}
                                    </span>
                                    <span className="text-slate-400 text-sm">{item.label}</span>
                                  </div>
                                  <span className={`text-${item.color}-500 font-bold`}>{item.count}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-start gap-3">
                            <span className="material-symbols-outlined text-red-500">error</span>
                            <div>
                              <div className="text-white text-sm font-bold">Missing Meta Description</div>
                              <div className="text-slate-400 text-xs">/products/new-arrivals</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {feature.id === "content" && (
                        <div className="space-y-4">
                          <div className="bg-[#182b34] rounded-xl p-5 border border-[#223c49]">
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-white font-bold text-sm">Content Cluster</span>
                              <span className="text-primary text-xs">SEO Guide</span>
                            </div>
                            <div className="relative">
                              <div className="bg-gradient-to-br from-primary to-cyan-500 rounded-lg p-3 text-center mb-3">
                                <span className="text-white text-xs font-bold uppercase">Pillar Page</span>
                                <div className="text-white text-sm font-bold mt-1">Complete SEO Guide 2024</div>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {["Keyword Research", "On-Page SEO", "Technical SEO", "Link Building"].map((item, i) => (
                                  <div key={i} className="bg-[#223c49] rounded-lg p-2 text-center">
                                    <span className="text-slate-300 text-xs">{item}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="absolute top-16 left-1/2 w-px h-3 bg-primary/50 -translate-x-1/2"></div>
                            </div>
                          </div>
                        </div>
                      )}

                      {feature.id === "backlinks" && (
                        <div className="space-y-4">
                          <div className="bg-[#182b34] rounded-xl p-5 border border-[#223c49]">
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-white font-bold text-sm">Backlink Profile</span>
                              <span className="text-green-500 text-xs flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm">trending_up</span>+23
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-3 mb-4">
                              <div className="text-center">
                                <div className="text-2xl font-black text-white">1,247</div>
                                <div className="text-slate-500 text-xs">Total Backlinks</div>
                              </div>
                              <div className="text-center">
                                <div className="text-2xl font-black text-white">142</div>
                                <div className="text-slate-500 text-xs">Referring Domains</div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <div className="flex-1 bg-green-500/10 rounded-lg p-2 text-center">
                                <div className="text-green-500 font-bold">89%</div>
                                <div className="text-[10px] text-slate-500">Healthy</div>
                              </div>
                              <div className="flex-1 bg-red-500/10 rounded-lg p-2 text-center">
                                <div className="text-red-500 font-bold">11%</div>
                                <div className="text-[10px] text-slate-500">Toxic</div>
                              </div>
                            </div>
                          </div>
                          <div className="bg-[#182b34] rounded-lg p-3 border border-[#223c49] flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary">location_on</span>
                            <div>
                              <div className="text-white text-sm font-bold">Local Pack: Position #2</div>
                              <div className="text-slate-500 text-xs">"SEO Agency Nairobi"</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
