import type { PageName, Navigate } from "../types";

const IMGS = {
  hero: "/images/weho-exterior.webp",
  interior: "/images/weho-living.webp",
  staircase: "/images/weho-spiral-stair.webp",
  pool: "/images/weho-pool.webp",
  entry: "/images/weho-entry.webp",
  kitchen: "/images/weho-kitchen.webp",
  farmhouse: "/images/farmhouse-exterior.jpg",
  ocPool: "/images/oc-patio-pool.jpg",
};

const hl = { fontFamily: "Manrope, sans-serif" };

const SERVICE_AREAS = [
  { name: "The Westside", desc: "Modern luxury builds and full-scale renovations across LA's most coveted westside neighborhoods.", cities: "Beverly Hills, Bel Air, Brentwood, Pacific Palisades" },
  { name: "Hollywood & The Hills", desc: "Bold, architecturally ambitious homes on complex hillside lots with sweeping canyon and city views.", cities: "West Hollywood, Hollywood Hills, Los Feliz" },
  { name: "Coastal Orange County", desc: "Oceanfront estates and coastal contemporary homes built to the highest standards on the OC coast.", cities: "Newport Beach, Corona Del Mar, Laguna Beach, Dana Point" },
  { name: "South Orange County", desc: "Contemporary new construction and large-scale residential projects in premier communities.", cities: "Irvine, Huntington Beach, San Clemente" },
  { name: "The Beach Cities", desc: "Beachfront and near-beach custom homes designed around the Southern California coastal lifestyle.", cities: "Santa Monica, Malibu, Manhattan Beach" },
  { name: "Greater LA", desc: "Luxury residential construction across the broader Los Angeles basin and surrounding communities.", cities: "Pasadena, Hancock Park, Mar Vista" },
];

export default function HomePage({ navigate }: { navigate: Navigate }) {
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
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-white leading-none tracking-tighter mb-6 sm:mb-8" style={hl}>
              Commercial-Grade Precision. <br className="hidden sm:block" /> Residential Craft.
            </h1>
            <p className="text-base sm:text-xl text-white/90 max-w-xl mb-8 sm:mb-12 leading-relaxed" style={hl}>
              Wolpert &amp; Associates builds luxury custom homes across Los Angeles and Orange County. Founded by a principal whose career was forged in large-scale commercial construction, W&amp;A brings a level of discipline and accountability most residential builders can't match.
            </p>
            <div className="flex flex-wrap gap-6">
              <button
                onClick={() => navigate("contact")}
                className="bg-white text-[#18281e] px-6 sm:px-8 py-3.5 sm:py-4 rounded-sm font-bold tracking-tight hover:scale-[1.02] transition-transform text-sm sm:text-base"
              >
                Schedule a Consultation
              </button>
              <button
                onClick={() => navigate("casestudy")}
                className="text-white flex items-center gap-3 font-semibold group"
              >
                View Our Work
                <span className="w-12 h-[2px] bg-[#a3d0bc] group-hover:w-16 transition-all duration-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Why W&A — Commercial Advantage ─── */}
      <section className="py-24 px-8 bg-[#f9f9f6]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 max-w-3xl">
            <span className="text-[#3d6656] text-xs uppercase tracking-[0.2em] font-bold block mb-4" style={hl}>The W&amp;A Difference</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e] mb-6" style={hl}>Built on Commercial Discipline</h2>
            <p className="text-[#424849] text-lg leading-relaxed" style={hl}>
              Our founder didn't learn to build on houses. He learned on warehouses, distilleries, medical facilities, and manufacturing plants — where budgets are ironclad, schedules are non-negotiable, and there's no room for ambiguity. W&amp;A was founded to bring that same rigor to every custom home we build.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { num: "01", title: "Budget Precision", body: "Our approach to budgeting comes from commercial construction, where cost overruns aren't tolerated. Line-item cost tracking, competitive subcontractor bidding, and zero hidden markups. Your number is your number." },
              { num: "02", title: "Schedule Accountability", body: "In commercial work, a missed deadline triggers liquidated damages. We bring that same urgency to your home — detailed scheduling, proactive coordination, and a commitment to the timeline we set." },
              { num: "03", title: "Architect Partnership", body: "We collaborate directly with your architect and design team to ensure every specification translates from drawing to reality. No substitutions, no shortcuts, no 'value engineering' without your approval." },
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

      {/* ─── Services ─── */}
      <section className="py-24 px-8 bg-[#f8faf8]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter text-[#18281e]" style={hl}>What We Build</h2>
              <div className="h-1.5 w-24 bg-[#3d6656] mt-4" />
            </div>
            <p className="text-[#424849] max-w-md leading-relaxed" style={hl}>
              Full-service general contracting for discerning homeowners and architects in Los Angeles and Orange County who demand precision and accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Custom Homes */}
            <div className="md:col-span-2 group relative overflow-hidden h-[320px] sm:h-[450px] rounded-sm">
              <img alt="Custom luxury home construction in Los Angeles" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={IMGS.interior} />
              <div className="absolute inset-0 bg-[#18281e]/40 group-hover:bg-[#18281e]/20 transition-colors" />
              <div className="absolute bottom-0 left-0 p-10 text-white">
                <h3 className="text-3xl font-bold mb-2" style={hl}>Custom Home Construction</h3>
                <p className="text-white/80 max-w-sm mb-6" style={hl}>Ground-up luxury residences from $2M to $10M+ across LA and Orange County. We manage every trade, timeline, and dollar from foundation to final finish.</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-sm uppercase tracking-widest font-bold">New Construction</span>
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-sm uppercase tracking-widest font-bold">LA &amp; OC</span>
                </div>
              </div>
            </div>

            {/* Renovations */}
            <div className="group relative overflow-hidden h-[320px] sm:h-[450px] rounded-sm">
              <img alt="High-end home renovation Los Angeles" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={IMGS.staircase} />
              <div className="absolute inset-0 bg-[#18281e]/60 group-hover:bg-[#18281e]/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2" style={hl}>High-End Renovations</h3>
                <p className="text-white/80 text-sm" style={hl}>Comprehensive remodels and additions that transform existing properties — with the structural expertise to handle any complexity.</p>
              </div>
            </div>

            {/* Outdoor Living */}
            <div className="group relative overflow-hidden h-[320px] sm:h-[450px] rounded-sm">
              <img alt="Luxury pool construction Orange County" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={IMGS.pool} />
              <div className="absolute inset-0 bg-[#18281e]/60 group-hover:bg-[#18281e]/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2" style={hl}>Outdoor Living &amp; Pools</h3>
                <p className="text-white/80 text-sm" style={hl}>Lap pools, rooftop decks, outdoor kitchens, and hardscape — designed for the Southern California lifestyle.</p>
              </div>
            </div>

            {/* Architect Partnership */}
            <div className="md:col-span-2 overflow-hidden h-[320px] sm:h-[450px] rounded-sm bg-[#f2f4f2] flex items-center justify-center p-12">
              <div className="text-center max-w-lg">
                <svg className="w-12 h-12 mx-auto mb-6 text-[#18281e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" /></svg>
                <h3 className="text-3xl font-bold text-[#18281e] mb-4" style={hl}>Architect-Builder Partnership</h3>
                <p className="text-[#424849]" style={hl}>We work directly with LA and Orange County's architects and designers to ensure every detail translates from blueprint to build. Your design team stays in control — we execute with precision.</p>
                <button onClick={() => navigate("services")} className="mt-8 text-[#3d6656] font-bold underline underline-offset-8 decoration-2 hover:text-[#18281e] transition-colors">Learn about our process</button>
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
                <p className="text-[#424849] text-sm leading-relaxed mb-2" style={hl}>{area.desc}</p>
                <p className="text-[#9ca3a3] text-xs" style={hl}>{area.cities}</p>
              </div>
            ))}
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
                  <img alt="8164 Waring Ave custom home West Hollywood" className="w-full h-[280px] sm:h-[500px] object-cover rounded-sm" src={IMGS.hero} />
                </div>
                <div className="h-[160px] sm:h-[250px]">
                  <img alt="Interior detail West Hollywood luxury home" className="w-full h-full object-cover rounded-sm" src={IMGS.entry} />
                </div>
                <div className="h-[160px] sm:h-[250px]">
                  <img alt="Custom lap pool West Hollywood" className="w-full h-full object-cover rounded-sm" src={IMGS.pool} />
                </div>
                <div className="absolute -bottom-6 -right-6 md:right-12 bg-white p-8 max-w-xs hidden md:block" style={{ boxShadow: "0 20px 40px rgba(47,52,48,0.05)" }}>
                  <p className="text-[#18281e] font-bold text-xl mb-2" style={hl}>8164 Waring Ave</p>
                  <p className="text-[#424849] text-sm" style={hl}>West Hollywood, CA &bull; ByPremise Development</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/5 space-y-6">
              <div className="flex gap-2 flex-wrap">
                <span className="bg-[#e7e9e7] text-[#424849] px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest">West Hollywood</span>
                <span className="bg-[#e7e9e7] text-[#424849] px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest">ByPremise Development</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-[#18281e] leading-tight" style={hl}>8164 Waring Ave: A Study in Materiality.</h3>
              <p className="text-[#424849] leading-relaxed text-lg" style={hl}>
                Built for ByPremise, this West Hollywood residence showcases what's possible when commercial-grade discipline meets residential craft — travertine surfaces, custom white oak millwork, hand-applied plaster, and a 35-foot lap pool set against Hollywood Hills views.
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

      {/* ─── For Architects ─── */}
      <section className="py-24 px-8 bg-[#f9f9f6]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-5">
              <span className="text-[#3d6656] text-xs uppercase tracking-[0.2em] font-bold block mb-4" style={hl}>For Architects &amp; Designers</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-[#18281e] mb-6" style={hl}>A Builder Who Protects Your Design Intent</h2>
              <p className="text-[#424849] text-lg leading-relaxed mb-8" style={hl}>
                We understand that your reputation rides on how the finished home looks and feels — not just whether it passes inspection. W&amp;A is built to be a true partner to design professionals: we execute your vision faithfully, communicate proactively, and never make substitutions without your sign-off.
              </p>
              <button
                onClick={() => navigate("contact")}
                className="bg-[#18281e] text-[#f4f4f1] px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-wider hover:opacity-80 transition-opacity"
              >
                Partner With Us
              </button>
            </div>
            <div className="md:col-span-7">
              <div className="grid grid-cols-1 gap-8">
                {[
                  { title: "Pre-Construction Collaboration", body: "We review drawings during design development to flag constructability issues, provide real-time cost feedback, and ensure your vision is buildable on budget." },
                  { title: "Specification Fidelity", body: "Every material, fixture, and finish is sourced and installed exactly as specified. No generic substitutions, no 'or equal' games." },
                  { title: "Transparent Communication", body: "Weekly progress reports with photos, shared project management tools, and direct access to the project superintendent. You always know where things stand." },
                  { title: "Client Experience", body: "Your clients receive the same white-glove communication and professionalism that reflects well on your firm. We treat your referral as sacred." },
                ].map((item, i, arr) => (
                  <div key={item.title} className={i < arr.length - 1 ? "pb-8" : ""} style={i < arr.length - 1 ? { borderBottom: "1px solid rgba(194,200,200,0.3)" } : {}}>
                    <h3 className="text-lg font-bold text-[#18281e] mb-2" style={hl}>{item.title}</h3>
                    <p className="text-[#424849] text-sm leading-relaxed" style={hl}>{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-[#18281e] text-white">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter mb-6 sm:mb-8 italic" style={hl}>Ready to Build in LA or Orange County?</h2>
          <p className="text-base sm:text-xl text-[#b1cacd] mb-8 sm:mb-12 max-w-2xl mx-auto" style={hl}>
            Whether you're planning a ground-up custom home on the coast, a full renovation on the Westside, or a hillside build in the canyons — let's talk about your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate("contact")} className="bg-[#bfedd8] text-[#002116] px-10 py-4 rounded-sm font-bold hover:scale-[1.02] transition-transform">Start Your Consultation</button>
            <button onClick={() => navigate("casestudy")} className="border border-[#c2c8c8]/40 px-10 py-4 rounded-sm font-bold hover:bg-white/10 transition-colors">View Our Work</button>
          </div>
        </div>
      </section>
    </main>
  );
}
