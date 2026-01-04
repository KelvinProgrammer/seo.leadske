"use client"

import Link from "next/link"

const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "For small businesses & freelancers",
    cta: "Start Free Trial",
    features: [
      "1 website",
      "500 keyword tracking",
      "Weekly site audits",
      "Basic rank tracking",
      "Google Search Console integration",
      "Email reports",
    ],
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "For growing businesses & agencies",
    cta: "Start Free Trial",
    highlighted: true,
    features: [
      "5 websites",
      "5,000 keyword tracking",
      "Daily site audits",
      "Advanced rank tracking",
      "Competitor analysis (3 competitors)",
      "Backlink monitoring",
      "Content recommendations",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    description: "For agencies & large teams",
    cta: "Start Free Trial",
    features: [
      "Unlimited websites",
      "25,000 keyword tracking",
      "Real-time site audits",
      "Full competitor tracking (10+)",
      "Local SEO & map pack tracking",
      "White-label PDF reports",
      "API access",
      "Team collaboration (10 seats)",
      "Dedicated account manager",
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-20 bg-[#182b34]/30">
      <div className="w-full">
        <div className="flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col gap-4 text-center items-center px-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-2">
              <span className="material-symbols-outlined text-[16px]">payments</span>
              <span>Simple Pricing</span>
            </div>
            <h2 className="text-white tracking-tight text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
              Plans for Every <span className="text-primary">Growth Stage</span>
            </h2>
            <p className="text-slate-400 text-lg font-normal leading-normal max-w-[720px]">
              All plans include a 14-day free trial. No credit card required. Cancel anytime.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 lg:p-10 border border-[#223c49] transition-all ${
                  plan.highlighted
                    ? "bg-gradient-to-br from-primary to-[#1a8fd4] md:scale-105 z-10 md:-my-4"
                    : "bg-[#182b34]"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-white text-[#101c22] text-xs font-bold rounded-full shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-white"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? "text-white/80" : "text-slate-400"}`}>
                  {plan.description}
                </p>

                <div className="mb-6">
                  <span className={`text-5xl lg:text-6xl font-black ${plan.highlighted ? "text-white" : "text-white"}`}>
                    {plan.price}
                  </span>
                  <span className={`ml-2 ${plan.highlighted ? "text-white/80" : "text-slate-400"}`}>
                    {plan.period}
                  </span>
                </div>

                <Link
                  href="/signup"
                  className={`flex w-full items-center justify-center rounded-lg h-14 font-bold mb-8 transition-all ${
                    plan.highlighted
                      ? "bg-white text-[#101c22] hover:bg-white/90 shadow-lg"
                      : "bg-primary text-[#101c22] hover:bg-primary/90 shadow-[0_0_20px_rgba(37,175,244,0.3)]"
                  }`}
                >
                  {plan.cta}
                </Link>

                <div className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className={`flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-white" : "text-primary"
                      }`}>
                        <span className="material-symbols-outlined text-lg">check_circle</span>
                      </span>
                      <span className={`text-sm ${plan.highlighted ? "text-white/90" : "text-slate-400"}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Custom Enterprise */}
          <div className="mx-6 lg:mx-16 text-center p-10 lg:p-12 bg-[#182b34] border border-[#223c49] rounded-xl">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="material-symbols-outlined text-primary text-3xl">corporate_fare</span>
              <h3 className="text-2xl lg:text-3xl font-bold text-white">Need a Custom Solution?</h3>
            </div>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              For large agencies, enterprise clients, or custom integrations — let&apos;s build the perfect solution for your needs.
            </p>
            <button className="px-10 py-4 bg-white text-[#101c22] rounded-lg font-bold hover:bg-white/90 transition-all inline-flex items-center gap-2">
              <span className="material-symbols-outlined">calendar_today</span>
              Book a Demo
            </button>
          </div>

          {/* FAQ or Trust */}
          <div className="px-6 lg:px-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: "lock", title: "Secure & Private", desc: "Your data is encrypted and never shared with third parties." },
                { icon: "support_agent", title: "Expert Support", desc: "Our SEO experts are here to help you succeed." },
                { icon: "autorenew", title: "Cancel Anytime", desc: "No long-term contracts. Cancel with one click." },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
