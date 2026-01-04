"use client"

import { useState } from "react"

// Sample data
const keywords = [
  { id: 1, keyword: "seo services kenya", position: 1, prevPosition: 3, volume: 2400, difficulty: 32, cpc: 2.50, intent: "transactional", url: "/services/seo", trend: [3, 2, 2, 1, 1, 1, 1] },
  { id: 2, keyword: "digital marketing nairobi", position: 3, prevPosition: 8, volume: 1800, difficulty: 45, cpc: 3.20, intent: "transactional", url: "/services/digital-marketing", trend: [12, 10, 8, 6, 4, 3, 3] },
  { id: 3, keyword: "website optimization tips", position: 5, prevPosition: 4, volume: 3200, difficulty: 28, cpc: 1.80, intent: "informational", url: "/blog/optimization", trend: [6, 5, 4, 4, 5, 5, 5] },
  { id: 4, keyword: "local seo kenya", position: 8, prevPosition: 11, volume: 890, difficulty: 38, cpc: 2.10, intent: "local", url: "/services/local-seo", trend: [15, 13, 12, 10, 9, 8, 8] },
  { id: 5, keyword: "google ranking tips", position: 12, prevPosition: 19, volume: 1500, difficulty: 52, cpc: 1.50, intent: "informational", url: "/blog/ranking-tips", trend: [25, 22, 19, 17, 15, 13, 12] },
  { id: 6, keyword: "ecommerce seo nairobi", position: 15, prevPosition: 15, volume: 720, difficulty: 41, cpc: 4.00, intent: "transactional", url: "/services/ecommerce", trend: [15, 15, 15, 15, 15, 15, 15] },
  { id: 7, keyword: "content marketing kenya", position: 18, prevPosition: 22, volume: 980, difficulty: 35, cpc: 2.80, intent: "informational", url: "/services/content", trend: [28, 25, 23, 21, 19, 18, 18] },
  { id: 8, keyword: "social media marketing", position: 24, prevPosition: 20, volume: 4500, difficulty: 67, cpc: 3.50, intent: "transactional", url: "/services/social", trend: [18, 19, 20, 21, 22, 23, 24] },
]

const keywordSuggestions = [
  { keyword: "seo consultant nairobi", volume: 480, difficulty: 25, opportunity: "high" },
  { keyword: "affordable seo services kenya", volume: 320, difficulty: 18, opportunity: "high" },
  { keyword: "best seo company kenya", volume: 590, difficulty: 42, opportunity: "medium" },
  { keyword: "seo pricing kenya", volume: 210, difficulty: 15, opportunity: "high" },
]

const clusters = [
  { name: "SEO Services", keywords: 12, avgPosition: 4.2, pillar: "/services/seo" },
  { name: "Digital Marketing", keywords: 8, avgPosition: 8.5, pillar: "/services/digital-marketing" },
  { name: "Local SEO", keywords: 6, avgPosition: 12.3, pillar: "/services/local-seo" },
]

export default function KeywordsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedIntent, setSelectedIntent] = useState("all")
  const [selectedCountry, setSelectedCountry] = useState("KE")
  const [activeTab, setActiveTab] = useState("tracked")

  const filteredKeywords = keywords.filter(kw => {
    const matchesSearch = kw.keyword.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesIntent = selectedIntent === "all" || kw.intent === selectedIntent
    return matchesSearch && matchesIntent
  })

  const getPositionChange = (current, prev) => {
    const change = prev - current
    return { value: Math.abs(change), direction: change > 0 ? "up" : change < 0 ? "down" : "same" }
  }

  return (
    <div className="p-4 md:p-8 lg:p-10 bg-[#101922] min-h-full">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-8">
        {/* Background */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Keyword Research & Rank Tracking
            </h2>
            <p className="text-slate-400 text-base font-medium">
              Discover keywords and track your search rankings
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-[#223c49] hover:bg-[#2e4e5e] text-white text-sm font-bold transition-colors border border-[#223c49]">
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>Export</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-colors shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span>Add Keywords</span>
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Total Keywords</p>
            <p className="text-2xl font-black text-white">156</p>
            <p className="text-green-400 text-xs mt-1">+15 this week</p>
          </div>
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Top 3 Rankings</p>
            <p className="text-2xl font-black text-white">12</p>
            <p className="text-green-400 text-xs mt-1">+3 improved</p>
          </div>
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Top 10 Rankings</p>
            <p className="text-2xl font-black text-white">45</p>
            <p className="text-green-400 text-xs mt-1">+8 improved</p>
          </div>
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Est. Traffic</p>
            <p className="text-2xl font-black text-white">24.5K</p>
            <p className="text-green-400 text-xs mt-1">+18% growth</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-[#223c49] relative z-10">
          {[
            { id: "tracked", label: "Tracked Keywords", icon: "key" },
            { id: "discover", label: "Discover", icon: "search" },
            { id: "clusters", label: "Clusters", icon: "hub" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-bold transition-colors border-b-2 -mb-px ${
                activeTab === tab.id
                  ? "text-primary border-primary"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined text-lg">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "tracked" && (
          <>
            {/* Filters */}
            <div className="flex flex-wrap gap-4 relative z-10">
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-2 bg-[#182b34] border border-[#223c49] rounded-xl px-4 py-2.5 focus-within:border-primary/50 transition-colors">
                  <span className="material-symbols-outlined text-slate-500">search</span>
                  <input
                    type="text"
                    placeholder="Search keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm text-white placeholder:text-slate-500 w-full"
                  />
                </div>
              </div>

              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="bg-[#182b34] border border-[#223c49] rounded-xl px-4 py-2.5 text-white text-sm focus:border-primary/50 outline-none"
              >
                <option value="KE">Kenya</option>
                <option value="US">United States</option>
                <option value="GB">United Kingdom</option>
                <option value="AU">Australia</option>
              </select>

              <select
                value={selectedIntent}
                onChange={(e) => setSelectedIntent(e.target.value)}
                className="bg-[#182b34] border border-[#223c49] rounded-xl px-4 py-2.5 text-white text-sm focus:border-primary/50 outline-none"
              >
                <option value="all">All Intents</option>
                <option value="transactional">Transactional</option>
                <option value="informational">Informational</option>
                <option value="local">Local</option>
              </select>
            </div>

            {/* Keywords Table */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden relative z-10">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#223c49] bg-[#0d1a20]">
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-4">Keyword</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Position</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Change</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Trend</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Volume</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Difficulty</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">CPC</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Intent</th>
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-4">URL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredKeywords.map((kw) => {
                      const change = getPositionChange(kw.position, kw.prevPosition)
                      return (
                        <tr key={kw.id} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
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
                              change.direction === "up" ? 'text-green-500' : change.direction === "down" ? 'text-red-500' : 'text-slate-400'
                            }`}>
                              <span className="material-symbols-outlined text-sm">
                                {change.direction === "up" ? 'arrow_upward' : change.direction === "down" ? 'arrow_downward' : 'remove'}
                              </span>
                              {change.value}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-end gap-0.5 justify-center h-6">
                              {kw.trend.map((pos, i) => (
                                <div
                                  key={i}
                                  className={`w-1 rounded-t ${
                                    pos <= 3 ? 'bg-green-500' : pos <= 10 ? 'bg-yellow-500' : 'bg-slate-500'
                                  }`}
                                  style={{ height: `${Math.max(4, 24 - pos)}px` }}
                                ></div>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="text-white text-sm">{kw.volume.toLocaleString()}</span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`inline-flex items-center justify-center px-2 py-1 rounded text-xs font-bold ${
                              kw.difficulty < 30 ? 'bg-green-500/20 text-green-500' :
                              kw.difficulty < 50 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-red-500/20 text-red-500'
                            }`}>
                              {kw.difficulty}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="text-slate-400 text-sm">${kw.cpc.toFixed(2)}</span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${
                              kw.intent === 'transactional' ? 'bg-primary/20 text-primary' :
                              kw.intent === 'local' ? 'bg-purple-500/20 text-purple-500' : 'bg-slate-500/20 text-slate-400'
                            }`}>
                              {kw.intent}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-primary text-sm truncate max-w-[120px] block">{kw.url}</span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === "discover" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            {/* Keyword Discovery Tool */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
              <h3 className="text-white font-bold text-lg mb-4">Keyword Discovery</h3>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter a seed keyword..."
                    className="flex-1 bg-[#0d1a20] border border-[#223c49] rounded-xl px-4 py-3 text-white text-sm focus:border-primary/50 outline-none"
                  />
                  <button className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-colors">
                    Discover
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="text-slate-400 text-sm">Try:</span>
                  {["seo", "marketing", "website", "ecommerce"].map((term) => (
                    <button key={term} className="px-3 py-1 bg-[#223c49] text-slate-300 text-sm rounded-lg hover:bg-[#2e4e5e] transition-colors">
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#223c49]">
                <h3 className="text-white font-bold">Keyword Opportunities</h3>
                <p className="text-slate-400 text-sm">Low competition, high potential</p>
              </div>
              <div className="divide-y divide-[#223c49]">
                {keywordSuggestions.map((kw, idx) => (
                  <div key={idx} className="px-6 py-4 flex items-center justify-between hover:bg-[#1a3340] transition-colors">
                    <div>
                      <p className="text-white font-medium">{kw.keyword}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-slate-400 text-xs">Vol: {kw.volume}</span>
                        <span className="text-slate-400 text-xs">KD: {kw.difficulty}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        kw.opportunity === 'high' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                      }`}>
                        {kw.opportunity}
                      </span>
                      <button className="p-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors">
                        <span className="material-symbols-outlined text-lg">add</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "clusters" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {clusters.map((cluster, idx) => (
              <div key={idx} className="bg-[#182b34] rounded-xl border border-[#223c49] p-6 hover:border-primary/50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">hub</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{cluster.name}</h4>
                    <p className="text-slate-400 text-xs">{cluster.keywords} keywords</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-sm">Avg. Position</span>
                    <span className={`font-bold ${cluster.avgPosition <= 5 ? 'text-green-500' : cluster.avgPosition <= 15 ? 'text-yellow-500' : 'text-red-500'}`}>
                      {cluster.avgPosition}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-sm">Pillar Page</span>
                    <span className="text-primary text-sm">{cluster.pillar}</span>
                  </div>
                </div>
              </div>
            ))}
            <div className="bg-[#182b34] rounded-xl border border-dashed border-[#223c49] p-6 flex items-center justify-center hover:border-primary/50 transition-colors cursor-pointer">
              <div className="text-center">
                <span className="material-symbols-outlined text-slate-400 text-4xl mb-2">add_circle</span>
                <p className="text-slate-400 text-sm">Create New Cluster</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
