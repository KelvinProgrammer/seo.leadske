"use client"

import { useState } from "react"
import Link from "next/link"

// Sample data
const stats = [
  {
    label: "SEO Health Score",
    value: "87",
    suffix: "/100",
    icon: "speed",
    trend: "+12",
    trendType: "positive",
    color: "primary",
  },
  {
    label: "Organic Traffic",
    value: "24.5K",
    icon: "trending_up",
    trend: "+18%",
    trendType: "positive",
    color: "green",
  },
  {
    label: "Indexed Pages",
    value: "342",
    icon: "description",
    trend: "+28",
    trendType: "positive",
    color: "purple",
  },
  {
    label: "Keywords Ranked",
    value: "156",
    icon: "key",
    trend: "+15",
    trendType: "positive",
    color: "orange",
  },
]

const coreWebVitals = [
  { name: "LCP", value: "2.1s", status: "good", description: "Largest Contentful Paint" },
  { name: "CLS", value: "0.05", status: "good", description: "Cumulative Layout Shift" },
  { name: "INP", value: "95ms", status: "good", description: "Interaction to Next Paint" },
]

const topKeywords = [
  { keyword: "seo services kenya", position: 1, change: 2, volume: "2.4K", url: "/services/seo" },
  { keyword: "digital marketing nairobi", position: 3, change: 5, volume: "1.8K", url: "/services/digital-marketing" },
  { keyword: "website optimization", position: 5, change: -1, volume: "3.2K", url: "/guides/optimization" },
  { keyword: "local seo kenya", position: 8, change: 3, volume: "890", url: "/services/local-seo" },
  { keyword: "google ranking tips", position: 12, change: 7, volume: "1.5K", url: "/blog/ranking-tips" },
]

const issues = [
  { type: "critical", count: 3, label: "Critical Issues", icon: "error", items: ["Missing meta descriptions", "Broken internal links", "Slow page speed"] },
  { type: "warning", count: 12, label: "Warnings", icon: "warning", items: ["Missing ALT tags", "Thin content pages", "Duplicate titles"] },
  { type: "info", count: 28, label: "Opportunities", icon: "tips_and_updates", items: ["Add schema markup", "Improve internal linking", "Optimize images"] },
]

const recentActivity = [
  { icon: "check_circle", iconColor: "text-green-500", title: "Site audit completed", time: "10 min ago" },
  { icon: "trending_up", iconColor: "text-primary", title: "Keyword 'seo kenya' moved to #1", time: "2 hours ago" },
  { icon: "link", iconColor: "text-purple-500", title: "5 new backlinks detected", time: "5 hours ago" },
  { icon: "warning", iconColor: "text-yellow-500", title: "New crawl error detected", time: "1 day ago" },
]

const trafficData = [35, 42, 38, 55, 48, 62, 58, 72, 65, 78, 82, 75, 88, 85, 92]

export default function OverviewPage() {
  const [dateRange, setDateRange] = useState("30d")

  return (
    <div className="p-4 md:p-8 lg:p-10 bg-[#101922] min-h-full">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-8">
        {/* Background decorative element */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              SEO Command Center
            </h2>
            <p className="text-slate-400 text-base font-medium">
              One-glance SEO health for example.com
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-[#223c49] hover:bg-[#2e4e5e] text-white text-sm font-bold transition-colors border border-[#223c49]">
              <span className="material-symbols-outlined text-[20px]">cloud_sync</span>
              <span>Connect GSC</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-[#223c49] hover:bg-[#2e4e5e] text-white text-sm font-bold transition-colors border border-[#223c49]">
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>Export PDF</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-colors shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-[20px]">troubleshoot</span>
              <span>Run Full Audit</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {stats.map((stat) => {
            const colorClasses = {
              primary: "from-primary/20 to-[#182b34] border-primary/20",
              green: "from-green-500/20 to-[#182b34] border-green-500/20",
              purple: "from-purple-500/20 to-[#182b34] border-purple-500/20",
              orange: "from-orange-500/20 to-[#182b34] border-orange-500/20",
            }
            const iconColors = {
              primary: "text-primary",
              green: "text-green-500",
              purple: "text-purple-500",
              orange: "text-orange-500",
            }
            return (
              <div
                key={stat.label}
                className={`p-6 rounded-xl bg-gradient-to-br ${colorClasses[stat.color]} border shadow-sm flex flex-col gap-2 relative overflow-hidden`}
              >
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
                <div className="flex items-start justify-between relative z-10">
                  <p className="text-white/80 text-sm font-medium">{stat.label}</p>
                  <span className={`material-symbols-outlined ${iconColors[stat.color]}`}>{stat.icon}</span>
                </div>
                <div className="relative z-10">
                  <div className="flex items-end gap-1">
                    <p className="text-4xl font-black text-white">{stat.value}</p>
                    {stat.suffix && <span className="text-xl text-slate-400 mb-1">{stat.suffix}</span>}
                  </div>
                  {stat.trend && (
                    <p className={`text-xs mt-2 font-medium flex items-center gap-1 ${stat.trendType === "positive" ? "text-green-400" : "text-red-400"}`}>
                      <span className="material-symbols-outlined text-sm">
                        {stat.trendType === "positive" ? "arrow_upward" : "arrow_downward"}
                      </span>
                      {stat.trend} vs last month
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 relative z-10">
          {/* Left Column - 2 cols */}
          <div className="xl:col-span-2 flex flex-col gap-6">
            {/* Organic Traffic Chart */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-white font-bold text-lg">Organic Traffic Trend</h3>
                  <p className="text-slate-400 text-sm">Visitors from search engines</p>
                </div>
                <div className="flex gap-2">
                  {["7d", "30d", "90d"].map((period) => (
                    <button
                      key={period}
                      onClick={() => setDateRange(period)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        dateRange === period ? 'bg-primary text-white' : 'text-slate-400 hover:bg-[#223c49]'
                      }`}
                    >
                      {period.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              {/* Mini Chart */}
              <div className="h-40 flex items-end gap-1">
                {trafficData.map((h, i) => (
                  <div key={i} className="flex-1 bg-[#223c49] rounded-t-sm overflow-hidden group cursor-pointer relative">
                    <div
                      className="w-full bg-gradient-to-t from-primary to-primary/60 rounded-t-sm group-hover:from-primary/80 transition-all"
                      style={{ height: `${h}%` }}
                    ></div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-3 text-xs text-slate-500">
                <span>Nov 1</span>
                <span>Nov 8</span>
                <span>Nov 15</span>
                <span>Nov 22</span>
                <span>Nov 30</span>
              </div>
            </div>

            {/* Top Keywords Table */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#223c49] flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg">Top Keywords</h3>
                  <p className="text-slate-400 text-sm">Your best performing keywords</p>
                </div>
                <Link href="/dashboard/keywords" className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                  View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#223c49]">
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-3">Keyword</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Position</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Change</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Volume</th>
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-3">URL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topKeywords.map((kw, idx) => (
                      <tr key={idx} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
                        <td className="px-6 py-4">
                          <span className="text-white font-medium">{kw.keyword}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold ${
                            kw.position <= 3 ? 'bg-green-500/20 text-green-500' :
                            kw.position <= 10 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-[#223c49] text-slate-400'
                          }`}>
                            {kw.position}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`inline-flex items-center gap-0.5 text-sm font-bold ${
                            kw.change > 0 ? 'text-green-500' : kw.change < 0 ? 'text-red-500' : 'text-slate-400'
                          }`}>
                            <span className="material-symbols-outlined text-sm">
                              {kw.change > 0 ? 'arrow_upward' : kw.change < 0 ? 'arrow_downward' : 'remove'}
                            </span>
                            {Math.abs(kw.change)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="text-slate-400 text-sm">{kw.volume}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-primary text-sm truncate max-w-[150px] block">{kw.url}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Core Web Vitals */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-white font-bold text-lg">Core Web Vitals</h3>
                  <p className="text-slate-400 text-sm">Google's page experience metrics</p>
                </div>
                <span className="px-3 py-1 bg-green-500/20 text-green-500 text-xs font-bold rounded-full">All Passing</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {coreWebVitals.map((vital) => (
                  <div key={vital.name} className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400 text-xs font-bold uppercase">{vital.name}</span>
                      <span className={`w-3 h-3 rounded-full ${vital.status === 'good' ? 'bg-green-500' : vital.status === 'needs-improvement' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
                    </div>
                    <p className="text-3xl font-black text-white mb-1">{vital.value}</p>
                    <p className="text-slate-500 text-xs">{vital.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Issues Summary */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#223c49] flex items-center justify-between">
                <h3 className="text-white font-bold">Issues Summary</h3>
                <Link href="/dashboard/audit" className="text-primary text-xs font-bold hover:underline">View Audit</Link>
              </div>
              <div className="p-4 space-y-3">
                {issues.map((issue) => (
                  <div
                    key={issue.type}
                    className={`p-4 rounded-xl border cursor-pointer transition-all hover:scale-[1.02] ${
                      issue.type === 'critical' ? 'bg-red-500/10 border-red-500/30 hover:border-red-500/50' :
                      issue.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30 hover:border-yellow-500/50' :
                      'bg-blue-500/10 border-blue-500/30 hover:border-blue-500/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className={`material-symbols-outlined ${
                          issue.type === 'critical' ? 'text-red-500' :
                          issue.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                        }`}>
                          {issue.icon}
                        </span>
                        <span className="text-white font-bold">{issue.label}</span>
                      </div>
                      <span className={`text-2xl font-black ${
                        issue.type === 'critical' ? 'text-red-500' :
                        issue.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                      }`}>
                        {issue.count}
                      </span>
                    </div>
                    <div className="pl-9 space-y-1">
                      {issue.items.slice(0, 2).map((item, i) => (
                        <p key={i} className="text-slate-400 text-xs">{item}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden flex-1">
              <div className="px-6 py-4 border-b border-[#223c49] flex items-center justify-between">
                <h3 className="text-white font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">history</span>
                  Recent Activity
                </h3>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
              </div>
              <div className="p-4 space-y-0">
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className={`flex gap-3 pb-4 pl-4 relative ${idx !== recentActivity.length - 1 ? 'border-l-2 border-[#223c49]' : 'border-l-2 border-transparent'}`}>
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#182b34] border-2 border-[#223c49] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`material-symbols-outlined text-lg ${activity.iconColor}`}>{activity.icon}</span>
                        <span className="text-white text-sm font-medium">{activity.title}</span>
                      </div>
                      <span className="text-slate-500 text-xs">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Connect */}
            <div className="bg-gradient-to-br from-primary/20 to-[#182b34] rounded-xl border border-primary/20 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">cloud_sync</span>
                </div>
                <div>
                  <h4 className="text-white font-bold">Connect Google</h4>
                  <p className="text-slate-400 text-xs">Get real-time data</p>
                </div>
              </div>
              <div className="space-y-2">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors">
                  <span className="material-symbols-outlined text-lg">search</span>
                  Search Console
                </button>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors">
                  <span className="material-symbols-outlined text-lg">analytics</span>
                  Google Analytics
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
