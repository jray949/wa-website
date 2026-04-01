import type { PageName, Navigate } from "../types";

const IMGS = {
  hero: "/images/farmhouse-wide.webp",
  entry: "/images/weho-entry.webp",
  staircase: "/images/weho-hallway.webp",
};

const hl = { fontFamily: "Manrope, sans-serif" };

const VALUES = [
  { title: "Architectural Fidelity", body: "We build what was designed — not an approximation. Every specification, every detail, every material choice is honored exactly as the architect intended. If something can't be built as drawn, we flag it during pre-construction — not in the field." },
  { title: "Radical Transparency", body: "You see everything: line-item budgets, subcontractor bids, weekly cost tracking, and daily photo logs. No hidden markups, no surprises at close-out. This is how commercial construction operates, and it's how we run every residential project." },
  { title: "Relentless Standards", body: "Every phase is inspected before it's covered. We don't move forward until the work meets our standard — which is higher than code requires. This discipline comes from a commercial construction background where there was no margin for error." },
];

// No company-level stats — W&A is a new firm. Founder's experience is referenced in bio.

const COMMERCIAL_TYPES = [
  { name: "Tilt-Up Warehouses", desc: "Large-scale industrial construction requiring precision scheduling and heavy coordination." },
  { name: "Distilleries & Restaurants", desc: "Complex MEP systems, custom finishes, and fast-track timelines in occupied commercial spaces." },
  { name: "Medical Office Buildings", desc: "Stringent code compliance, specialized infrastructure, and zero tolerance for quality shortcuts." },
  { name: "Manufacturing Facilities", desc: "Highly technical builds with exacting specifications and rigorous safety standards." },
];

export default function AboutPage({ navigate }: { navigate: Navigate }) {
  return (
    <main className="pt-16 pb-24">
      {/* ─── Header ─── */}
      <header className="px-5 sm:px-8 md:px-12 mb-12 sm:mb-20 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <span className="text-xs uppercase tracking-[0.3em] text-[#3d6656] font-bold mb-4 block" style={hl}>
            About Wolpert &amp; Associates
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-[#18281e] leading-[0.95] mb-6 sm:mb-8" style={hl}>
            Commercial Roots. <br />Residential Focus.
          </h1>
          <div className="flex flex-col md:flex-row gap-8 sm:gap-12 mt-8 sm:mt-12 pt-6 sm:pt-8" style={{ borderTop: "1px solid rgba(194,200,200,0.3)" }}>
            <div className="flex-1">
              <p className="text-[#424849] text-xl leading-relaxed font-medium" style={hl}>
                Wolpert &amp; Associates is a Los Angeles-based general contracting firm that applies the discipline and precision of commercial construction to luxury custom homes. Founded by Jeremy Wolpert — whose career spans extensive commercial project delivery — W&amp;A exists to bring a higher standard of accountability to high-end residential building.
              </p>
            </div>
            <div className="flex gap-8 sm:gap-16">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-2" style={hl}>License</span>
                <span className="text-sm font-semibold text-[#18281e]" style={hl}>CA #1147644</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-2" style={hl}>Headquarters</span>
                <span className="text-sm font-semibold text-[#18281e]" style={hl}>Los Angeles, CA</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Hero Image ─── */}
      <section className="mb-24">
        <div className="w-full h-[40vh] sm:h-[60vh] overflow-hidden">
          <img alt="Wolpert & Associates completed luxury home" className="w-full h-full object-cover" src={IMGS.hero} />
        </div>
      </section>

      {/* ─── The Commercial Advantage ─── */}
      <section className="bg-[#f2f4f2] py-24 mb-32">
        <div className="px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <span className="text-xs uppercase tracking-[0.2em] text-[#3d6656] font-bold block mb-4" style={hl}>Why It Matters for Your Home</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e] mb-6" style={hl}>Commercial-Grade Discipline. Residential Craft.</h2>
              <p className="text-[#424849] leading-relaxed text-lg" style={hl}>
                Before launching W&amp;A, our founder spent his career in commercial construction — delivering tilt-up warehouses, distilleries, restaurants, manufacturing facilities, and medical office buildings as a general contractor, subcontractor, and design-build partner. That experience means something for your home:
              </p>
              <div className="mt-8 space-y-6">
                {COMMERCIAL_TYPES.map((ct) => (
                  <div key={ct.name}>
                    <h4 className="text-sm font-bold text-[#18281e] uppercase tracking-wide mb-1" style={hl}>{ct.name}</h4>
                    <p className="text-[#424849] text-sm leading-relaxed" style={hl}>{ct.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-7">
              <div className="bg-[#f9f9f6] rounded-sm p-10 mb-8">
                <h3 className="text-2xl font-bold text-[#18281e] mb-6" style={hl}>What This Means for Your Project</h3>
                <div className="space-y-6">
                  {[
                    { title: "Budget Discipline", body: "Commercial projects have no tolerance for cost overruns. We bring that same ironclad budgeting to your home — detailed line items, competitive bidding, and transparent change order processes." },
                    { title: "Schedule Accountability", body: "In commercial construction, a missed deadline triggers liquidated damages. We hold ourselves to the same standard on your timeline." },
                    { title: "Complex Project Management", body: "Coordinating 30+ trades, managing municipal approvals, and solving structural challenges — that's what our founder's career has been built on. Your custom home benefits from that depth of experience." },
                    { title: "Deep Subcontractor Relationships", body: "Years of commercial work built a network of top-tier subcontractors who trust our leadership and prioritize our projects. That translates to better pricing and reliable crews on your jobsite." },
                  ].map((item, i, arr) => (
                    <div key={item.title} className={i < arr.length - 1 ? "pb-6" : ""} style={i < arr.length - 1 ? { borderBottom: "1px solid rgba(194,200,200,0.3)" } : {}}>
                      <h4 className="text-lg font-bold text-[#18281e] mb-2" style={hl}>{item.title}</h4>
                      <p className="text-[#424849] text-sm leading-relaxed" style={hl}>{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Values ─── */}
      <section className="px-5 sm:px-8 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#3d6656] font-bold block mb-4" style={hl}>What Drives Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e] mb-6" style={hl}>Our Principles</h2>
            <p className="text-[#424849] leading-relaxed" style={hl}>
              These aren't aspirational statements. They're the non-negotiable standards that every W&amp;A project is measured against.
            </p>
          </div>
          <div className="md:col-span-8">
            <div className="space-y-10">
              {VALUES.map((val, i) => (
                <div key={val.title} className={i < VALUES.length - 1 ? "pb-10" : ""} style={i < VALUES.length - 1 ? { borderBottom: "1px solid rgba(194,200,200,0.3)" } : {}}>
                  <h3 className="text-2xl font-bold text-[#18281e] mb-3" style={hl}>{val.title}</h3>
                  <p className="text-[#424849] leading-relaxed text-lg" style={hl}>{val.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Jeremy / The Builder's Own Home ─── */}
      <section className="bg-[#f2f4f2] py-24 mb-32">
        <div className="px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-7 grid grid-cols-2 gap-6">
              <div className="aspect-[3/4] rounded-sm overflow-hidden">
                <img alt="8164 Waring Ave entry - ByPremise development" className="w-full h-full object-cover" src={IMGS.entry} />
              </div>
              <div className="aspect-[3/4] rounded-sm overflow-hidden mt-12">
                <img alt="Interior hallway detail at 8164 Waring Ave" className="w-full h-full object-cover" src={IMGS.staircase} />
              </div>
            </div>
            <div className="md:col-span-5">
              <span className="text-xs uppercase tracking-[0.2em] text-[#3d6656] font-bold block mb-4" style={hl}>The Founder</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e] mb-6" style={hl}>Jeremy Wolpert</h2>
              <p className="text-[#424849] leading-relaxed text-lg mb-6" style={hl}>
                Jeremy is a licensed California general contractor (LIC #1147644) with deep roots in commercial construction. His career spans work as a general contractor, subcontractor, and design-build partner on everything from tilt-up warehouses and distilleries to medical office buildings and manufacturing facilities.
              </p>
              <p className="text-[#424849] leading-relaxed text-lg mb-6" style={hl}>
                He founded Wolpert &amp; Associates to bring commercial-grade discipline to the luxury residential market. Through his development company ByPremise, Jeremy built 8164 Waring Ave in West Hollywood — a ground-up custom home that became the proving ground for the W&amp;A process and standard.
              </p>
              <p className="text-[#424849] leading-relaxed mb-8" style={hl}>
                Jeremy brings a depth of construction experience — across both commercial and residential — that most residential-only builders simply don't have.
              </p>
              <button
                onClick={() => navigate("casestudy")}
                className="inline-flex items-center gap-4 text-[#18281e] font-bold group"
              >
                See the 8164 Waring Ave Case Study
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Process ─── */}
      <section className="px-5 sm:px-8 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#3d6656] font-bold block mb-4" style={hl}>How We Work</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e] mb-4" style={hl}>Our Methodology</h2>
          <p className="text-[#424849] max-w-2xl leading-relaxed text-lg" style={hl}>
            Every W&amp;A project follows a structured process adapted from commercial construction best practices — designed for complete visibility, budget control, and on-time delivery.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { num: "01", title: "Pre-Construction", desc: "Plan review, site assessment, detailed budgeting, and value engineering. You know the full cost and timeline before we start." },
            { num: "02", title: "Permitting & Approvals", desc: "We handle all municipal permits, HOA reviews, coastal commission filings, and structural engineering coordination." },
            { num: "03", title: "Construction", desc: "Daily superintendent oversight, weekly progress reports with photos, and direct communication with you and your architect." },
            { num: "04", title: "Quality & Closeout", desc: "Rigorous punch-list process, final inspections, warranty documentation, and a home that's move-in ready." },
          ].map((step) => (
            <div key={step.num}>
              <span className="text-[#3d6656] text-4xl font-extrabold block mb-4" style={hl}>{step.num}</span>
              <h3 className="text-lg font-bold text-[#18281e] mb-3" style={hl}>{step.title}</h3>
              <p className="text-[#424849] text-sm leading-relaxed" style={hl}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Where We Work ─── */}
      <section className="px-5 sm:px-8 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#3d6656] font-bold block mb-4" style={hl}>Coverage Area</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e] mb-6" style={hl}>Los Angeles &amp; Orange County</h2>
          <p className="text-[#424849] leading-relaxed text-lg mb-8" style={hl}>
            We build in Southern California's most demanding markets — communities where the architecture is ambitious, the lots are complex, and the expectations are uncompromising.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { area: "The Westside & The Hills", cities: "Beverly Hills, Bel Air, Brentwood, Pacific Palisades, Hollywood Hills, West Hollywood" },
              { area: "Coastal Orange County", cities: "Newport Beach, Corona Del Mar, Laguna Beach, Dana Point, Huntington Beach" },
              { area: "The Beach Cities", cities: "Santa Monica, Malibu, Manhattan Beach" },
              { area: "Greater LA & South OC", cities: "Pasadena, Hancock Park, Irvine, San Clemente" },
            ].map((item) => (
              <div key={item.area}>
                <h4 className="text-sm font-bold text-[#18281e] mb-1" style={hl}>{item.area}</h4>
                <p className="text-[#9ca3a3] text-xs leading-relaxed" style={hl}>{item.cities}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="px-8">
        <div className="max-w-7xl mx-auto bg-[#18281e] relative overflow-hidden rounded-sm p-8 sm:p-16 md:p-24 flex flex-col items-center text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f9f9f6] mb-6 tracking-tighter" style={hl}>Let's build something worth building.</h2>
          <p className="text-[#c3c8c2] text-lg mb-10 max-w-xl mx-auto" style={hl}>
            Whether you're a homeowner with plans ready to bid or an architect looking for a builder you can trust — we'd love to hear about your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => navigate("contact")}
              className="bg-white text-[#18281e] px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-opacity"
            >
              Start a Conversation
            </button>
            <button
              onClick={() => navigate("casestudy")}
              className="border border-white/30 text-white px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors"
            >
              View Our Work
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
