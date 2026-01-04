"use client"

import { useState } from "react"

// Sample data
const backlinkStats = {
  total: 1247,
  referring: 142,
  new: 23,
  lost: 5,
  healthy: 89,
  toxic: 11,
}

const backlinks = [
  { id: 1, source: "techcrunch.com", anchor: "best seo tools 2024", target: "/tools", da: 94, dr: 92, type: "dofollow", status: "new", date: "2 days ago" },
  { id: 2, source: "searchenginejournal.com", anchor: "seo guide kenya", target: "/guides/seo", da: 88, dr: 85, type: "dofollow", status: "active", date: "1 week ago" },
  { id: 3, source: "blog.hubspot.com", anchor: "click here", target: "/", da: 92, dr: 90, type: "dofollow", status: "active", date: "2 weeks ago" },
  { id: 4, source: "forbes.com", anchor: "digital marketing", target: "/services", da: 95, dr: 94, type: "nofollow", status: "active", date: "1 month ago" },
  { id: 5, source: "spammy-site.xyz", anchor: "cheap seo", target: "/", da: 5, dr: 2, type: "dofollow", status: "toxic", date: "3 weeks ago" },
  { id: 6, source: "medium.com", anchor: "seo tips", target: "/blog", da: 82, dr: 78, type: "nofollow", status: "active", date: "5 days ago" },
]

const anchorDistribution = [
  { type: "Branded", percentage: 35, count: 436 },
  { type: "Exact Match", percentage: 22, count: 274 },
  { type: "Partial Match", percentage: 18, count: 224 },
  { type: "Generic", percentage: 15, count: 187 },
  { type: "Naked URL", percentage: 10, count: 126 },
]

export default function BacklinksPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredBacklinks = backlinks.filter(bl => {
    const matchesSearch = bl.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bl.anchor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTab = activeTab === "all" ||
                      (activeTab === "new" && bl.status === "new") ||
                      (activeTab === "lost" && bl.status === "lost") ||
                      (activeTab === "toxic" && bl.status === "toxic")
    return matchesSearch && matchesTab
  })

  return (
    <div className="p-4 md:p-8 lg:p-10 bg-[#101922] min-h-full">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-8">
        {/* Background */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Backlink Analysis
            </h2>
            <p className="text-slate-400 text-base font-medium">
              Monitor your backlink profile and domain authority
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-[#223c49] hover:bg-[#2e4e5e] text-white text-sm font-bold transition-colors border border-[#223c49]">
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>Export</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm font-bold transition-colors border border-red-500/30">
              <span className="material-symbols-outlined text-[20px]">block</span>
              <span>Disavow Toxic</span>
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Total Backlinks</p>
            <p className="text-2xl font-black text-white">{backlinkStats.total.toLocaleString()}</p>
          </div>
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Referring Domains</p>
            <p className="text-2xl font-black text-white">{backlinkStats.referring}</p>
          </div>
          <div className="bg-green-500/10 rounded-xl border border-green-500/30 p-4">
            <p className="text-green-400 text-xs font-medium mb-1">New (30 days)</p>
            <p className="text-2xl font-black text-green-500">+{backlinkStats.new}</p>
          </div>
          <div className="bg-red-500/10 rounded-xl border border-red-500/30 p-4">
            <p className="text-red-400 text-xs font-medium mb-1">Lost (30 days)</p>
            <p className="text-2xl font-black text-red-500">-{backlinkStats.lost}</p>
          </div>
          <div className="bg-green-500/10 rounded-xl border border-green-500/30 p-4">
            <p className="text-green-400 text-xs font-medium mb-1">Healthy</p>
            <p className="text-2xl font-black text-green-500">{backlinkStats.healthy}%</p>
          </div>
          <div className="bg-red-500/10 rounded-xl border border-red-500/30 p-4">
            <p className="text-red-400 text-xs font-medium mb-1">Toxic</p>
            <p className="text-2xl font-black text-red-500">{backlinkStats.toxic}%</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 relative z-10">
          {/* Backlinks Table */}
          <div className="xl:col-span-2 space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-2 bg-[#182b34] border border-[#223c49] rounded-xl px-4 py-2.5 focus-within:border-primary/50 transition-colors">
                  <span className="material-symbols-outlined text-slate-500">search</span>
                  <input
                    type="text"
                    placeholder="Search backlinks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm text-white placeholder:text-slate-500 w-full"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                {[
                  { id: "all", label: "All" },
                  { id: "new", label: "New", color: "green" },
                  { id: "lost", label: "Lost", color: "red" },
                  { id: "toxic", label: "Toxic", color: "red" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                      activeTab === tab.id
                        ? "bg-primary text-white"
                        : "bg-[#182b34] text-slate-400 hover:bg-[#223c49]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#223c49] bg-[#0d1a20]">
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-4">Source</th>
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-4 py-4">Anchor</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">DA</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Type</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Status</th>
                      <th className="text-right text-xs font-bold text-slate-400 uppercase px-6 py-4">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBacklinks.map((bl) => (
                      <tr key={bl.id} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${bl.status === 'toxic' ? 'bg-red-500' : 'bg-green-500'}`}></div>
                            <span className="text-white font-medium">{bl.source}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-primary text-sm">{bl.anchor}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`inline-flex items-center justify-center w-10 h-6 rounded text-xs font-bold ${
                            bl.da >= 80 ? 'bg-green-500/20 text-green-500' :
                            bl.da >= 50 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-red-500/20 text-red-500'
                          }`}>
                            {bl.da}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            bl.type === 'dofollow' ? 'bg-green-500/20 text-green-500' : 'bg-slate-500/20 text-slate-400'
                          }`}>
                            {bl.type}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            bl.status === 'new' ? 'bg-primary/20 text-primary' :
                            bl.status === 'toxic' ? 'bg-red-500/20 text-red-500' :
                            bl.status === 'lost' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-slate-500/20 text-slate-400'
                          }`}>
                            {bl.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-slate-400 text-sm">{bl.date}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Anchor Text Distribution */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
              <h3 className="text-white font-bold mb-4">Anchor Text Distribution</h3>
              <div className="space-y-3">
                {anchorDistribution.map((anchor, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-400 text-sm">{anchor.type}</span>
                      <span className="text-white text-sm font-bold">{anchor.percentage}%</span>
                    </div>
                    <div className="h-2 bg-[#223c49] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${anchor.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Link Type Breakdown */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
              <h3 className="text-white font-bold mb-4">Link Types</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/30 text-center">
                  <p className="text-3xl font-black text-green-500">892</p>
                  <p className="text-green-400 text-xs mt-1">Dofollow</p>
                </div>
                <div className="bg-slate-500/10 rounded-xl p-4 border border-slate-500/30 text-center">
                  <p className="text-3xl font-black text-slate-400">355</p>
                  <p className="text-slate-500 text-xs mt-1">Nofollow</p>
                </div>
              </div>
            </div>

            {/* Top Referring Domains */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
              <h3 className="text-white font-bold mb-4">Top Referring Domains</h3>
              <div className="space-y-3">
                {[
                  { domain: "techcrunch.com", links: 12, da: 94 },
                  { domain: "forbes.com", links: 8, da: 95 },
                  { domain: "medium.com", links: 6, da: 82 },
                ].map((domain, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium text-sm">{domain.domain}</span>
                      <span className="text-xs px-1.5 py-0.5 bg-green-500/20 text-green-500 rounded">{domain.da}</span>
                    </div>
                    <span className="text-slate-400 text-sm">{domain.links} links</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
