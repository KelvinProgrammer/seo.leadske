"use client"

const stats = [
  {
    number: "500+",
    label: "Businesses",
    description: "Trust our platform",
    icon: "apartment",
  },
  {
    number: "10M+",
    label: "Keywords",
    description: "Tracked daily",
    icon: "key",
  },
  {
    number: "50K+",
    label: "Pages Audited",
    description: "Per month",
    icon: "description",
  },
  {
    number: "98%",
    label: "Uptime",
    description: "Guaranteed SLA",
    icon: "verified",
  },
]

export default function Stats() {
  return (
    <section className="w-full py-16 bg-[#101c22]">
      <div className="w-full px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="relative group bg-[#182b34] border border-[#223c49] rounded-xl p-6 lg:p-8 text-center hover:border-primary/50 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#101c22] transition-colors">
                  <span className="material-symbols-outlined text-2xl">{stat.icon}</span>
                </div>
                <div className="text-3xl lg:text-4xl font-black text-white mb-1">{stat.number}</div>
                <div className="text-primary font-bold text-sm mb-1">{stat.label}</div>
                <div className="text-slate-500 text-xs">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
