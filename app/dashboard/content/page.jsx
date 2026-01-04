"use client"

import { useState } from "react"

// Sample data
const pillarPages = [
  {
    id: 1,
    title: "Complete SEO Guide 2024",
    url: "/guides/seo-guide-2024",
    status: "published",
    wordCount: 4500,
    keywords: 12,
    clusters: 8,
    traffic: "2.4K",
    lastUpdated: "2 days ago",
  },
  {
    id: 2,
    title: "Digital Marketing Strategy",
    url: "/guides/digital-marketing",
    status: "published",
    wordCount: 3200,
    keywords: 8,
    clusters: 5,
    traffic: "1.8K",
    lastUpdated: "1 week ago",
  },
  {
    id: 3,
    title: "Local SEO for Businesses",
    url: "/guides/local-seo",
    status: "draft",
    wordCount: 2100,
    keywords: 6,
    clusters: 4,
    traffic: "0",
    lastUpdated: "3 days ago",
  },
]

const clusterArticles = [
  { id: 1, title: "Keyword Research Basics", pillar: "SEO Guide", status: "published", wordCount: 1200, internalLinks: 5 },
  { id: 2, title: "On-Page SEO Checklist", pillar: "SEO Guide", status: "published", wordCount: 1500, internalLinks: 7 },
  { id: 3, title: "Technical SEO Fundamentals", pillar: "SEO Guide", status: "published", wordCount: 1800, internalLinks: 6 },
  { id: 4, title: "Link Building Strategies", pillar: "SEO Guide", status: "draft", wordCount: 800, internalLinks: 2 },
  { id: 5, title: "Social Media for SEO", pillar: "Digital Marketing", status: "published", wordCount: 1100, internalLinks: 4 },
]

const localPages = [
  { city: "Nairobi", status: "published", url: "/locations/nairobi", traffic: "890" },
  { city: "Mombasa", status: "published", url: "/locations/mombasa", traffic: "450" },
  { city: "Kisumu", status: "draft", url: "/locations/kisumu", traffic: "0" },
  { city: "Nakuru", status: "planned", url: "/locations/nakuru", traffic: "0" },
]

const contentIdeas = [
  { keyword: "seo audit checklist", volume: "1.2K", difficulty: 28, type: "Guide" },
  { keyword: "backlink building 2024", volume: "890", difficulty: 42, type: "How-to" },
  { keyword: "google algorithm updates", volume: "2.1K", difficulty: 55, type: "News" },
]

export default function ContentPage() {
  const [activeTab, setActiveTab] = useState("pillars")
  const [showOutlineGenerator, setShowOutlineGenerator] = useState(false)

  return (
    <div className="p-4 md:p-8 lg:p-10 bg-[#101922] min-h-full">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-8">
        {/* Background */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Content & Pillar Page Builder
            </h2>
            <p className="text-slate-400 text-base font-medium">
              Plan your content strategy with pillar pages and topic clusters
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowOutlineGenerator(true)}
              className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-[#223c49] hover:bg-[#2e4e5e] text-white text-sm font-bold transition-colors border border-[#223c49]"
            >
              <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
              <span>AI Outline</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-colors shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span>New Content</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Pillar Pages</p>
            <p className="text-2xl font-black text-white">3</p>
            <p className="text-primary text-xs mt-1">2 published</p>
          </div>
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Cluster Articles</p>
            <p className="text-2xl font-black text-white">17</p>
            <p className="text-green-400 text-xs mt-1">+3 this week</p>
          </div>
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Local Pages</p>
            <p className="text-2xl font-black text-white">4</p>
            <p className="text-yellow-400 text-xs mt-1">1 draft</p>
          </div>
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] p-4">
            <p className="text-slate-400 text-xs font-medium mb-1">Total Words</p>
            <p className="text-2xl font-black text-white">24.5K</p>
            <p className="text-green-400 text-xs mt-1">High quality</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-[#223c49] relative z-10">
          {[
            { id: "pillars", label: "Pillar Pages", icon: "article" },
            { id: "clusters", label: "Topic Clusters", icon: "hub" },
            { id: "local", label: "Local Pages", icon: "location_on" },
            { id: "ideas", label: "Content Ideas", icon: "lightbulb" },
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

        {/* Pillar Pages */}
        {activeTab === "pillars" && (
          <div className="space-y-4 relative z-10">
            {pillarPages.map((page) => (
              <div key={page.id} className="bg-[#182b34] rounded-xl border border-[#223c49] p-6 hover:border-primary/50 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        page.status === 'published' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                      }`}>
                        {page.status}
                      </span>
                      <h3 className="text-white font-bold text-lg">{page.title}</h3>
                    </div>
                    <p className="text-primary text-sm mb-4">{page.url}</p>
                    <div className="flex flex-wrap gap-6">
                      <div>
                        <p className="text-slate-500 text-xs uppercase">Word Count</p>
                        <p className="text-white font-bold">{page.wordCount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs uppercase">Keywords</p>
                        <p className="text-white font-bold">{page.keywords}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs uppercase">Clusters</p>
                        <p className="text-white font-bold">{page.clusters}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs uppercase">Traffic</p>
                        <p className="text-white font-bold">{page.traffic}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs uppercase">Updated</p>
                        <p className="text-white font-bold">{page.lastUpdated}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 bg-[#223c49] hover:bg-[#2e4e5e] text-white rounded-lg transition-colors">
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button className="p-2 bg-[#223c49] hover:bg-[#2e4e5e] text-white rounded-lg transition-colors">
                      <span className="material-symbols-outlined">hub</span>
                    </button>
                    <button className="p-2 bg-[#223c49] hover:bg-[#2e4e5e] text-white rounded-lg transition-colors">
                      <span className="material-symbols-outlined">open_in_new</span>
                    </button>
                  </div>
                </div>

                {/* Cluster Preview */}
                <div className="mt-4 pt-4 border-t border-[#223c49]">
                  <p className="text-slate-400 text-xs uppercase mb-3">Supporting Cluster Articles</p>
                  <div className="flex flex-wrap gap-2">
                    {clusterArticles.filter(a => a.pillar === page.title.split(" ")[0] + " " + page.title.split(" ")[1]).slice(0, 4).map((article) => (
                      <span key={article.id} className="px-3 py-1.5 bg-[#0d1a20] border border-[#223c49] rounded-lg text-sm text-slate-300">
                        {article.title}
                      </span>
                    ))}
                    <button className="px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-lg text-sm text-primary hover:bg-primary/20 transition-colors">
                      + Add Article
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Add New Pillar */}
            <button className="w-full p-6 bg-[#182b34] rounded-xl border border-dashed border-[#223c49] hover:border-primary/50 transition-colors text-center group">
              <span className="material-symbols-outlined text-4xl text-slate-400 group-hover:text-primary transition-colors">add_circle</span>
              <p className="text-slate-400 group-hover:text-white transition-colors mt-2">Create New Pillar Page</p>
            </button>
          </div>
        )}

        {/* Clusters */}
        {activeTab === "clusters" && (
          <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden relative z-10">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#223c49] bg-[#0d1a20]">
                    <th className="text-left text-xs font-bold text-slate-400 uppercase px-6 py-4">Article Title</th>
                    <th className="text-left text-xs font-bold text-slate-400 uppercase px-4 py-4">Pillar Page</th>
                    <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Status</th>
                    <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Words</th>
                    <th className="text-center text-xs font-bold text-slate-400 uppercase px-4 py-4">Internal Links</th>
                    <th className="text-right text-xs font-bold text-slate-400 uppercase px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {clusterArticles.map((article) => (
                    <tr key={article.id} className="border-b border-[#223c49] last:border-b-0 hover:bg-[#1a3340] transition-colors">
                      <td className="px-6 py-4">
                        <span className="text-white font-medium">{article.title}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-primary text-sm">{article.pillar}</span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          article.status === 'published' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                        }`}>
                          {article.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="text-slate-400">{article.wordCount.toLocaleString()}</span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`font-bold ${article.internalLinks >= 5 ? 'text-green-500' : 'text-yellow-500'}`}>
                          {article.internalLinks}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-1.5 bg-[#223c49] hover:bg-[#2e4e5e] text-white rounded transition-colors">
                            <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                          <button className="p-1.5 bg-[#223c49] hover:bg-[#2e4e5e] text-white rounded transition-colors">
                            <span className="material-symbols-outlined text-lg">link</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Local Pages */}
        {activeTab === "local" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {localPages.map((page, idx) => (
              <div key={idx} className="bg-[#182b34] rounded-xl border border-[#223c49] p-5 hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">location_on</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{page.city}</h4>
                    <span className={`text-xs font-bold ${
                      page.status === 'published' ? 'text-green-500' :
                      page.status === 'draft' ? 'text-yellow-500' : 'text-slate-400'
                    }`}>
                      {page.status}
                    </span>
                  </div>
                </div>
                <p className="text-primary text-sm mb-3">{page.url}</p>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-sm">Traffic: <span className="text-white font-bold">{page.traffic}</span></span>
                  <button className="p-1.5 bg-[#223c49] hover:bg-[#2e4e5e] text-white rounded transition-colors">
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                </div>
              </div>
            ))}
            <button className="bg-[#182b34] rounded-xl border border-dashed border-[#223c49] p-5 hover:border-primary/50 transition-colors flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-3xl text-slate-400 mb-2">add_location</span>
              <span className="text-slate-400 text-sm">Add City Page</span>
            </button>
          </div>
        )}

        {/* Content Ideas */}
        {activeTab === "ideas" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            <div className="bg-[#182b34] rounded-xl border border-[#223c49] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#223c49]">
                <h3 className="text-white font-bold">AI-Suggested Topics</h3>
                <p className="text-slate-400 text-sm">Based on your keyword gaps</p>
              </div>
              <div className="divide-y divide-[#223c49]">
                {contentIdeas.map((idea, idx) => (
                  <div key={idx} className="px-6 py-4 flex items-center justify-between hover:bg-[#1a3340] transition-colors">
                    <div>
                      <p className="text-white font-medium">{idea.keyword}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-slate-400 text-xs">Vol: {idea.volume}</span>
                        <span className="text-slate-400 text-xs">KD: {idea.difficulty}</span>
                        <span className="px-2 py-0.5 bg-[#223c49] text-slate-300 text-xs rounded">{idea.type}</span>
                      </div>
                    </div>
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-bold rounded-lg transition-colors">
                      <span className="material-symbols-outlined text-lg">auto_awesome</span>
                      Generate
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-[#182b34] rounded-xl border border-primary/20 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-2xl">auto_awesome</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">AI Content Outline</h3>
                  <p className="text-slate-400 text-sm">Generate SEO-optimized outlines</p>
                </div>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter your target keyword..."
                  className="w-full bg-[#0d1a20] border border-[#223c49] rounded-xl px-4 py-3 text-white text-sm focus:border-primary/50 outline-none"
                />
                <button className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-colors">
                  Generate Outline
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
