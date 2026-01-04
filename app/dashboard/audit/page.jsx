"use client"

import { useState } from "react"

// Sample data
const auditSummary = {
  score: 72,
  pagesAudited: 342,
  lastAudit: "2 hours ago",
  criticalIssues: 8,
  warnings: 23,
  passed: 156,
}

const issues = [
  { id: 1, type: "critical", category: "Meta", title: "Missing meta descriptions", count: 12, description: "Pages without meta descriptions may not display well in search results", pages: ["/about", "/contact", "/products/item-1"] },
  { id: 2, type: "critical", category: "Links", title: "Broken internal links", count: 5, description: "Internal links pointing to non-existent pages", pages: ["/blog/old-post", "/services/removed"] },
  { id: 3, type: "critical", category: "Speed", title: "Slow page speed (>3s)", count: 3, description: "Pages taking more than 3 seconds to load", pages: ["/gallery", "/portfolio", "/case-studies"] },
  { id: 4, type: "warning", category: "Images", title: "Missing ALT attributes", count: 45, description: "Images without ALT text hurt accessibility and SEO", pages: ["/home", "/about", "/products"] },
  { id: 5, type: "warning", category: "Content", title: "Thin content pages", count: 8, description: "Pages with less than 300 words of content", pages: ["/tag/seo", "/tag/marketing"] },
  { id: 6, type: "warning", category: "Meta", title: "Duplicate title tags", count: 6, description: "Multiple pages sharing the same title tag", pages: ["/blog/post-1", "/blog/post-2"] },
  { id: 7, type: "warning", category: "Headers", title: "Missing H1 tags", count: 4, description: "Pages without a primary H1 heading", pages: ["/privacy", "/terms"] },
  { id: 8, type: "info", category: "Schema", title: "Missing schema markup", count: 28, description: "Add structured data to improve rich snippets", pages: ["/products/*", "/services/*"] },
  { id: 9, type: "info", category: "Links", title: "Internal linking opportunities", count: 15, description: "Pages that could benefit from more internal links", pages: ["/blog/*"] },
]

const categories = [
  { name: "All Issues", count: 43, icon: "list" },
  { name: "Meta Tags", count: 18, icon: "code" },
  { name: "Content", count: 8, icon: "article" },
  { name: "Links", count: 7, icon: "link" },
  { name: "Images", count: 5, icon: "image" },
  { name: "Speed", count: 3, icon: "speed" },
  { name: "Schema", count: 2, icon: "data_object" },
]

export default function AuditPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Issues")
  const [selectedType, setSelectedType] = useState("all")
  const [expandedIssue, setExpandedIssue] = useState(null)

  const filteredIssues = issues.filter(issue => {
    const matchesCategory = selectedCategory === "All Issues" || issue.category === selectedCategory.replace(" Tags", "").replace("ent", "ent")
    const matchesType = selectedType === "all" || issue.type === selectedType
    return matchesCategory && matchesType
  })

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-500"
    if (score >= 60) return "text-yellow-500"
    return "text-red-500"
  }

  const getScoreBg = (score) => {
    if (score >= 80) return "from-green-500/20"
    if (score >= 60) return "from-yellow-500/20"
    return "from-red-500/20"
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
              On-Page SEO & Technical Audit
            </h2>
            <p className="text-slate-400 text-base font-medium">
              Find and fix issues hurting your search rankings
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-[#223c49] hover:bg-[#2e4e5e] text-white text-sm font-bold transition-colors border border-[#223c49]">
              <span className="material-symbols-outlined text-[20px]">schedule</span>
              <span>Schedule Audit</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-colors shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-[20px]">troubleshoot</span>
              <span>Run New Audit</span>
            </button>
          </div>
        </div>

        {/* Audit Score Card */}
        <div className={`relative rounded-xl border border-[#223c49] overflow-hidden bg-gradient-to-br ${getScoreBg(auditSummary.score)} to-[#182b34] p-6 md:p-8 z-10`}>
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-8xl text-white">troubleshoot</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
            {/* Score */}
            <div className="md:col-span-1 flex flex-col items-center justify-center">
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="56" stroke="#223c49" strokeWidth="8" fill="none" />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${auditSummary.score * 3.52} 352`}
                    className={getScoreColor(auditSummary.score)}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-4xl font-black ${getScoreColor(auditSummary.score)}`}>{auditSummary.score}</span>
                </div>
              </div>
              <p className="text-white font-bold mt-2">SEO Score</p>
              <p className="text-slate-400 text-xs">Last audit: {auditSummary.lastAudit}</p>
            </div>

            {/* Stats */}
            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-slate-400">description</span>
                  <span className="text-slate-400 text-xs font-bold uppercase">Pages Audited</span>
                </div>
                <p className="text-3xl font-black text-white">{auditSummary.pagesAudited}</p>
              </div>
              <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-red-500">error</span>
                  <span className="text-red-400 text-xs font-bold uppercase">Critical</span>
                </div>
                <p className="text-3xl font-black text-red-500">{auditSummary.criticalIssues}</p>
              </div>
              <div className="bg-yellow-500/10 rounded-xl p-4 border border-yellow-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-yellow-500">warning</span>
                  <span className="text-yellow-400 text-xs font-bold uppercase">Warnings</span>
                </div>
                <p className="text-3xl font-black text-yellow-500">{auditSummary.warnings}</p>
              </div>
              <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-green-500">check_circle</span>
                  <span className="text-green-400 text-xs font-bold uppercase">Passed</span>
                </div>
                <p className="text-3xl font-black text-green-500">{auditSummary.passed}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden sticky top-4">
              <div className="px-4 py-3 border-b border-[#223c49]">
                <h4 className="text-white font-bold text-sm">Categories</h4>
              </div>
              <div className="p-2">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === cat.name
                        ? "bg-primary/10 text-primary"
                        : "text-slate-400 hover:bg-[#223c49] hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">{cat.icon}</span>
                      <span>{cat.name}</span>
                    </div>
                    <span className="text-xs bg-[#223c49] px-2 py-0.5 rounded">{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Issues List */}
          <div className="lg:col-span-3 space-y-4">
            {/* Filter Tabs */}
            <div className="flex gap-2">
              {[
                { id: "all", label: "All", count: issues.length },
                { id: "critical", label: "Critical", count: issues.filter(i => i.type === "critical").length, color: "red" },
                { id: "warning", label: "Warnings", count: issues.filter(i => i.type === "warning").length, color: "yellow" },
                { id: "info", label: "Info", count: issues.filter(i => i.type === "info").length, color: "blue" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedType(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                    selectedType === tab.id
                      ? "bg-primary text-white"
                      : "bg-[#182b34] text-slate-400 hover:bg-[#223c49]"
                  }`}
                >
                  {tab.label}
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    selectedType === tab.id ? "bg-white/20" : "bg-[#223c49]"
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Issues */}
            <div className="space-y-3">
              {filteredIssues.map((issue) => (
                <div
                  key={issue.id}
                  className={`bg-[#182b34] rounded-xl border overflow-hidden transition-all ${
                    issue.type === 'critical' ? 'border-red-500/30' :
                    issue.type === 'warning' ? 'border-yellow-500/30' : 'border-blue-500/30'
                  }`}
                >
                  <div
                    className="p-4 flex items-start gap-4 cursor-pointer hover:bg-[#1a3340] transition-colors"
                    onClick={() => setExpandedIssue(expandedIssue === issue.id ? null : issue.id)}
                  >
                    <span className={`material-symbols-outlined mt-0.5 ${
                      issue.type === 'critical' ? 'text-red-500' :
                      issue.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                    }`}>
                      {issue.type === 'critical' ? 'error' : issue.type === 'warning' ? 'warning' : 'info'}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="text-white font-bold">{issue.title}</h4>
                        <span className="px-2 py-0.5 bg-[#223c49] text-slate-400 text-xs rounded">{issue.category}</span>
                      </div>
                      <p className="text-slate-400 text-sm">{issue.description}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-lg font-black ${
                        issue.type === 'critical' ? 'text-red-500' :
                        issue.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                      }`}>
                        {issue.count}
                      </span>
                      <span className="material-symbols-outlined text-slate-400">
                        {expandedIssue === issue.id ? 'expand_less' : 'expand_more'}
                      </span>
                    </div>
                  </div>

                  {expandedIssue === issue.id && (
                    <div className="px-4 pb-4 pt-0 border-t border-[#223c49] mt-2">
                      <div className="pt-4">
                        <p className="text-slate-400 text-xs uppercase font-bold mb-2">Affected Pages</p>
                        <div className="space-y-2">
                          {issue.pages.map((page, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-[#0d1a20] rounded-lg px-3 py-2">
                              <span className="text-primary text-sm">{page}</span>
                              <button className="flex items-center gap-1 px-3 py-1 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-lg transition-colors">
                                <span className="material-symbols-outlined text-sm">build</span>
                                Fix Now
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
