"use client"

import { useState } from "react"

// Sample data
const gbpStats = {
  score: 78,
  views: 12450,
  viewsChange: "+18%",
  searches: 3240,
  searchesChange: "+12%",
  actions: 856,
  actionsChange: "+24%",
  reviews: 47,
  avgRating: 4.6,
}

const napData = {
  consistent: 34,
  inconsistent: 8,
  missing: 12,
}

const citations = [
  { id: 1, source: "Google Business Profile", status: "verified", napMatch: true, da: 100, lastChecked: "Today" },
  { id: 2, source: "Yelp", status: "claimed", napMatch: true, da: 94, lastChecked: "Today" },
  { id: 3, source: "Facebook Business", status: "verified", napMatch: true, da: 96, lastChecked: "Today" },
  { id: 4, source: "Yellow Pages Kenya", status: "claimed", napMatch: false, da: 45, lastChecked: "2 days ago" },
  { id: 5, source: "Business List Kenya", status: "unclaimed", napMatch: false, da: 38, lastChecked: "3 days ago" },
  { id: 6, source: "Kenya Business Directory", status: "claimed", napMatch: true, da: 42, lastChecked: "1 week ago" },
  { id: 7, source: "Nairobi Pages", status: "unclaimed", napMatch: false, da: 28, lastChecked: "1 week ago" },
  { id: 8, source: "TripAdvisor", status: "verified", napMatch: true, da: 93, lastChecked: "Today" },
]

const mapPackRankings = [
  { id: 1, keyword: "seo services nairobi", position: 1, change: 0, volume: 320, competitors: ["SEO Kenya Ltd", "Digital Marketing KE"] },
  { id: 2, keyword: "digital marketing kenya", position: 2, change: 1, volume: 480, competitors: ["Web Agency Nairobi", "Marketing Pro KE"] },
  { id: 3, keyword: "web design nairobi", position: 3, change: -1, volume: 590, competitors: ["Design Hub Kenya", "Creative Web KE"] },
  { id: 4, keyword: "seo agency kenya", position: 1, change: 2, volume: 210, competitors: ["SEO Masters KE", "Rank Higher Kenya"] },
  { id: 5, keyword: "local seo services", position: 4, change: 0, volume: 140, competitors: ["Local SEO Pro", "Kenya SEO Experts"] },
]

const localKeywords = [
  { keyword: "near me", searches: 1240, opportunity: "high" },
  { keyword: "in nairobi", searches: 890, opportunity: "high" },
  { keyword: "kenya", searches: 2100, opportunity: "medium" },
  { keyword: "nairobi cbd", searches: 340, opportunity: "medium" },
  { keyword: "westlands", searches: 280, opportunity: "low" },
]

const gbpAuditItems = [
  { category: "Basic Info", items: [
    { name: "Business Name", status: "complete", tip: "Name matches your branding" },
    { name: "Address", status: "complete", tip: "Address is verified" },
    { name: "Phone Number", status: "complete", tip: "Phone number is correct" },
    { name: "Website URL", status: "complete", tip: "Website links correctly" },
    { name: "Business Hours", status: "complete", tip: "Hours are up to date" },
  ]},
  { category: "Media", items: [
    { name: "Logo", status: "complete", tip: "Logo uploaded" },
    { name: "Cover Photo", status: "complete", tip: "Cover photo set" },
    { name: "Business Photos", status: "warning", tip: "Add more photos (currently 5, recommend 10+)" },
    { name: "Videos", status: "missing", tip: "No videos uploaded" },
  ]},
  { category: "Engagement", items: [
    { name: "Business Description", status: "complete", tip: "Description is optimized" },
    { name: "Services Listed", status: "complete", tip: "12 services listed" },
    { name: "Products Listed", status: "warning", tip: "Only 3 products listed" },
    { name: "Posts (Last 7 days)", status: "missing", tip: "No recent posts" },
    { name: "Q&A Section", status: "warning", tip: "5 unanswered questions" },
  ]},
  { category: "Reviews", items: [
    { name: "Review Count", status: "complete", tip: "47 reviews" },
    { name: "Average Rating", status: "complete", tip: "4.6 stars" },
    { name: "Review Responses", status: "warning", tip: "3 reviews without response" },
    { name: "Recent Reviews", status: "complete", tip: "5 reviews in last 30 days" },
  ]},
]

const reviews = [
  { id: 1, author: "John M.", rating: 5, date: "2 days ago", text: "Excellent SEO services! Our rankings improved significantly within 3 months.", responded: true },
  { id: 2, author: "Sarah K.", rating: 5, date: "1 week ago", text: "Very professional team. They helped us rank #1 for our main keywords.", responded: true },
  { id: 3, author: "Peter W.", rating: 4, date: "2 weeks ago", text: "Good service overall. Would recommend for local businesses.", responded: false },
  { id: 4, author: "Grace N.", rating: 5, date: "3 weeks ago", text: "Amazing results! Our website traffic doubled after working with them.", responded: true },
]

export default function LocalSEOPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="p-4 md:p-8 lg:p-10 bg-[#101922] min-h-full">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-8">
        {/* Background */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Local SEO
            </h2>
            <p className="text-slate-400 text-base font-medium">
              Optimize your local presence and Google Business Profile
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-[#223c49] hover:bg-[#2e4e5e] text-white text-sm font-bold transition-colors border border-[#223c49]">
              <span className="material-symbols-outlined text-[20px]">sync</span>
              <span>Sync GBP</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-colors shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-[20px]">add_business</span>
              <span>Add Location</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 relative z-10">
          {[
            { id: "overview", label: "Overview", icon: "dashboard" },
            { id: "gbp-audit", label: "GBP Audit", icon: "fact_check" },
            { id: "citations", label: "Citations", icon: "format_list_bulleted" },
            { id: "map-pack", label: "Map Pack", icon: "map" },
            { id: "reviews", label: "Reviews", icon: "reviews" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-primary text-white"
                  : "bg-[#182b34] text-slate-400 hover:bg-[#223c49] hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined text-lg">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="relative z-10">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* GBP Score Card */}
              <div className="bg-gradient-to-br from-primary/20 to-[#182b34] rounded-xl border border-[#223c49] p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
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
                          strokeDasharray={`${gbpStats.score * 3.52} 352`}
                          className={gbpStats.score >= 80 ? "text-green-500" : gbpStats.score >= 60 ? "text-yellow-500" : "text-red-500"}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className={`text-4xl font-black ${gbpStats.score >= 80 ? "text-green-500" : gbpStats.score >= 60 ? "text-yellow-500" : "text-red-500"}`}>
                          {gbpStats.score}
                        </span>
                      </div>
                    </div>
                    <p className="text-white font-bold mt-2">GBP Health</p>
                    <p className="text-slate-400 text-xs">Last 30 days</p>
                  </div>

                  {/* Stats */}
                  <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-slate-400">visibility</span>
                        <span className="text-slate-400 text-xs font-bold uppercase">Views</span>
                      </div>
                      <p className="text-3xl font-black text-white">{gbpStats.views.toLocaleString()}</p>
                      <p className="text-green-500 text-sm font-bold mt-1">{gbpStats.viewsChange}</p>
                    </div>
                    <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-slate-400">search</span>
                        <span className="text-slate-400 text-xs font-bold uppercase">Searches</span>
                      </div>
                      <p className="text-3xl font-black text-white">{gbpStats.searches.toLocaleString()}</p>
                      <p className="text-green-500 text-sm font-bold mt-1">{gbpStats.searchesChange}</p>
                    </div>
                    <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-slate-400">touch_app</span>
                        <span className="text-slate-400 text-xs font-bold uppercase">Actions</span>
                      </div>
                      <p className="text-3xl font-black text-white">{gbpStats.actions}</p>
                      <p className="text-green-500 text-sm font-bold mt-1">{gbpStats.actionsChange}</p>
                    </div>
                    <div className="bg-[#0d1a20] rounded-xl p-4 border border-[#223c49]">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-yellow-500">star</span>
                        <span className="text-slate-400 text-xs font-bold uppercase">Rating</span>
                      </div>
                      <p className="text-3xl font-black text-white">{gbpStats.avgRating}</p>
                      <p className="text-slate-400 text-sm mt-1">{gbpStats.reviews} reviews</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* NAP Consistency & Local Keywords */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* NAP Consistency */}
                <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
                  <h3 className="text-white font-bold mb-4">NAP Consistency</h3>
                  <div className="flex items-center gap-8 mb-6">
                    <div className="relative w-32 h-32">
                      <svg className="w-32 h-32 transform -rotate-90">
                        <circle cx="64" cy="64" r="56" stroke="#223c49" strokeWidth="8" fill="none" />
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="#22c55e"
                          strokeWidth="8"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray={`${(napData.consistent / (napData.consistent + napData.inconsistent + napData.missing)) * 352} 352`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-black text-white">{Math.round((napData.consistent / (napData.consistent + napData.inconsistent + napData.missing)) * 100)}%</span>
                        <span className="text-slate-400 text-xs">Match</span>
                      </div>
                    </div>
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                          <span className="text-slate-400 text-sm">Consistent</span>
                        </div>
                        <span className="text-white font-bold">{napData.consistent}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                          <span className="text-slate-400 text-sm">Inconsistent</span>
                        </div>
                        <span className="text-white font-bold">{napData.inconsistent}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <span className="text-slate-400 text-sm">Missing</span>
                        </div>
                        <span className="text-white font-bold">{napData.missing}</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full py-2.5 bg-primary/10 hover:bg-primary/20 text-primary font-bold rounded-lg transition-colors text-sm">
                    Fix NAP Issues
                  </button>
                </div>

                {/* Local Keywords */}
                <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6">
                  <h3 className="text-white font-bold mb-4">Local Keyword Modifiers</h3>
                  <div className="space-y-3">
                    {localKeywords.map((kw, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-primary font-medium">"{kw.keyword}"</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                            kw.opportunity === "high" ? "bg-green-500/20 text-green-500" :
                            kw.opportunity === "medium" ? "bg-yellow-500/20 text-yellow-500" :
                            "bg-slate-500/20 text-slate-400"
                          }`}>
                            {kw.opportunity}
                          </span>
                        </div>
                        <span className="text-slate-400 text-sm">{kw.searches.toLocaleString()} searches</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className="bg-[#182b34] rounded-xl border border-[#223c49] p-4 hover:bg-[#1a3340] transition-colors text-left">
                  <span className="material-symbols-outlined text-primary text-2xl mb-2">post_add</span>
                  <p className="text-white font-bold text-sm">Create GBP Post</p>
                  <p className="text-slate-400 text-xs mt-1">Share updates with customers</p>
                </button>
                <button className="bg-[#182b34] rounded-xl border border-[#223c49] p-4 hover:bg-[#1a3340] transition-colors text-left">
                  <span className="material-symbols-outlined text-primary text-2xl mb-2">add_a_photo</span>
                  <p className="text-white font-bold text-sm">Add Photos</p>
                  <p className="text-slate-400 text-xs mt-1">Upload business photos</p>
                </button>
                <button className="bg-[#182b34] rounded-xl border border-[#223c49] p-4 hover:bg-[#1a3340] transition-colors text-left">
                  <span className="material-symbols-outlined text-primary text-2xl mb-2">rate_review</span>
                  <p className="text-white font-bold text-sm">Request Reviews</p>
                  <p className="text-slate-400 text-xs mt-1">Get more customer reviews</p>
                </button>
                <button className="bg-[#182b34] rounded-xl border border-[#223c49] p-4 hover:bg-[#1a3340] transition-colors text-left">
                  <span className="material-symbols-outlined text-primary text-2xl mb-2">edit_location_alt</span>
                  <p className="text-white font-bold text-sm">Edit Business Info</p>
                  <p className="text-slate-400 text-xs mt-1">Update your profile</p>
                </button>
              </div>
            </div>
          )}

          {/* GBP Audit Tab */}
          {activeTab === "gbp-audit" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {gbpAuditItems.map((section, idx) => (
                <div key={idx} className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#223c49] bg-[#0d1a20]">
                    <h4 className="text-white font-bold">{section.category}</h4>
                  </div>
                  <div className="p-4 space-y-3">
                    {section.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-3">
                        <span className={`material-symbols-outlined text-lg mt-0.5 ${
                          item.status === "complete" ? "text-green-500" :
                          item.status === "warning" ? "text-yellow-500" : "text-red-500"
                        }`}>
                          {item.status === "complete" ? "check_circle" :
                           item.status === "warning" ? "warning" : "cancel"}
                        </span>
                        <div className="flex-1">
                          <p className="text-white font-medium text-sm">{item.name}</p>
                          <p className="text-slate-400 text-xs mt-0.5">{item.tip}</p>
                        </div>
                        {item.status !== "complete" && (
                          <button className="px-2 py-1 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded transition-colors">
                            Fix
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Citations Tab */}
          {activeTab === "citations" && (
            <div className="space-y-6">
              {/* Citation Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
                  <p className="text-slate-400 text-xs font-medium mb-1">Total Citations</p>
                  <p className="text-2xl font-black text-white">{citations.length}</p>
                </div>
                <div className="bg-green-500/10 rounded-xl border border-green-500/30 p-4">
                  <p className="text-green-400 text-xs font-medium mb-1">Verified</p>
                  <p className="text-2xl font-black text-green-500">{citations.filter(c => c.status === "verified").length}</p>
                </div>
                <div className="bg-yellow-500/10 rounded-xl border border-yellow-500/30 p-4">
                  <p className="text-yellow-400 text-xs font-medium mb-1">NAP Mismatch</p>
                  <p className="text-2xl font-black text-yellow-500">{citations.filter(c => !c.napMatch).length}</p>
                </div>
                <div className="bg-red-500/10 rounded-xl border border-red-500/30 p-4">
                  <p className="text-red-400 text-xs font-medium mb-1">Unclaimed</p>
                  <p className="text-2xl font-black text-red-500">{citations.filter(c => c.status === "unclaimed").length}</p>
                </div>
              </div>

              {/* Citations Table */}
              <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#223c49] bg-[#0d1a20]">
                        <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-4">Source</th>
                        <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Status</th>
                        <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">NAP Match</th>
                        <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">DA</th>
                        <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Last Checked</th>
                        <th className="text-right text-xs font-bold text-slate-400 uppercase px-6 py-4">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {citations.map((citation) => (
                        <tr key={citation.id} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
                          <td className="px-6 py-4">
                            <span className="text-white font-medium">{citation.source}</span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                              citation.status === "verified" ? "bg-green-500/20 text-green-500" :
                              citation.status === "claimed" ? "bg-blue-500/20 text-blue-500" :
                              "bg-red-500/20 text-red-500"
                            }`}>
                              {citation.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`material-symbols-outlined ${citation.napMatch ? "text-green-500" : "text-red-500"}`}>
                              {citation.napMatch ? "check_circle" : "cancel"}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`inline-flex items-center justify-center w-10 h-6 rounded text-xs font-bold ${
                              citation.da >= 80 ? "bg-green-500/20 text-green-500" :
                              citation.da >= 50 ? "bg-yellow-500/20 text-yellow-500" :
                              "bg-slate-500/20 text-slate-400"
                            }`}>
                              {citation.da}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="text-slate-400 text-sm">{citation.lastChecked}</span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            {citation.status === "unclaimed" ? (
                              <button className="px-3 py-1 bg-primary hover:bg-primary/80 text-white text-xs font-bold rounded-lg transition-colors">
                                Claim
                              </button>
                            ) : !citation.napMatch ? (
                              <button className="px-3 py-1 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-500 text-xs font-bold rounded-lg transition-colors">
                                Fix NAP
                              </button>
                            ) : (
                              <button className="px-3 py-1 bg-[#223c49] hover:bg-[#2e4e5e] text-slate-400 text-xs font-bold rounded-lg transition-colors">
                                View
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add Citation CTA */}
              <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-white font-bold">Find More Citation Opportunities</h4>
                  <p className="text-slate-400 text-sm mt-1">Discover high-authority directories to list your business</p>
                </div>
                <button className="px-4 py-2.5 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-colors">
                  Find Citations
                </button>
              </div>
            </div>
          )}

          {/* Map Pack Tab */}
          {activeTab === "map-pack" && (
            <div className="space-y-6">
              {/* Map Pack Rankings Table */}
              <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#223c49]">
                  <h3 className="text-white font-bold">Map Pack Rankings</h3>
                  <p className="text-slate-400 text-sm mt-1">Your position in Google Maps local 3-pack</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#223c49] bg-[#0d1a20]">
                        <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-4">Keyword</th>
                        <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Position</th>
                        <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Change</th>
                        <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Volume</th>
                        <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-4">Competitors in Pack</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mapPackRankings.map((rank) => (
                        <tr key={rank.id} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
                          <td className="px-6 py-4">
                            <span className="text-white font-medium">{rank.keyword}</span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-black ${
                              rank.position <= 3 ? "bg-green-500/20 text-green-500" : "bg-slate-500/20 text-slate-400"
                            }`}>
                              {rank.position}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <div className="flex items-center justify-center gap-1">
                              {rank.change !== 0 && (
                                <span className={`material-symbols-outlined text-sm ${rank.change > 0 ? "text-green-500" : "text-red-500"}`}>
                                  {rank.change > 0 ? "arrow_upward" : "arrow_downward"}
                                </span>
                              )}
                              <span className={`font-bold ${
                                rank.change > 0 ? "text-green-500" : rank.change < 0 ? "text-red-500" : "text-slate-400"
                              }`}>
                                {rank.change === 0 ? "-" : Math.abs(rank.change)}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="text-slate-400">{rank.volume}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-2">
                              {rank.competitors.map((comp, idx) => (
                                <span key={idx} className="px-2 py-1 bg-[#223c49] text-slate-400 text-xs rounded">
                                  {comp}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Map Pack Tips */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-green-500">trending_up</span>
                    <span className="text-white font-bold text-sm">Ranking Up</span>
                  </div>
                  <p className="text-slate-400 text-sm">2 keywords improved this week</p>
                </div>
                <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-primary">emoji_events</span>
                    <span className="text-white font-bold text-sm">In Top 3</span>
                  </div>
                  <p className="text-slate-400 text-sm">4 out of 5 tracked keywords</p>
                </div>
                <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-yellow-500">lightbulb</span>
                    <span className="text-white font-bold text-sm">Opportunity</span>
                  </div>
                  <p className="text-slate-400 text-sm">12 keywords with potential</p>
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === "reviews" && (
            <div className="space-y-6">
              {/* Review Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4 text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className={`material-symbols-outlined text-lg ${star <= Math.round(gbpStats.avgRating) ? "text-yellow-500" : "text-slate-600"}`}>
                        star
                      </span>
                    ))}
                  </div>
                  <p className="text-3xl font-black text-white">{gbpStats.avgRating}</p>
                  <p className="text-slate-400 text-xs mt-1">Average Rating</p>
                </div>
                <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4 text-center">
                  <p className="text-3xl font-black text-white">{gbpStats.reviews}</p>
                  <p className="text-slate-400 text-xs mt-1">Total Reviews</p>
                </div>
                <div className="bg-green-500/10 rounded-xl border border-green-500/30 p-4 text-center">
                  <p className="text-3xl font-black text-green-500">{reviews.filter(r => r.responded).length}</p>
                  <p className="text-green-400 text-xs mt-1">Responded</p>
                </div>
                <div className="bg-yellow-500/10 rounded-xl border border-yellow-500/30 p-4 text-center">
                  <p className="text-3xl font-black text-yellow-500">{reviews.filter(r => !r.responded).length}</p>
                  <p className="text-yellow-400 text-xs mt-1">Needs Response</p>
                </div>
              </div>

              {/* Recent Reviews */}
              <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#223c49] flex items-center justify-between">
                  <h3 className="text-white font-bold">Recent Reviews</h3>
                  <button className="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-bold rounded-lg transition-colors">
                    Request Reviews
                  </button>
                </div>
                <div className="divide-y divide-[#223c49]">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-4 md:p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                              <span className="text-primary font-bold">{review.author.charAt(0)}</span>
                            </div>
                            <div>
                              <p className="text-white font-bold">{review.author}</p>
                              <div className="flex items-center gap-2">
                                <div className="flex">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <span key={star} className={`material-symbols-outlined text-sm ${star <= review.rating ? "text-yellow-500" : "text-slate-600"}`}>
                                      star
                                    </span>
                                  ))}
                                </div>
                                <span className="text-slate-400 text-xs">{review.date}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-slate-300 text-sm">{review.text}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          {review.responded ? (
                            <span className="px-2 py-1 bg-green-500/20 text-green-500 text-xs font-bold rounded">
                              Responded
                            </span>
                          ) : (
                            <button className="px-3 py-1.5 bg-primary hover:bg-primary/80 text-white text-xs font-bold rounded-lg transition-colors">
                              Respond
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review Generation Tips */}
              <div className="bg-gradient-to-r from-primary/20 to-[#182b34] rounded-xl border border-[#223c49] p-6">
                <h4 className="text-white font-bold mb-4">Tips to Get More Reviews</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">mail</span>
                    <div>
                      <p className="text-white font-medium text-sm">Email Requests</p>
                      <p className="text-slate-400 text-xs mt-1">Send follow-up emails after service completion</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">qr_code</span>
                    <div>
                      <p className="text-white font-medium text-sm">QR Codes</p>
                      <p className="text-slate-400 text-xs mt-1">Print QR codes for easy review access</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    <div>
                      <p className="text-white font-medium text-sm">Perfect Timing</p>
                      <p className="text-slate-400 text-xs mt-1">Ask for reviews when customers are happiest</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
