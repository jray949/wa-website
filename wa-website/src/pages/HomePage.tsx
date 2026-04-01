const IMGS = {
  hero: "https://lh3.googleusercontent.com/aida/ADBb0uiW6lOd2zhejbIgCcRwVr6CQNtP7FmsvU2sA7HdxER6eq2yaEF2ppMYzN8jF2swM0weFXa1dmMKHBlVc8cxjXL_9TeiOADUVEvaNkhUxov26zYwwsU0SmkfLzSu9jZtL9uzeMZsx7CgiXqubrAaZlTjjTxzT6y2z-OIfjjk52lonySooKBTjrusWA0CDUnKjzTkoTTAw20ZrVtkej7gg59sfHMktNyysaV8EZkyzZFKPvu62BDPwXNik67GIdzmRyW4BlN_ZpVtRw",
  interior: "https://lh3.googleusercontent.com/aida/ADBb0ujFPXOsZRrJHL5anEFLQMI2CGDm96kKi3II68CM-vTPGVkH1i5irMOvTO_uPBNk4jJJq9cp1mHJqQ002NCZZdqVsozDlr6g-HvolLgi07ZGXaPMISjRCAWb4yLvdKkLmJBC4cSYM4QmZzR0yACby2AmtctkcIxtdxNcInUTus9dU6m4qFNwgR-A_eueV2sty6lsVFNGTzsJ2IQBjoTlEnXD9egPk1EHxG5Yph0dDGWUbm35tuHYtjw9TrN0157Q7feK1Cx5QXcixQ",
  staircase: "https://lh3.googleusercontent.com/aida/ADBb0uhw4ByBHkQUJM3aN_YLTPVbpUrb7O90j2-QqIuVBpgRNewufZcotEK8bsR2boTZcDCKutW_x1xcJgcWfV18C6E547avRUtWkgUJTB90f1n9LifTsVekWXEM3WWAjF-Rr9ShmOtWJEV5oupWAgLJ-46GXO-jEAfTZRLQztfdHZn-ETdhvIZBtoODsRb2lAKAKDajEJEj8YMU05CKvbkq340TXfrQOieBSHnhvk0xJluO7QmBF0_dqCRxTI4N4tGNPf6DbZdbOiNt",
  pool: "https://lh3.googleusercontent.com/aida/ADBb0uiR09GnT6bNSOPf0x8u3OgCgcVcOk6kGBnKze-Xnyy0U6YFvwRZIRLKrBeFqrWRSNwkyht94UlcWKtMn5wfm6XBoqL8ha4AYr30mslJOoqm-wXusHIXH0SZfnXl0STrrLMxnPIYLqkZokYXIiSQ5ux_niq0J-xNXcOlqmcJRMFFmKkVF771fDPR-hvQFRVG1iwnqPGFPllTj9ZtwD_mIh-GSMaOsuVSIV0kke9_6Al6ub3gy9g8_gaCEn-wJ1eiV-Zhk__VSYlreQ",
  entry: "https://lh3.googleusercontent.com/aida/ADBb0uiLPe4416RU8U0dQ_NZO83UdHTOrTNXZkXsXf9WSEDLHPjAj8Zk9WnV6rQiCFHSxYrSXpU0mv3uiZDsi2RptNTVjfe8UasD8Mae-KqwVnFoDnhumsIuf8u6srUVoe0LdxTwdcKWnBzYnDoOq3F_NNTyFCuoF9FyJKjmKZLAvgWSWcwIZtWPO1YVU2w0Y8-G8l3m4xszRUaoAUW79pe7OR5weKvQtViQk-uH-3siiw2dNGMapoy_xTZKSLYT-6I9--1KKBuif1g37Q",
};

const hl = { fontFamily: "Manrope, sans-serif" };

const SERVICE_AREAS = [
  { name: "West Hollywood", desc: "Modern luxury builds and full-scale renovations in WeHo's most coveted streets." },
  { name: "Newport Beach", desc: "Oceanfront estates and coastal contemporary homes along the harbor and peninsula." },
  { name: "Corona Del Mar", desc: "Custom residences that honor CdM's village character with modern sophistication." },
  { name: "Beverly Hills", desc: "Refined estate construction meeting the highest standards of precision and privacy." },
  { name: "Laguna Beach", desc: "Hillside and beachfront builds designed to frame the Southern California coastline." },
  { name: "Irvine", desc: "Contemporary new construction and large-scale residential projects in master-planned communities." },
];

export default function HomePage({ navigate }: { navigate: (p: "home" | "casestudy") => void }) {
  return (
    <main>
      {/* ─── Hero ─── */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Luxury custom home construction in Los Angeles" className="w-full h-full object-cover" src={IMGS.hero} />
          <div className="absolute inset-0 bg-gradient-to-br from-[#18281e]/80 via-[#18281e]/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#bfedd8] text-[#002116] px-4 py-1.5 rounded-sm text-xs font-bold tracking-[0.1em] uppercase mb-6" style={hl}>
              Los Angeles &amp; Orange County
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-none tracking-tighter mb-8" style={hl}>
              Premium Construction <br /> for Coastal California.
            </h1>
            <p className="text-xl text-white/90 max-w-xl mb-12 leading-relaxed" style={hl}>
              Wolpert &amp; Associates builds luxury custom homes and high-end renovations across Los Angeles and Orange County — from West Hollywood to Newport Beach and Corona Del Mar.
            </p>
            <div className="flex flex-wrap gap-6">
              <button
                onClick={() => navigate("casestudy")}
                className="bg-white text-[#18281e] px-8 py-4 rounded-sm font-bold tracking-tight hover:scale-[1.02] transition-transform"
              >
                View Our Work
              </button>
              <button className="text-white flex items-center gap-3 font-semibold group">
                Our Process
                <span className="w-12 h-[2px] bg-[#a3d0bc] group-hover:w-16 transition-all duration-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section className="py-24 px-8 bg-[#f8faf8]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter text-[#18281e]" style={hl}>What We Build</h2>
              <div className="h-1.5 w-24 bg-[#3d6656] mt-4" />
            </div>
            <p className="text-[#424849] max-w-md leading-relaxed" style={hl}>
              Full-service general contracting for discerning homeowners in Los Angeles and Orange County who demand architectural integrity and flawless execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Custom Homes */}
            <div className="md:col-span-2 group relative overflow-hidden h-[450px] rounded-sm">
              <img alt="Custom luxury home interior in Newport Beach" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={IMGS.interior} />
              <div className="absolute inset-0 bg-[#18281e]/40 group-hover:bg-[#18281e]/20 transition-colors" />
              <div className="absolute bottom-0 left-0 p-10 text-white">
                <h3 className="text-3xl font-bold mb-2" style={hl}>Custom Home Construction</h3>
                <p className="text-white/80 max-w-sm mb-6" style={hl}>Ground-up luxury residences across Newport Beach, Corona Del Mar, West Hollywood, and Beverly Hills — built to the exact vision of architect and owner.</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-sm uppercase tracking-widest font-bold">New Construction</span>
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-sm uppercase tracking-widest font-bold">LA &amp; OC</span>
                </div>
              </div>
            </div>

            {/* Architectural Renovations */}
            <div className="group relative overflow-hidden h-[450px] rounded-sm">
              <img alt="Architectural staircase renovation" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={IMGS.staircase} />
              <div className="absolute inset-0 bg-[#18281e]/60 group-hover:bg-[#18281e]/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2" style={hl}>High-End Renovations</h3>
                <p className="text-white/80 text-sm" style={hl}>Comprehensive remodels and additions that transform existing properties into modern architectural statements.</p>
              </div>
            </div>

            {/* Outdoor Living */}
            <div className="group relative overflow-hidden h-[450px] rounded-sm">
              <img alt="Luxury pool and outdoor living in Orange County" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={IMGS.pool} />
              <div className="absolute inset-0 bg-[#18281e]/60 group-hover:bg-[#18281e]/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2" style={hl}>Outdoor Living &amp; Pools</h3>
                <p className="text-white/80 text-sm" style={hl}>Lap pools, rooftop decks, outdoor kitchens, and hardscape — designed for the Southern California lifestyle.</p>
              </div>
            </div>

            {/* Design Integration */}
            <div className="md:col-span-2 overflow-hidden h-[450px] rounded-sm bg-[#f2f4f2] flex items-center justify-center p-12">
              <div className="text-center max-w-lg">
                <svg className="w-12 h-12 mx-auto mb-6 text-[#18281e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" /></svg>
                <h3 className="text-3xl font-bold text-[#18281e] mb-4" style={hl}>Architect-Builder Partnership</h3>
                <p className="text-[#424849]" style={hl}>We collaborate directly with LA and Orange County's top architects and designers to ensure every detail translates from blueprint to build with absolute fidelity.</p>
                <button className="mt-8 text-[#3d6656] font-bold underline underline-offset-8 decoration-2 hover:text-[#18281e] transition-colors">Learn about our methodology</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Service Areas ─── */}
      <section className="py-24 px-8 bg-[#f9f9f6]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-[#3d6656] text-xs uppercase tracking-[0.2em] font-bold block mb-4" style={hl}>Where We Work</span>
            <h2 className="text-4xl font-bold tracking-tighter text-[#18281e] mb-4" style={hl}>Serving Los Angeles &amp; Orange County</h2>
            <p className="text-[#424849] max-w-2xl leading-relaxed" style={hl}>
              From the Westside to the coast, we build in Southern California's most desirable neighborhoods. Each community has its own character — and its own building requirements. We know them all.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {SERVICE_AREAS.map((area) => (
              <div key={area.name} className="group cursor-pointer">
                <div className="flex items-baseline gap-3 mb-3">
                  <h3 className="text-xl font-bold text-[#18281e] group-hover:text-[#3d6656] transition-colors" style={hl}>{area.name}</h3>
                  <svg className="w-4 h-4 text-[#3d6656] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
                <p className="text-[#424849] text-sm leading-relaxed" style={hl}>{area.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-12" style={{ borderTop: "1px solid rgba(194,200,200,0.3)" }}>
            <p className="text-[#424849] text-sm" style={hl}>
              Also serving: Huntington Beach, Dana Point, San Clemente, Bel Air, Brentwood, Pacific Palisades, Malibu, Santa Monica, Hollywood Hills, Los Feliz, and surrounding communities throughout Los Angeles County and Orange County.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Featured Project ─── */}
      <section className="py-24 bg-[#f2f4f2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-4 mb-20">
            <span className="text-[#424849] text-xs uppercase tracking-[0.2em] font-bold" style={hl}>Featured Project &bull; West Hollywood</span>
            <div className="h-px flex-grow bg-[#c2c8c8]/30" />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
            <div className="w-full md:w-3/5">
              <div className="grid grid-cols-2 gap-4 relative group">
                <div className="col-span-2">
                  <img alt="8164 Waring Ave custom home West Hollywood" className="w-full h-[500px] object-cover rounded-sm" src={IMGS.hero} />
                </div>
                <div className="h-[250px]">
                  <img alt="Interior detail West Hollywood luxury home" className="w-full h-full object-cover rounded-sm" src={IMGS.entry} />
                </div>
                <div className="h-[250px]">
                  <img alt="Custom lap pool West Hollywood" className="w-full h-full object-cover rounded-sm" src={IMGS.pool} />
                </div>
                <div className="absolute -bottom-6 -right-6 md:right-12 bg-white p-8 max-w-xs hidden md:block" style={{ boxShadow: "0 20px 40px rgba(47,52,48,0.05)" }}>
                  <p className="text-[#18281e] font-bold text-xl mb-2" style={hl}>8164 Waring Ave</p>
                  <p className="text-[#424849] text-sm" style={hl}>West Hollywood, CA &bull; 2024</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/5 space-y-6">
              <div className="flex gap-2 flex-wrap">
                <span className="bg-[#e7e9e7] text-[#424849] px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest">West Hollywood</span>
                <span className="bg-[#e7e9e7] text-[#424849] px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest">Custom Build</span>
              </div>
              <h3 className="text-4xl font-extrabold text-[#18281e] leading-tight" style={hl}>8164 Waring Ave: A Study in Materiality.</h3>
              <p className="text-[#424849] leading-relaxed text-lg" style={hl}>
                This West Hollywood flagship residence showcases what's possible when construction meets craft — travertine surfaces, custom white oak millwork, hand-applied plaster, and a 35-foot lap pool set against Hollywood Hills views.
              </p>
              <button
                onClick={() => navigate("casestudy")}
                className="inline-flex items-center gap-4 text-[#18281e] font-bold group"
              >
                View Full Case Study
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Why W&A ─── */}
      <section className="py-24 px-8 bg-[#f9f9f6]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold tracking-tighter text-[#18281e] mb-4" style={hl}>Why Homeowners Choose W&amp;A</h2>
            <p className="text-[#424849] max-w-2xl mx-auto" style={hl}>We've built our reputation in LA and Orange County one project at a time.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { num: "01", title: "Local Expertise", body: "Deep knowledge of permitting, zoning, and coastal commission requirements across Los Angeles and Orange County municipalities." },
              { num: "02", title: "Architect Partnerships", body: "Trusted by top Southern California architects and designers who rely on our ability to execute complex, design-forward projects without compromise." },
              { num: "03", title: "Transparent Process", body: "Detailed budgets, weekly reporting, and a fixed-price approach that eliminates surprises. Your timeline and budget are commitments, not estimates." },
            ].map((item) => (
              <div key={item.num}>
                <span className="text-[#3d6656] text-sm font-bold block mb-4" style={hl}>{item.num}</span>
                <h3 className="text-xl font-bold text-[#18281e] mb-3" style={hl}>{item.title}</h3>
                <p className="text-[#424849] leading-relaxed" style={hl}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-[#18281e] text-white">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8 italic" style={hl}>Ready to Build in LA or Orange County?</h2>
          <p className="text-xl text-[#b1cacd] mb-12 max-w-2xl mx-auto" style={hl}>
            Whether you're planning a ground-up custom home in Newport Beach, a renovation in West Hollywood, or a coastal build in Corona Del Mar — let's talk about your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#bfedd8] text-[#002116] px-10 py-4 rounded-sm font-bold hover:scale-[1.02] transition-transform">Start Your Consultation</button>
            <button className="border border-[#c2c8c8]/40 px-10 py-4 rounded-sm font-bold hover:bg-white/10 transition-colors">Call (310) 555-0180</button>
          </div>
        </div>
      </section>
    </main>
  );
}
