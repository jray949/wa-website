import type { PageName, Navigate } from "../types";

const IMGS = {
  interior: "/images/weho-living.webp",
  staircase: "/images/weho-stair-sink.webp",
  pool: "/images/oc-patio-pool.jpg",
  entry: "/images/farmhouse-exterior.jpg",
  gallery: "/images/weho-kitchen.webp",
  rooftop: "/images/weho-rooftop.webp",
};

const hl = { fontFamily: "Manrope, sans-serif" };

const SERVICES = [
  {
    title: "Custom Home Construction",
    desc: "Ground-up luxury residences from $2M to $10M+. We manage every trade, timeline, and budget line from foundation to final finish — with the precision and accountability that comes from a commercial construction background.",
    tags: ["New Construction", "Single Family", "$2M–$10M+"],
    img: IMGS.interior,
    wide: true,
  },
  {
    title: "High-End Renovations",
    desc: "Comprehensive remodels, structural modifications, and full interior rebuilds. Our commercial construction background means we handle complex structural challenges that other residential contractors avoid.",
    tags: ["Remodel", "Addition", "ADU"],
    img: IMGS.staircase,
    wide: false,
  },
  {
    title: "Outdoor Living & Pools",
    desc: "Custom pools, rooftop decks, outdoor kitchens, fire features, and hardscape designed for the Southern California lifestyle.",
    tags: ["Pools", "Decks", "Landscape"],
    img: IMGS.pool,
    wide: false,
  },
  {
    title: "Kitchen & Bath",
    desc: "High-end kitchen and bathroom construction featuring custom cabinetry, natural stone, specialty fixtures, and precision tilework. Every surface is built to last and designed to impress.",
    tags: ["Kitchen", "Primary Bath", "Wet Bar"],
    img: IMGS.gallery,
    wide: true,
  },
];

const PROCESS = [
  { num: "01", title: "Discovery & Pre-Construction", desc: "We review your plans, walk the site, and build a comprehensive budget and timeline. You'll know the full scope before we break ground." },
  { num: "02", title: "Permitting & Engineering", desc: "We handle all permits, structural engineering coordination, and municipal approvals across LA and Orange County jurisdictions." },
  { num: "03", title: "Construction", desc: "Our field superintendents manage daily operations with weekly progress reports, photo documentation, and direct client communication." },
  { num: "04", title: "Quality & Closeout", desc: "Rigorous punch-list process, final inspections, warranty documentation, and a home that's move-in ready down to the last detail." },
];

export default function ServicesPage({ navigate }: { navigate: Navigate }) {
  return (
    <main className="pt-16 pb-24">
      {/* ─── Header ─── */}
      <header className="px-5 sm:px-8 md:px-12 mb-12 sm:mb-24 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <span className="text-xs uppercase tracking-[0.3em] text-[#3d6656] font-bold mb-4 block" style={hl}>
            General Contracting &bull; Los Angeles &amp; Orange County
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-[#18281e] leading-[0.95] mb-6 sm:mb-8" style={hl}>
            What We Build.
          </h1>
          <p className="text-[#424849] text-xl leading-relaxed font-medium max-w-2xl" style={hl}>
            Full-service construction for custom homes, renovations, and outdoor living across Southern California's most demanding markets. Our founder's commercial construction background gives us a level of budget discipline and schedule accountability that most residential contractors simply can't match.
          </p>
        </div>
      </header>

      {/* ─── Services Grid ─── */}
      <section className="px-5 sm:px-8 md:px-12 max-w-7xl mx-auto mb-16 sm:mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((svc) => (
            <div
              key={svc.title}
              className={`group relative overflow-hidden h-[350px] sm:h-[500px] rounded-sm ${svc.wide ? "md:col-span-2" : ""}`}
            >
              <img
                alt={svc.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src={svc.img}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18281e]/80 via-[#18281e]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-10 text-white">
                <h3 className="text-3xl font-bold mb-3" style={hl}>{svc.title}</h3>
                <p className="text-white/80 max-w-md mb-5 leading-relaxed" style={hl}>{svc.desc}</p>
                <div className="flex gap-2 flex-wrap">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white/10 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-sm uppercase tracking-widest font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Our Process ─── */}
      <section className="bg-[#f2f4f2] py-24 mb-32">
        <div className="px-8 md:px-12 max-w-7xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#3d6656] font-bold block mb-4" style={hl}>How We Work</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e]" style={hl}>From Blueprint to Build</h2>
            </div>
            <p className="text-[#424849] max-w-md leading-relaxed" style={hl}>
              A proven four-phase process that keeps your project on budget, on schedule, and built to the standard your architect intended.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {PROCESS.map((step) => (
              <div key={step.num}>
                <span className="text-[#3d6656] text-4xl font-extrabold block mb-4" style={hl}>{step.num}</span>
                <h3 className="text-lg font-bold text-[#18281e] mb-3" style={hl}>{step.title}</h3>
                <p className="text-[#424849] text-sm leading-relaxed" style={hl}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Specialties ─── */}
      <section className="px-8 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <span className="text-xs uppercase tracking-[0.2em] text-[#3d6656] font-bold block mb-4" style={hl}>Technical Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e] mb-6" style={hl}>Built for Complexity</h2>
            <p className="text-[#424849] leading-relaxed text-lg mb-10" style={hl}>
              Our roots in commercial construction mean we've solved complex structural, engineering, and coordination challenges that most residential builders never encounter. We also offer design-build capabilities for clients who want a single point of accountability from concept through completion.
            </p>
            <button
              onClick={() => navigate("contact")}
              className="bg-[#18281e] text-[#f4f4f1] px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-wider hover:opacity-80 transition-opacity"
            >
              Discuss Your Project
            </button>
          </div>
          <div className="md:col-span-7">
            <ul className="space-y-8">
              {[
                { title: "Hillside & Cantilevered Construction", body: "Engineering and building on steep, irregular lots throughout the hills and coastal bluffs of Southern California." },
                { title: "Seismic & Structural Retrofitting", body: "Bringing existing structures up to current California seismic code while preserving architectural character." },
                { title: "Coastal Commission Compliance", body: "Navigating the California Coastal Commission permitting process for oceanfront and near-coastal builds throughout LA and Orange County." },
{ title: "Smart Home & AV Integration", body: "Coordinating with low-voltage specialists to embed lighting, audio, security, and automation systems seamlessly into the build." },
                { title: "Sustainable & Net-Zero Construction", body: "High-performance building envelopes, solar integration, and Title 24 compliance for energy-efficient luxury homes." },
              ].map((item, i, arr) => (
                <li
                  key={item.title}
                  className={i < arr.length - 1 ? "pb-8" : ""}
                  style={i < arr.length - 1 ? { borderBottom: "1px solid rgba(194,200,200,0.3)" } : {}}
                >
                  <h4 className="text-lg font-bold text-[#18281e] mb-2" style={hl}>{item.title}</h4>
                  <p className="text-[#424849] text-sm leading-relaxed" style={hl}>{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="px-8">
        <div className="max-w-7xl mx-auto bg-[#18281e] relative overflow-hidden rounded-sm p-8 sm:p-16 md:p-24 flex flex-col items-center text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f9f9f6] mb-6 tracking-tighter" style={hl}>Have plans? Let's talk scope.</h2>
          <p className="text-[#c3c8c2] text-lg mb-10 max-w-xl mx-auto" style={hl}>
            Send us your drawings and we'll provide a preliminary budget and timeline within one week. No obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => navigate("contact")}
              className="bg-white text-[#18281e] px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-opacity"
            >
              Request a Bid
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
