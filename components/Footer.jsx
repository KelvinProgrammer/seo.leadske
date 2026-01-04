"use client"

import Link from "next/link"

const footerLinks = {
  product: [
    { label: "SEO Overview", href: "#features" },
    { label: "Keyword Research", href: "#features" },
    { label: "Site Audit", href: "#features" },
    { label: "Content Builder", href: "#features" },
    { label: "Backlink Analysis", href: "#features" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "SEO Guide", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Case Studies", href: "#" },
    { label: "API Reference", href: "#" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#" },
    { label: "Careers", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
}

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#223c49] bg-[#0d1a20]">
      {/* CTA Section */}
      <div className="w-full pt-16 pb-12 border-b border-[#223c49]">
        <div className="max-w-[800px] mx-auto flex flex-col items-center text-center px-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-4">
            <span className="material-symbols-outlined text-[16px]">rocket_launch</span>
            <span>Start for Free</span>
          </div>
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-black mb-6 tracking-tight">
            Ready to Dominate Search?
          </h2>
          <p className="text-slate-400 text-lg mb-8 max-w-xl">
            Join 500+ businesses already using SEO.LeadsKe.Pro to grow their organic traffic and outrank competitors.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <input
              className="flex-1 rounded-lg bg-[#182b34] border border-[#223c49] px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder-slate-600"
              placeholder="Enter your email address"
              type="email"
            />
            <button
              className="bg-primary hover:bg-primary/90 text-[#101c22] font-bold py-3 px-6 rounded-lg transition-colors shadow-[0_0_15px_rgba(37,175,244,0.3)] whitespace-nowrap"
              type="button"
            >
              Start Free Trial
            </button>
          </form>
          <p className="text-xs text-slate-500 mt-4">No credit card required. 14-day free trial.</p>
        </div>
      </div>

      {/* Links Section */}
      <div className="w-full py-12 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-lg">trending_up</span>
              </div>
              <span className="text-white font-bold">SEO.LeadsKe<span className="text-primary">.Pro</span></span>
            </Link>
            <p className="text-slate-500 text-sm mb-4">
              The complete SEO command center for businesses in Kenya and beyond.
            </p>
            <div className="flex gap-3">
              {["language", "mail", "smartphone"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-[#182b34] border border-[#223c49] flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/50 transition-all"
                >
                  <span className="material-symbols-outlined text-lg">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-slate-400 text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-slate-400 text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-slate-400 text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-slate-400 text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="w-full py-6 px-6 lg:px-16 border-t border-[#223c49]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} SEO.LeadsKe.Pro. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-slate-500 text-sm">Made with</span>
            <span className="material-symbols-outlined text-red-500 text-sm">favorite</span>
            <span className="text-slate-500 text-sm">in Kenya</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
