"use client";
import { useState } from "react";
import { LogoWordmark } from "@/components/Logo";

// ─── Utilities ──────────────────────────────────────────────────────────────
const dead = (e: React.MouseEvent) => e.preventDefault();

function DeadLink({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <a href="#" onClick={dead} className={className} style={style}>
      {children}
    </a>
  );
}

// ─── Arrow icon (PIDEIN) ─────────────────────────────────────────────────────
function Arrow({ color = "#00B8D4" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12h14M13 5l7 7-7 7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Chevron Down ─────────────────────────────────────────────────────────────
function ChevronDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Placeholder tile (replaces hotlinked images) ────────────────────────────
function PlaceholderTile({ icon, gradient }: { icon: React.ReactNode; gradient: string }) {
  return (
    <div className={`w-full h-full flex items-center justify-center ${gradient}`}>
      <div className="text-white/90">{icon}</div>
    </div>
  );
}

// ─── Nav data ────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  {
    label: "Verticals",
    cols: [
      { heading: "Automotive", items: ["EV Components", "Battery Solutions", "Relays & Switches"] },
      { heading: "HVAC", items: ["Commercial Compressors", "Industrial Climate Control"] },
      { heading: "Infrastructure & ICT", items: ["Connectivity Components", "Smart Infrastructure"] },
      { heading: "Factory Automation", items: ["Controllers", "Sensing & Vision"] },
    ],
  },
  {
    label: "Solutions",
    cols: [
      { heading: "By Audience", items: ["OEMs", "System Integrators", "Manufacturing & Operations"] },
    ],
  },
  {
    label: "Insights",
    cols: [
      { heading: "Resources", items: ["Case Studies", "White Papers", "Webinars"] },
    ],
  },
  {
    label: "Company",
    cols: [
      { heading: "About", items: ["About PIDEIN", "Sustainability"] },
      { heading: "More", items: ["Careers", "Partners", "Contact Us"] },
    ],
  },
];

// ─── What We Do cards ────────────────────────────────────────────────────────
const VERTICALS = [
  {
    label: "Automotive",
    desc: "EV and automotive components engineered for next-generation mobility",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13M5 13h14M5 13v4a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h8v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="7.5" cy="16.5" r="1.2"/><circle cx="16.5" cy="16.5" r="1.2"/></svg>
    ),
  },
  {
    label: "HVAC",
    desc: "Heating, ventilation, and air-conditioning technologies for commercial and industrial scale",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2v20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1M2 12h20" strokeLinecap="round"/></svg>
    ),
  },
  {
    label: "Infrastructure & ICT",
    desc: "Connectivity and infrastructure solutions for resilient, scalable operations",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.2 4.2l2.8 2.8M17 17l2.8 2.8M2 12h4M18 12h4M4.2 19.8l2.8-2.8M17 7l2.8-2.8" strokeLinecap="round"/></svg>
    ),
  },
  {
    label: "Factory Automation",
    desc: "Controllers, sensing, and vision systems for manufacturing efficiency and productivity",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M7 12h2M7 15h2M15 12h2M15 15h2" strokeLinecap="round"/></svg>
    ),
  },
];

// ─── New Solutions carousel ──────────────────────────────────────────────────
const NEW_PRODUCTS = [
  {
    tag: "Featured Solution",
    title: "Factory Automation Controllers Built for Continuous Production-Line Duty",
    icon: (
      <svg width="88" height="88" viewBox="0 0 24 24" fill="none" stroke="#0041C0" strokeWidth="1.4"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M7 12h2M7 15h2M15 12h2M15 15h2" strokeLinecap="round"/></svg>
    ),
  },
  {
    tag: "Featured Solution",
    title: "EV Battery Pack Components Engineered for Energy Density and Durability",
    icon: (
      <svg width="88" height="88" viewBox="0 0 24 24" fill="none" stroke="#0041C0" strokeWidth="1.4"><rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 10v4" strokeLinecap="round"/><path d="M6 10v4M9 10v4" strokeLinecap="round"/></svg>
    ),
  },
];

// ─── Footer nav ──────────────────────────────────────────────────────────────
const FOOTER_COLS = [
  { heading: "Verticals", items: ["Automotive", "HVAC", "Infrastructure & ICT", "Factory Automation"] },
  { heading: "Solutions", items: ["OEMs", "System Integrators", "Manufacturing & Operations"] },
  { heading: "Company", items: ["About PIDEIN", "Sustainability", "Careers", "Partners"] },
  { heading: "Insights", items: ["Case Studies", "White Papers", "Webinars"] },
  { heading: "Contact", items: ["Contact Us", "Partner Enquiries", "Support"] },
];

// ════════════════════════════════════════════════════════════════════════════
export default function Home() {
  const [openNav, setOpenNav] = useState<string | null>(null);
  const [productIdx, setProductIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── 1. Announcement Banner ─────────────────────────────────────── */}
      <div
        className="flex items-center justify-center gap-2 py-2.5 px-4 text-[13px] font-medium text-white cursor-default select-none"
        style={{ background: "linear-gradient(263.47deg, #0041C0 0%, #002F6C 100%)" }}
      >
        <span>Explore PIDEIN&apos;s latest industrial automation insights &rarr;</span>
      </div>

      {/* ── 2. Navigation ──────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md"
        style={{ borderBottom: "1px solid #EBEBEB" }}
      >
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between h-[66px]">
          <div className="flex items-center gap-12">
            {/* Logo */}
            <div className="flex-shrink-0 cursor-default">
              <LogoWordmark className="text-[#10151C]" />
            </div>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((n) => {
                const hasDropdown = n.cols.length > 0;
                return (
                  <div
                    key={n.label}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setOpenNav(n.label)}
                    onMouseLeave={() => hasDropdown && setOpenNav(null)}
                  >
                    <button
                      className="flex items-center gap-1 px-4 py-2 text-[14px] font-medium text-gray-800 hover:text-[#0041C0] transition-colors rounded-lg"
                      onClick={() => {
                        if (hasDropdown) {
                          setOpenNav(openNav === n.label ? null : n.label);
                        }
                      }}
                    >
                      {n.label}
                      {hasDropdown && (
                        <span className={`transition-transform duration-200 ${openNav === n.label ? "rotate-180" : ""}`}>
                          <ChevronDown />
                        </span>
                      )}
                    </button>

                    {/* Mega dropdown */}
                    {hasDropdown && openNav === n.label && (
                      <div
                        className="absolute top-full left-0 mt-0 bg-white rounded-2xl shadow-2xl border border-gray-100 py-5 z-50"
                        style={{ minWidth: n.cols.length > 2 ? "640px" : "260px" }}
                        onMouseEnter={() => setOpenNav(n.label)}
                        onMouseLeave={() => setOpenNav(null)}
                      >
                        <div className={`px-5 grid gap-6 ${n.cols.length > 1 ? `grid-cols-${Math.min(n.cols.length, 4)}` : "grid-cols-1"}`}
                          style={{ gridTemplateColumns: n.cols.length > 1 ? `repeat(${Math.min(n.cols.length, 4)}, minmax(0, 1fr))` : "1fr" }}
                        >
                          {n.cols.map((col) => (
                            <div key={col.heading}>
                              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">{col.heading}</p>
                              {col.items.map((item) => (
                                <button
                                  key={item}
                                  onClick={() => { }}
                                  className="block w-full text-left px-0 py-1.5 text-[13px] text-gray-700 hover:text-[#0041C0] transition-colors"
                                >
                                  {item}
                                </button>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button className="flex w-9 h-9 items-center justify-center text-gray-500 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-50">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8" />
                <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden w-9 h-9 flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                <rect width="20" height="2" rx="1" fill="currentColor" />
                <rect y="6" width="20" height="2" rx="1" fill="currentColor" />
                <rect y="12" width="20" height="2" rx="1" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-5 max-h-[70vh] overflow-y-auto">
            {NAV_ITEMS.map((n) => {
              const isLinkOnly = n.cols.length === 0;
              return (
                <div key={n.label} className="mb-4">
                  {isLinkOnly ? (
                    <button
                      className="block w-full text-left py-1.5 text-sm font-bold text-gray-800 hover:text-[#0041C0]"
                      onClick={() => { }}
                    >
                      {n.label}
                    </button>
                  ) : (
                    <>
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">{n.label}</p>
                      {n.cols.flatMap((c) => c.items).map((item) => (
                        <button key={item} className="block w-full text-left py-1.5 text-[13px] text-gray-700 hover:text-[#0041C0]" onClick={() => { }}>
                          {item}
                        </button>
                      ))}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </header>

      {/* ── 3. Hero ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: "calc(100vh - 108px)", background: "linear-gradient(120deg, #001A3D 0%, #002F6C 55%, #0041C0 100%)" }}>
        {/* Content */}
        <div
          className="relative z-20 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-stretch justify-between gap-8 pb-14 pt-16 w-full"
          style={{ minHeight: "inherit" }}
        >
          {/* H1 */}
          <div className="flex-1 max-w-2xl lg:max-w-3xl lg:self-start lg:pt-8">
            <p className="text-[#00B8D4] font-bold text-[13px] uppercase tracking-widest mb-4">Panasonic Industry and Energy India</p>
            <h1
              className="text-white font-heading font-bold leading-[1.1] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 5.2vw, 4.8rem)" }}
            >
              Engineering Industrial Progress, Together
            </h1>
            <p className="text-white/70 mt-6 max-w-lg text-[15px] leading-relaxed">
              A technology-driven solutions partner across Automotive, HVAC, Infrastructure &amp; ICT, and Factory Automation — enabling industrial progress through innovation, reliability, and engineering excellence.
            </p>
          </div>

          {/* Two glass cards */}
          <div className="w-full lg:w-[420px] flex-shrink-0 flex flex-col gap-4 lg:self-end lg:pb-8">
            {/* Card 1 – Featured Vertical */}
            <div
              className="group flex items-start gap-5 rounded-2xl p-5 cursor-default transition-all duration-300"
              style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.18)" }}
            >
              <div className="flex-shrink-0 w-[72px] h-[72px] rounded-xl overflow-hidden bg-white/10 flex items-center justify-center text-white">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3" strokeLinecap="round"/></svg>
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div>
                  <p className="text-white/60 text-[10px] font-bold uppercase tracking-wider mb-1">Factory Automation</p>
                  <p className="text-white font-bold text-[14px] leading-snug">Controllers &amp; sensing systems for manufacturing efficiency</p>
                </div>
                <div className="text-white/60 group-hover:text-white transition-colors mt-3">
                  <Arrow color="currentColor" />
                </div>
              </div>
            </div>

            {/* Card 2 – Featured Vertical */}
            <div
              className="group flex items-start gap-5 rounded-2xl p-5 cursor-default transition-all duration-300"
              style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.18)" }}
            >
              <div className="flex-shrink-0 w-[72px] h-[72px] rounded-xl overflow-hidden bg-white/10 flex items-center justify-center text-white">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13M5 13h14" strokeLinecap="round" strokeLinejoin="round"/><circle cx="7.5" cy="16.5" r="1.2"/><circle cx="16.5" cy="16.5" r="1.2"/></svg>
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div>
                  <p className="text-white/60 text-[10px] font-bold uppercase tracking-wider mb-1">Automotive</p>
                  <p className="text-white font-bold text-[14px] leading-snug">EV and automotive components for next-generation mobility</p>
                </div>
                <div className="text-white/60 group-hover:text-white transition-colors mt-3">
                  <Arrow color="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. What We Do ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 mb-16 items-start">
            <h2 className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest pt-1">What we do</h2>
            <p className="text-[1.6rem] md:text-[1.85rem] font-heading font-bold text-gray-900 leading-[1.25]">
              We deliver advanced technology, components, and integrated solutions across four industrial verticals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VERTICALS.map((s) => (
              <div key={s.label} className="group rounded-2xl overflow-hidden border border-gray-100 cursor-default">
                <div className="h-40 overflow-hidden bg-[#F3F5F8] flex items-center justify-center text-[#0041C0] group-hover:scale-105 transition-transform duration-500">
                  {s.icon}
                </div>
                <div className="p-6">
                  <h3 className="text-[1.05rem] font-heading font-bold text-gray-900 mb-2">{s.label}</h3>
                  <p className="text-gray-500 text-[13px] leading-relaxed mb-5">{s.desc}</p>
                  <div className="flex items-center gap-1.5 text-[#0041C0] text-[13px] font-semibold">
                    <span>See solutions</span>
                    <Arrow color="#0041C0" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Featured — dark blue section ──────────────────────────── */}
      <section className="py-20" style={{ background: "linear-gradient(85.14deg, #002F6C 0%, #001A3D 100%)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Whitepaper card */}
            <div>
              <p className="text-white/50 text-[11px] font-bold uppercase tracking-widest mb-4">White Paper</p>
              <h2 className="text-white font-heading font-bold text-[1.6rem] leading-snug mb-8 max-w-lg">
                Driving Manufacturing Efficiency With Integrated Factory Automation Systems
              </h2>
              <div className="rounded-2xl overflow-hidden mb-8 max-w-[400px] h-[220px] bg-white/10 flex items-center justify-center">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#00B8D4" strokeWidth="1.3"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3" strokeLinecap="round"/></svg>
              </div>
              <button
                className="inline-flex items-center gap-3 rounded-xl px-6 py-3 text-[13px] font-semibold text-white cursor-default"
                style={{ border: "1px solid rgba(255,255,255,0.28)" }}
                onClick={() => { }}
              >
                See white paper
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#00B8D4]">
                  <Arrow color="#001A3D" />
                </span>
              </button>
            </div>

            {/* Insights */}
            <div className="flex flex-col pt-4">
              {[
                { tag: "Insight", title: "How EV Battery Pack Design Is Evolving for Indian Operating Conditions" },
                { tag: "Insight", title: "What Reliable HVAC Infrastructure Means for Modern Manufacturing Facilities" },
              ].map((a, i) => (
                <div
                  key={i}
                  className="cursor-default"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: "2rem", marginTop: i > 0 ? "0" : "0" }}
                >
                  <p className="text-white/45 text-[11px] font-bold uppercase tracking-widest mb-3">{a.tag}</p>
                  <h3 className="text-white font-heading font-bold text-[1.05rem] leading-snug mb-4">{a.title}</h3>
                  <div className="text-white/40 origin-left"><Arrow color="rgba(255,255,255,0.5)" /></div>
                  <div style={{ height: "2rem" }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Trusted across industries ──────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 items-start">
            <h2 className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest pt-1">Trusted across industries</h2>
            <div>
              <p className="text-[1.6rem] md:text-[1.85rem] font-heading font-bold text-gray-900 leading-[1.25] mb-7">
                We work with OEMs, system integrators, and manufacturing teams to deliver solutions that scale
              </p>
              <button
                className="inline-flex items-center gap-3 rounded-xl px-6 py-3 text-[13px] font-semibold text-gray-900 cursor-default"
                style={{ border: "1px solid #D0D0D0" }}
                onClick={() => { }}
              >
                Learn about partnering with PIDEIN
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#00B8D4]">
                  <Arrow color="#ffffff" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Featured Solutions carousel ────────────────────────────── */}
      <section className="bg-[#F3F5F8] overflow-hidden">
        {/* Slides */}
        <div className="max-w-7xl mx-auto px-6">
          {NEW_PRODUCTS.map((p, i) => (
            <div
              key={p.title}
              className={`${i === productIdx ? "grid" : "hidden"} grid-cols-1 lg:grid-cols-2 gap-8 items-center py-16`}
            >
              <div>
                <p className="text-[#0041C0] text-[11px] font-bold uppercase tracking-widest mb-4">{p.tag}</p>
                <h2 className="text-[1.55rem] font-heading font-bold text-gray-900 leading-snug mb-9 max-w-md">{p.title}</h2>
                <button
                  className="inline-flex items-center gap-3 rounded-xl px-6 py-3 text-[13px] font-semibold text-gray-900 cursor-default"
                  style={{ border: "1px solid #D0D0D0" }}
                  onClick={() => { }}
                >
                  Learn more
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#00B8D4]">
                    <Arrow color="#ffffff" />
                  </span>
                </button>
              </div>
              <div className="flex items-center justify-center h-64 md:h-72 bg-white rounded-2xl">
                {p.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Carousel nav */}
        <div
          className="max-w-7xl mx-auto px-6 pb-8 flex items-center justify-between"
          style={{ borderTop: "1px solid #E2E2E2" }}
        >
          <div className="flex items-center gap-1.5 text-[13px] text-gray-500 font-medium pt-4">
            <span className="font-bold text-gray-900">{String(productIdx + 1).padStart(2, "0")}</span>
            <span className="text-gray-300 mx-1">/</span>
            <span>{String(NEW_PRODUCTS.length).padStart(2, "0")}</span>
          </div>
          <div className="flex gap-2 pt-4">
            <button
              onClick={() => setProductIdx((v) => (v - 1 + NEW_PRODUCTS.length) % NEW_PRODUCTS.length)}
              className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-700 hover:text-gray-900 transition-colors"
              aria-label="Prev"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => setProductIdx((v) => (v + 1) % NEW_PRODUCTS.length)}
              className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-700 hover:text-gray-900 transition-colors"
              aria-label="Next"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── 8. Footer ─────────────────────────────────────────────────── */}
      <footer className="bg-[#001A3D] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">

          {/* Footer columns */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-14">
            {FOOTER_COLS.map((col) => (
              <div key={col.heading}>
                <p className="text-[11px] font-bold text-white/30 uppercase tracking-widest mb-4">{col.heading}</p>
                {col.items.map((item) => (
                  <button key={item} className="block text-left text-[13px] text-white/55 hover:text-white/80 transition-colors mb-2 cursor-default" onClick={() => { }}>
                    {item}
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-5">
            {/* Logo */}
            <div className="text-white/80">
              <LogoWordmark className="text-white" />
            </div>

            {/* Copyright */}
            <p className="text-[12px] text-white/30 text-center">
              © {new Date().getFullYear()} Panasonic Industry and Energy India (PIDEIN). This is a prototype assistant, not an official Panasonic channel.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-5">
              {["LinkedIn", "Instagram", "X / Twitter", "YouTube"].map((s) => (
                <button key={s} className="text-[12px] text-white/35 hover:text-white/70 transition-colors cursor-default" onClick={() => { }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
