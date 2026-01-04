"use client"

import { useState } from "react"

// Sample data
const competitors = [
  {
    id: 1,
    domain: "competitor1.co.ke",
    name: "SEO Agency Kenya",
    da: 45,
    dr: 42,
    organicTraffic: "32.5K",
    keywords: 892,
    backlinks: 2340,
    commonKeywords: 156,
    change: "+5%",
    changeType: "up",
  },
  {
    id: 2,
    domain: "digitalmarketers.ke",
    name: "Digital Marketers KE",
    da: 38,
    dr: 35,
    organicTraffic: "18.2K",
    keywords: 645,
    backlinks: 1250,
    commonKeywords: 98,
    change: "+12%",
    changeType: "up",
  },
  {
    id: 3,
    domain: "webagency.co.ke",
    name: "Web Agency Kenya",
    da: 52,
    dr: 48,
    organicTraffic: "45.8K",
    keywords: 1240,
    backlinks: 3890,
    commonKeywords: 234,
    change: "-3%",
    changeType: "down",
  },
  {
    id: 4,
    domain: "seoexperts.ke",
    name: "SEO Experts Kenya",
    da: 41,
    dr: 38,
    organicTraffic: "22.1K",
    keywords: 720,
    backlinks: 1680,
    commonKeywords: 112,
    change: "+8%",
    changeType: "up",
  },
]

const keywordGaps = [
  { keyword: "seo audit services", yourRank: null, comp1: 3, comp2: 5, comp3: 8, volume: 1200, difficulty: 32 },
  { keyword: "website redesign nairobi", yourRank: 45, comp1: 2, comp2: 4, comp3: 12, volume: 880, difficulty: 28 },
  { keyword: "ecommerce seo kenya", yourRank: null, comp1: 1, comp2: 3, comp3: 6, volume: 720, difficulty: 35 },
  { keyword: "google ads management", yourRank: 32, comp1: 5, comp2: 8, comp3: 15, volume: 1500, difficulty: 45 },
  { keyword: "social media marketing", yourRank: 28, comp1: 4, comp2: 2, comp3: 9, volume: 2400, difficulty: 52 },
]

const backlinkGaps = [
  { domain: "nation.co.ke", yourLinks: 0, comp1: 3, comp2: 5, comp3: 2, da: 78 },
  { domain: "standardmedia.co.ke", yourLinks: 1, comp1: 4, comp2: 6, comp3: 3, da: 72 },
  { domain: "businessdailyafrica.com", yourLinks: 0, comp1: 2, comp2: 4, comp3: 1, da: 68 },
  { domain: "capitalfm.co.ke", yourLinks: 2, comp1: 5, comp2: 3, comp3: 4, da: 65 },
]

const contentGaps = [
  { topic: "SEO Case Studies", yourContent: 2, competitorAvg: 8, opportunity: "high" },
  { topic: "Industry Reports", yourContent: 0, competitorAvg: 5, opportunity: "high" },
  { topic: "Video Tutorials", yourContent: 3, competitorAvg: 12, opportunity: "medium" },
  { topic: "Infographics", yourContent: 1, competitorAvg: 6, opportunity: "medium" },
]

export default function CompetitorsPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedCompetitors, setSelectedCompetitors] = useState([1, 2, 3])

  return (
    <div className="p-4 md:p-8 lg:p-10 bg-[#101922] min-h-full">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-8">
        {/* Background */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Competitor Analysis
            </h2>
            <p className="text-slate-400 text-base font-medium">
              Track competitors and find opportunities to outrank them
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-[#223c49] hover:bg-[#2e4e5e] text-white text-sm font-bold transition-colors border border-[#223c49]">
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>Export Report</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-colors shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span>Add Competitor</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-[#223c49] relative z-10">
          {[
            { id: "overview", label: "Overview", icon: "dashboard" },
            { id: "keywords", label: "Keyword Gap", icon: "key" },
            { id: "backlinks", label: "Backlink Gap", icon: "link" },
            { id: "content", label: "Content Gap", icon: "article" },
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

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6 relative z-10">
            {/* Your Site vs Competitors */}
            <div className="bg-gradient-to-br from-primary/20 to-[#182b34] rounded-xl border border-primary/20 p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-2xl">language</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Your Site: example.com</h3>
                  <p className="text-slate-400 text-sm">Compared against 4 competitors</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                  <p className="text-slate-400 text-xs uppercase mb-1">Domain Authority</p>
                  <p className="text-3xl font-black text-white">42</p>
                  <p className="text-yellow-400 text-xs mt-1">Rank #3 of 5</p>
                </div>
                <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                  <p className="text-slate-400 text-xs uppercase mb-1">Organic Traffic</p>
                  <p className="text-3xl font-black text-white">24.5K</p>
                  <p className="text-yellow-400 text-xs mt-1">Rank #2 of 5</p>
                </div>
                <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                  <p className="text-slate-400 text-xs uppercase mb-1">Keywords</p>
                  <p className="text-3xl font-black text-white">756</p>
                  <p className="text-yellow-400 text-xs mt-1">Rank #3 of 5</p>
                </div>
                <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                  <p className="text-slate-400 text-xs uppercase mb-1">Backlinks</p>
                  <p className="text-3xl font-black text-white">1,247</p>
                  <p className="text-red-400 text-xs mt-1">Rank #4 of 5</p>
                </div>
                <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                  <p className="text-slate-400 text-xs uppercase mb-1">Growth</p>
                  <p className="text-3xl font-black text-green-500">+18%</p>
                  <p className="text-green-400 text-xs mt-1">Rank #1 of 5</p>
                </div>
              </div>
            </div>

            {/* Competitors List */}
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#223c49] flex items-center justify-between">
                <h3 className="text-white font-bold">Tracked Competitors</h3>
                <span className="text-slate-400 text-sm">{competitors.length} competitors</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#223c49] bg-[#0d1a20]">
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-4">Competitor</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">DA</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Traffic</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Keywords</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Backlinks</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Common KWs</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Change</th>
                      <th className="text-right text-xs font-bold text-slate-400 uppercase px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {competitors.map((comp) => (
                      <tr key={comp.id} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-white font-medium">{comp.domain}</p>
                            <p className="text-slate-500 text-xs">{comp.name}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`inline-flex items-center justify-center w-10 h-6 rounded text-xs font-bold ${
                            comp.da >= 50 ? 'bg-green-500/20 text-green-500' :
                            comp.da >= 30 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-red-500/20 text-red-500'
                          }`}>
                            {comp.da}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="text-white font-medium">{comp.organicTraffic}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="text-slate-400">{comp.keywords.toLocaleString()}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="text-slate-400">{comp.backlinks.toLocaleString()}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="text-primary font-medium">{comp.commonKeywords}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`inline-flex items-center gap-0.5 text-sm font-bold ${
                            comp.changeType === 'up' ? 'text-green-500' : 'text-red-500'
                          }`}>
                            <span className="material-symbols-outlined text-sm">
                              {comp.changeType === 'up' ? 'trending_up' : 'trending_down'}
                            </span>
                            {comp.change}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button className="p-1.5 bg-[#223c49] hover:bg-[#2e4e5e] text-white rounded transition-colors">
                              <span className="material-symbols-outlined text-lg">visibility</span>
                            </button>
                            <button className="p-1.5 bg-[#223c49] hover:bg-[#2e4e5e] text-white rounded transition-colors">
                              <span className="material-symbols-outlined text-lg">compare</span>
                            </button>
                            <button className="p-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded transition-colors">
                              <span className="material-symbols-outlined text-lg">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Keyword Gap Tab */}
        {activeTab === "keywords" && (
          <div className="space-y-6 relative z-10">
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white font-bold">Keyword Gap Analysis</h3>
                  <p className="text-slate-400 text-sm">Keywords your competitors rank for but you don&apos;t</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-sm">Found:</span>
                  <span className="px-3 py-1 bg-primary/20 text-primary font-bold rounded-lg">156 opportunities</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#223c49]">
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-4 py-3">Keyword</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Your Rank</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Comp 1</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Comp 2</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Comp 3</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Volume</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">KD</th>
                      <th className="text-right text-xs font-bold text-slate-400 uppercase px-4 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {keywordGaps.map((gap, idx) => (
                      <tr key={idx} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
                        <td className="px-4 py-3">
                          <span className="text-white font-medium">{gap.keyword}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {gap.yourRank ? (
                            <span className="text-slate-400">{gap.yourRank}</span>
                          ) : (
                            <span className="text-red-400">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`${gap.comp1 <= 3 ? 'text-green-500 font-bold' : 'text-slate-400'}`}>{gap.comp1}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`${gap.comp2 <= 3 ? 'text-green-500 font-bold' : 'text-slate-400'}`}>{gap.comp2}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`${gap.comp3 <= 3 ? 'text-green-500 font-bold' : 'text-slate-400'}`}>{gap.comp3}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-white">{gap.volume.toLocaleString()}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                            gap.difficulty < 30 ? 'bg-green-500/20 text-green-500' :
                            gap.difficulty < 50 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-red-500/20 text-red-500'
                          }`}>
                            {gap.difficulty}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-lg transition-colors">
                            Track
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Backlink Gap Tab */}
        {activeTab === "backlinks" && (
          <div className="space-y-6 relative z-10">
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white font-bold">Backlink Gap Analysis</h3>
                  <p className="text-slate-400 text-sm">Sites linking to competitors but not to you</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-sm">Found:</span>
                  <span className="px-3 py-1 bg-primary/20 text-primary font-bold rounded-lg">89 opportunities</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#223c49]">
                      <th className="text-left text-xs font-bold text-slate-400 uppercase px-4 py-3">Referring Domain</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">DA</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Your Links</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Comp 1</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Comp 2</th>
                      <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-3">Comp 3</th>
                      <th className="text-right text-xs font-bold text-slate-400 uppercase px-4 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {backlinkGaps.map((gap, idx) => (
                      <tr key={idx} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
                        <td className="px-4 py-3">
                          <span className="text-primary font-medium">{gap.domain}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                            gap.da >= 70 ? 'bg-green-500/20 text-green-500' :
                            gap.da >= 50 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-slate-500/20 text-slate-400'
                          }`}>
                            {gap.da}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {gap.yourLinks > 0 ? (
                            <span className="text-green-500 font-bold">{gap.yourLinks}</span>
                          ) : (
                            <span className="text-red-400">0</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-slate-400">{gap.comp1}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-slate-400">{gap.comp2}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-slate-400">{gap.comp3}</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-lg transition-colors">
                            Outreach
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Content Gap Tab */}
        {activeTab === "content" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            {contentGaps.map((gap, idx) => (
              <div key={idx} className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-white font-bold">{gap.topic}</h4>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    gap.opportunity === 'high' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {gap.opportunity} opportunity
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-400 text-sm">Your Content</span>
                      <span className="text-white font-bold">{gap.yourContent}</span>
                    </div>
                    <div className="h-2 bg-[#223c49] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${(gap.yourContent / gap.competitorAvg) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-400 text-sm">Competitor Avg</span>
                      <span className="text-white font-bold">{gap.competitorAvg}</span>
                    </div>
                    <div className="h-2 bg-[#223c49] rounded-full overflow-hidden">
                      <div className="h-full bg-slate-500 rounded-full w-full"></div>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary font-bold rounded-lg transition-colors text-sm">
                  Create Content
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
