"use client"

const integrations = [
  { name: "Google Search Console", icon: "search" },
  { name: "Google Analytics", icon: "analytics" },
  { name: "WordPress", icon: "code" },
  { name: "Shopify", icon: "shopping_cart" },
  { name: "Next.js", icon: "terminal" },
]

export default function TrustedBy() {
  return (
    <section className="w-full border-y border-[#223c49] bg-[#182b34]/30 py-10">
      <div className="w-full flex flex-col items-center">
        <p className="text-slate-400 text-sm font-bold uppercase tracking-widest text-center mb-8">
          Integrates with your favorite tools
        </p>
        <div className="w-full flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 hover:opacity-100 transition-all duration-500 px-6">
          {integrations.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2 text-white font-bold text-lg"
            >
              <span className="material-symbols-outlined text-primary">{item.icon}</span>
              {item.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
