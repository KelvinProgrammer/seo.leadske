"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { name: "SEO Overview", href: "/dashboard/overview", icon: "dashboard" },
  { name: "Keywords", href: "/dashboard/keywords", icon: "key" },
  { name: "Site Audit", href: "/dashboard/audit", icon: "troubleshoot" },
  { name: "Content", href: "/dashboard/content", icon: "edit_note" },
  { name: "Backlinks", href: "/dashboard/backlinks", icon: "link" },
  { name: "Competitors", href: "/dashboard/competitors", icon: "groups" },
  { name: "Local SEO", href: "/dashboard/local", icon: "location_on" },
  { name: "Reports", href: "/dashboard/reports", icon: "assessment" },
]

export default function DashboardSidebar({ open, onClose }) {
  const pathname = usePathname()

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-white text-xl">trending_up</span>
          </div>
          <div>
            <h1 className="text-base font-bold leading-none tracking-tight text-white">
              SEO.LeadsKe<span className="text-primary">.Pro</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">SEO Command Center</p>
          </div>
        </div>
        {/* Close button - mobile only */}
        <button
          onClick={onClose}
          className="lg:hidden p-2 hover:bg-[#223c49] rounded-lg transition-colors"
        >
          <span className="material-symbols-outlined text-slate-400">close</span>
        </button>
      </div>

      {/* Add Website Button */}
      <div className="px-4 mb-4">
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl text-sm font-bold transition-colors border border-primary/20">
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Add Website</span>
        </button>
      </div>

      {/* Website Selector */}
      <div className="px-4 mb-4">
        <div className="bg-[#182b34] border border-[#223c49] rounded-xl p-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-green-500 text-sm">language</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-bold truncate">example.com</p>
              <p className="text-slate-500 text-xs">Last scan: 2 hours ago</p>
            </div>
            <span className="material-symbols-outlined text-slate-400">unfold_more</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                isActive
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-slate-400 hover:bg-[#223c49] hover:text-white"
              }`}
            >
              <span className={`material-symbols-outlined text-xl ${isActive ? "text-primary" : ""}`}>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Upgrade Card - Responsive for different heights */}
      {/* Compact version for short screens */}
      <div className="hidden max-[500px]:block [@media(max-height:600px)]:block [@media(min-height:601px)]:hidden px-4 mb-4">
        <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-xl transition-colors">
          <span className="material-symbols-outlined text-sm">rocket_launch</span>
          <span>Upgrade to Pro</span>
        </button>
      </div>

      {/* Full version for taller screens */}
      <div className="max-[500px]:hidden [@media(max-height:600px)]:hidden p-4 mx-4 mb-4 rounded-xl bg-gradient-to-br from-primary/20 to-[#182b34] border border-primary/20">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-primary text-lg">rocket_launch</span>
          <span className="text-white text-sm font-bold">Upgrade to Pro</span>
        </div>
        <p className="text-slate-400 text-xs mb-3 [@media(max-height:700px)]:hidden">Unlock unlimited sites, advanced audits & white-label reports.</p>
        <button className="w-full py-2 bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-lg transition-colors">
          Upgrade Now
        </button>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#223c49]">
        <Link
          href="/dashboard/settings"
          onClick={onClose}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-[#223c49] hover:text-white transition-all font-medium ${
            pathname === "/dashboard/settings" ? "bg-primary/10 text-primary border border-primary/20" : ""
          }`}
        >
          <span className="material-symbols-outlined text-xl">settings</span>
          <span>Settings</span>
        </Link>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="w-64 hidden lg:flex flex-col border-r border-[#223c49] bg-[#101d23] shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 lg:hidden transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 flex flex-col bg-[#101d23] border-r border-[#223c49] z-50 lg:hidden transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>
    </>
  )
}
