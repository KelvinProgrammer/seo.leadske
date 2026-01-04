"use client"

import Link from "next/link"

export default function Hero() {
  return (
    <section className="w-full py-20 lg:py-32 bg-[#101c22] relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-[#101c22] to-[#101c22] pointer-events-none"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,175,244,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,175,244,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>

      <div className="w-full relative z-10">
        <div className="flex flex-col gap-12">
          {/* Main Content - Two columns */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-center">
            {/* Left Content */}
            <div className="flex flex-col gap-6 px-6 md:px-12 lg:pl-16 xl:pl-24 lg:pr-10 py-8">
              <div className="flex flex-col gap-4 text-left">
                {/* Badge */}
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  <span className="material-symbols-outlined text-[16px]">rocket_launch</span>
                  <span>Complete SEO Command Center</span>
                </div>

                {/* Headline */}
                <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl lg:text-6xl xl:text-7xl">
                  Dominate Search Rankings in <span className="text-primary">Kenya & Beyond</span>
                </h1>

                {/* Description */}
                <p className="text-slate-400 text-lg lg:text-xl font-normal leading-relaxed max-w-[600px]">
                  The all-in-one SEO platform that handles keyword research, rank tracking, site audits, content strategy, backlinks, and competitor analysis — so you can focus on growing your business.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/signup"
                  className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary text-[#101c22] text-base font-bold transition-all hover:bg-primary/90 hover:scale-105 shadow-[0_0_20px_rgba(37,175,244,0.4)]"
                >
                  <span className="truncate">Start Free SEO Audit</span>
                </Link>
                <button className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-[#182b34] border border-[#223c49] text-white text-base font-bold transition-all hover:bg-[#223c49]">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">play_circle</span>
                    <span className="truncate">Watch Demo</span>
                  </span>
                </button>
              </div>

              {/* Trust Text */}
              <p className="text-xs text-slate-500 mt-2">No credit card required · 14-day free trial · Cancel anytime</p>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 pt-4 border-t border-[#223c49] mt-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-green-500">check_circle</span>
                  <span className="text-slate-400 text-sm">500+ Businesses Trust Us</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-green-500">check_circle</span>
                  <span className="text-slate-400 text-sm">10M+ Keywords Tracked</span>
                </div>
              </div>
            </div>

            {/* Right - Dashboard Preview */}
            <div className="w-full h-full relative group lg:pr-0">
              {/* Glow effect behind image */}
              <div className="absolute -inset-2 left-6 lg:left-0 bg-gradient-to-r from-primary to-emerald-600 rounded-l-xl lg:rounded-r-none blur-xl opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

              <div className="relative w-full ml-6 lg:ml-0 bg-[#182b34] aspect-video lg:aspect-auto lg:h-[520px] rounded-l-xl lg:rounded-r-none border border-[#223c49] lg:border-r-0 overflow-hidden shadow-2xl">
                {/* Dashboard Header */}
                <div className="bg-[#0d1a20] border-b border-[#223c49] px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    </div>
                    <span className="text-slate-500 text-xs font-mono">seo.leadske.pro/dashboard</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-green-500 text-xs font-bold">LIVE</span>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-4 space-y-4">
                  {/* SEO Score Card */}
                  <div className="flex gap-4">
                    <div className="flex-1 bg-[#0d1a20] rounded-lg p-4 border border-[#223c49]">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-slate-400 text-xs font-bold uppercase">SEO Health Score</span>
                        <span className="material-symbols-outlined text-primary text-sm">info</span>
                      </div>
                      <div className="flex items-end gap-3">
                        <span className="text-4xl font-black text-white">87</span>
                        <span className="text-green-500 text-sm font-bold mb-1 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">trending_up</span>
                          +12
                        </span>
                      </div>
                      <div className="mt-3 h-2 bg-[#223c49] rounded-full overflow-hidden">
                        <div className="h-full w-[87%] bg-gradient-to-r from-primary to-emerald-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex-1 bg-[#0d1a20] rounded-lg p-4 border border-[#223c49]">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-slate-400 text-xs font-bold uppercase">Organic Traffic</span>
                        <span className="material-symbols-outlined text-green-500 text-sm">trending_up</span>
                      </div>
                      <div className="flex items-end gap-2">
                        <span className="text-3xl font-black text-white">24.5K</span>
                        <span className="text-slate-400 text-xs mb-1">/month</span>
                      </div>
                      <div className="mt-2 flex gap-1">
                        {[40, 55, 45, 65, 70, 85, 80].map((h, i) => (
                          <div key={i} className="flex-1 bg-[#223c49] rounded-sm overflow-hidden h-8">
                            <div
                              className="w-full bg-primary/60 rounded-sm transition-all"
                              style={{ height: `${h}%`, marginTop: `${100-h}%` }}
                            ></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Keywords Table */}
                  <div className="bg-[#0d1a20] rounded-lg border border-[#223c49] overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#223c49] flex items-center justify-between">
                      <span className="text-white text-sm font-bold">Top Keywords</span>
                      <span className="text-primary text-xs">View All</span>
                    </div>
                    <div className="divide-y divide-[#223c49]">
                      {[
                        { keyword: "seo services kenya", position: 1, change: 2, volume: "2.4K" },
                        { keyword: "digital marketing nairobi", position: 3, change: 5, volume: "1.8K" },
                        { keyword: "website optimization", position: 5, change: -1, volume: "3.2K" },
                      ].map((item, i) => (
                        <div key={i} className="px-4 py-2.5 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
                              item.position <= 3 ? 'bg-green-500/20 text-green-500' : 'bg-[#223c49] text-slate-400'
                            }`}>
                              {item.position}
                            </span>
                            <span className="text-white text-sm">{item.keyword}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-slate-400 text-xs">{item.volume}</span>
                            <span className={`text-xs font-bold flex items-center gap-0.5 ${
                              item.change > 0 ? 'text-green-500' : 'text-red-500'
                            }`}>
                              <span className="material-symbols-outlined text-xs">
                                {item.change > 0 ? 'arrow_upward' : 'arrow_downward'}
                              </span>
                              {Math.abs(item.change)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Issues Summary */}
                  <div className="flex gap-3">
                    <div className="flex-1 bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-center gap-3">
                      <span className="material-symbols-outlined text-red-500">error</span>
                      <div>
                        <span className="text-white text-lg font-bold">3</span>
                        <span className="text-slate-400 text-xs ml-1">Critical</span>
                      </div>
                    </div>
                    <div className="flex-1 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 flex items-center gap-3">
                      <span className="material-symbols-outlined text-yellow-500">warning</span>
                      <div>
                        <span className="text-white text-lg font-bold">12</span>
                        <span className="text-slate-400 text-xs ml-1">Warnings</span>
                      </div>
                    </div>
                    <div className="flex-1 bg-green-500/10 border border-green-500/30 rounded-lg p-3 flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <div>
                        <span className="text-white text-lg font-bold">156</span>
                        <span className="text-slate-400 text-xs ml-1">Passed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
