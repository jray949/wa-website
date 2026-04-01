import type { Navigate } from "../types";

const hl = { fontFamily: "Manrope, sans-serif" };

export default function ContactPage({ navigate }: { navigate: Navigate }) {
  return (
    <main className="pt-16 pb-24">
      {/* ─── Header ─── */}
      <header className="px-5 sm:px-8 md:px-12 mb-12 sm:mb-20 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <span className="text-xs uppercase tracking-[0.3em] text-[#3d6656] font-bold mb-4 block" style={hl}>
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-[#18281e] leading-[0.95] mb-8" style={hl}>
            Let's Talk About <br />Your Project.
          </h1>
          <p className="text-[#424849] text-xl leading-relaxed font-medium max-w-2xl" style={hl}>
            Whether you're in early design, have plans ready to bid, or just exploring what's possible — reach out directly and we'll schedule a no-obligation consultation.
          </p>
        </div>
      </header>

      {/* ─── Contact Info ─── */}
      <section className="px-5 sm:px-8 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Direct Contact */}
          <div className="md:col-span-7 space-y-12">
            <div>
              <h3 className="text-lg font-bold text-[#18281e] mb-6" style={hl}>Direct Contact</h3>
              <div className="space-y-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-1" style={hl}>Email</span>
                  <a href="mailto:Jeremy@wolpertbuilders.com" className="text-[#18281e] font-semibold text-lg hover:text-[#3d6656] transition-colors" style={hl}>Jeremy@wolpertbuilders.com</a>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-1" style={hl}>Phone</span>
                  <a href="tel:+19498387535" className="text-[#18281e] font-semibold text-lg hover:text-[#3d6656] transition-colors" style={hl}>(949) 838-7535</a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#18281e] mb-6" style={hl}>Office</h3>
              <p className="text-[#424849] leading-relaxed" style={hl}>
                Los Angeles, California<br />
                CA Contractor License #1147644<br />
                Fully Bonded &amp; Insured
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#18281e] mb-6" style={hl}>Service Areas</h3>
              <div className="space-y-4">
                {[
                  { area: "The Westside & The Hills", cities: "Beverly Hills, Bel Air, West Hollywood, Hollywood Hills, Brentwood, Pacific Palisades" },
                  { area: "Coastal Orange County", cities: "Newport Beach, Corona Del Mar, Laguna Beach, Dana Point" },
                  { area: "The Beach Cities & Greater LA", cities: "Santa Monica, Malibu, Manhattan Beach, Irvine, Huntington Beach" },
                ].map((item) => (
                  <div key={item.area}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-1 h-1 bg-[#3d6656] rounded-full" />
                      <span className="text-[#18281e] text-sm font-semibold" style={hl}>{item.area}</span>
                    </div>
                    <p className="text-[#9ca3a3] text-xs ml-3" style={hl}>{item.cities}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32 space-y-12">
              {/* What Happens Next */}
              <div className="bg-[#f2f4f2] rounded-sm p-8">
                <h3 className="text-lg font-bold text-[#18281e] mb-3" style={hl}>What Happens Next</h3>
                <div className="space-y-4">
                  {[
                    { step: "1", text: "Reach out by email or phone — we respond within one business day" },
                    { step: "2", text: "Initial consultation to understand your project scope and goals" },
                    { step: "3", text: "If you have plans, we provide a preliminary budget within one week" },
                    { step: "4", text: "Detailed proposal with timeline, budget, and scope of work" },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <span className="text-[#3d6656] font-bold text-sm mt-0.5" style={hl}>{item.step}.</span>
                      <span className="text-[#424849] text-sm leading-relaxed" style={hl}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate("casestudy")}
                className="text-[#3d6656] font-bold underline underline-offset-8 decoration-2 hover:text-[#18281e] transition-colors"
              >
                View Our Work
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
