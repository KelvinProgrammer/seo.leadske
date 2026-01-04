"use client"

import Link from "next/link"

export default function DashboardPreview() {
  return (
    <section className="w-full py-20 bg-[#101c22] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-[#101c22] to-[#101c22] pointer-events-none"></div>

      <div className="w-full relative z-10">
        <div className="flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col gap-4 text-center items-center px-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-2">
              <span className="material-symbols-outlined text-[16px]">visibility</span>
              <span>See It In Action</span>
            </div>
            <h2 className="text-white tracking-tight text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
              Your SEO Command Center <span className="text-primary">Awaits</span>
            </h2>
            <p className="text-slate-400 text-lg font-normal leading-normal max-w-[720px]">
              A clean, powerful dashboard designed to give you actionable insights — not just data.
            </p>
          </div>

          {/* Dashboard Preview */}
          <div className="w-full px-4 md:px-8 lg:px-16">
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary via-emerald-500 to-primary rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition duration-500"></div>

              {/* Dashboard Frame */}
              <div className="relative bg-[#0d1a20] rounded-2xl border border-[#223c49] overflow-hidden shadow-2xl">
                {/* Browser Header */}
                <div className="bg-[#182b34] border-b border-[#223c49] px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-[#0d1a20] rounded-lg border border-[#223c49]">
                      <span className="material-symbols-outlined text-primary text-sm">lock</span>
                      <span className="text-slate-400 text-xs font-mono">seo.leadske.pro/dashboard</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-green-500 text-xs font-bold hidden sm:inline">LIVE</span>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="flex">
                  {/* Sidebar */}
                  <div className="hidden md:flex w-56 bg-[#0d1a20] border-r border-[#223c49] flex-col py-4">
                    <div className="px-4 mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary text-lg">trending_up</span>
                        </div>
                        <span className="text-white font-bold text-sm">SEO.LeadsKe</span>
                      </div>
                    </div>
                    <nav className="space-y-1 px-2">
                      {[
                        { icon: "dashboard", label: "Overview", active: true },
                        { icon: "key", label: "Keywords" },
                        { icon: "troubleshoot", label: "Site Audit" },
                        { icon: "edit_note", label: "Content" },
                        { icon: "link", label: "Backlinks" },
                        { icon: "groups", label: "Competitors" },
                        { icon: "location_on", label: "Local SEO" },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
                            item.active
                              ? 'bg-primary/10 text-primary'
                              : 'text-slate-400 hover:bg-[#182b34] hover:text-white'
                          }`}
                        >
                          <span className="material-symbols-outlined text-lg">{item.icon}</span>
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                      ))}
                    </nav>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 p-4 lg:p-6 space-y-4 lg:space-y-6">
                    {/* Top Stats Row */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
                      {[
                        { label: "SEO Score", value: "87", suffix: "/100", icon: "speed", trend: "+12", color: "primary" },
                        { label: "Organic Traffic", value: "24.5K", icon: "trending_up", trend: "+18%", color: "green" },
                        { label: "Keywords Ranked", value: "342", icon: "key", trend: "+28", color: "primary" },
                        { label: "Backlinks", value: "1,247", icon: "link", trend: "+15", color: "emerald" },
                      ].map((stat, i) => (
                        <div key={i} className="bg-[#182b34] rounded-xl p-4 border border-[#223c49]">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-slate-400 text-xs font-bold uppercase">{stat.label}</span>
                            <span className={`material-symbols-outlined text-${stat.color}-500 text-sm`}>{stat.icon}</span>
                          </div>
                          <div className="flex items-end gap-1">
                            <span className="text-2xl lg:text-3xl font-black text-white">{stat.value}</span>
                            {stat.suffix && <span className="text-slate-500 text-sm mb-1">{stat.suffix}</span>}
                          </div>
                          <div className="mt-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-green-500 text-xs">arrow_upward</span>
                            <span className="text-green-500 text-xs font-bold">{stat.trend}</span>
                            <span className="text-slate-500 text-xs">vs last month</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Two Column Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                      {/* Keyword Rankings */}
                      <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
                        <div className="px-4 py-3 border-b border-[#223c49] flex items-center justify-between">
                          <span className="text-white text-sm font-bold">Top Keywords</span>
                          <span className="text-primary text-xs cursor-pointer hover:underline">View All</span>
                        </div>
                        <div className="divide-y divide-[#223c49]">
                          {[
                            { kw: "seo services kenya", pos: 1, change: 2 },
                            { kw: "digital marketing nairobi", pos: 3, change: 5 },
                            { kw: "website optimization", pos: 5, change: -1 },
                            { kw: "local seo kenya", pos: 8, change: 3 },
                          ].map((item, i) => (
                            <div key={i} className="px-4 py-2.5 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
                                  item.pos <= 3 ? 'bg-green-500/20 text-green-500' :
                                  item.pos <= 10 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-[#223c49] text-slate-400'
                                }`}>
                                  {item.pos}
                                </span>
                                <span className="text-white text-sm">{item.kw}</span>
                              </div>
                              <span className={`text-xs font-bold flex items-center gap-0.5 ${
                                item.change > 0 ? 'text-green-500' : 'text-red-500'
                              }`}>
                                <span className="material-symbols-outlined text-xs">
                                  {item.change > 0 ? 'arrow_upward' : 'arrow_downward'}
                                </span>
                                {Math.abs(item.change)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Issues */}
                      <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
                        <div className="px-4 py-3 border-b border-[#223c49] flex items-center justify-between">
                          <span className="text-white text-sm font-bold">Issues to Fix</span>
                          <span className="text-primary text-xs cursor-pointer hover:underline">Run Audit</span>
                        </div>
                        <div className="p-4 space-y-3">
                          {[
                            { type: "critical", icon: "error", label: "Missing meta descriptions", count: 3 },
                            { type: "warning", icon: "warning", label: "Slow page speed", count: 7 },
                            { type: "info", icon: "info", label: "Images without ALT", count: 12 },
                          ].map((item, i) => (
                            <div key={i} className={`p-3 rounded-lg flex items-center justify-between ${
                              item.type === 'critical' ? 'bg-red-500/10 border border-red-500/30' :
                              item.type === 'warning' ? 'bg-yellow-500/10 border border-yellow-500/30' :
                              'bg-blue-500/10 border border-blue-500/30'
                            }`}>
                              <div className="flex items-center gap-3">
                                <span className={`material-symbols-outlined ${
                                  item.type === 'critical' ? 'text-red-500' :
                                  item.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                                }`}>
                                  {item.icon}
                                </span>
                                <span className="text-white text-sm">{item.label}</span>
                              </div>
                              <span className="text-slate-400 text-sm font-bold">{item.count}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Traffic Chart Placeholder */}
                    <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4 lg:p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-white font-bold">Organic Traffic Trend</span>
                        <div className="flex gap-2">
                          {["7D", "30D", "90D"].map((period, i) => (
                            <button
                              key={i}
                              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                                i === 1 ? 'bg-primary text-[#101c22]' : 'text-slate-400 hover:bg-[#223c49]'
                              }`}
                            >
                              {period}
                            </button>
                          ))}
                        </div>
                      </div>
                      {/* Mini Chart */}
                      <div className="h-32 flex items-end gap-1">
                        {[35, 42, 38, 55, 48, 62, 58, 72, 65, 78, 82, 75, 88, 85, 92].map((h, i) => (
                          <div key={i} className="flex-1 bg-[#223c49] rounded-t-sm overflow-hidden">
                            <div
                              className="w-full bg-gradient-to-t from-primary to-primary/60 rounded-t-sm"
                              style={{ height: `${h}%` }}
                            ></div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-slate-500">
                        <span>Nov 1</span>
                        <span>Nov 15</span>
                        <span>Nov 30</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex justify-center px-6">
            <Link
              href="/signup"
              className="flex items-center gap-2 px-8 py-4 bg-primary text-[#101c22] font-bold rounded-xl hover:bg-primary/90 transition-all hover:scale-105 shadow-[0_0_30px_rgba(37,175,244,0.4)]"
            >
              <span>Start Your Free SEO Audit</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
