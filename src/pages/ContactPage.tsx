import { useState } from "react";
import type { PageName, Navigate } from "../types";

const hl = { fontFamily: "Manrope, sans-serif" };

export default function ContactPage({ navigate }: { navigate: Navigate }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="pt-16 pb-24">
      {/* ─── Header ─── */}
      <header className="px-5 sm:px-8 md:px-12 mb-12 sm:mb-20 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <span className="text-xs uppercase tracking-[0.3em] text-[#3d6656] font-bold mb-4 block" style={hl}>
            Request a Consultation
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-[#18281e] leading-[0.95] mb-8" style={hl}>
            Let's Talk About <br />Your Project.
          </h1>
          <p className="text-[#424849] text-xl leading-relaxed font-medium max-w-2xl" style={hl}>
            Whether you're in early design, have plans ready to bid, or just exploring what's possible — tell us about your project and we'll schedule a no-obligation consultation. Homeowners and architects welcome.
          </p>
        </div>
      </header>

      {/* ─── Contact Grid ─── */}
      <section className="px-5 sm:px-8 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Form */}
          <div className="md:col-span-7">
            {submitted ? (
              <div className="bg-[#f2f4f2] rounded-sm p-8 sm:p-16 text-center">
                <div className="w-16 h-16 bg-[#3d6656] rounded-sm flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#18281e] mb-3" style={hl}>Thank you.</h3>
                <p className="text-[#424849] text-lg" style={hl}>
                  We'll review your information and reach out within one business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-3" style={hl}>
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-transparent border-0 border-b-2 border-[#777c77]/30 focus:border-[#18281e] focus:ring-0 py-3 text-[#18281e] placeholder-[#c2c8c8] transition-colors"
                      placeholder="Jeremy"
                      style={hl}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-3" style={hl}>
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-transparent border-0 border-b-2 border-[#777c77]/30 focus:border-[#18281e] focus:ring-0 py-3 text-[#18281e] placeholder-[#c2c8c8] transition-colors"
                      placeholder="Wolpert"
                      style={hl}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-3" style={hl}>
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-transparent border-0 border-b-2 border-[#777c77]/30 focus:border-[#18281e] focus:ring-0 py-3 text-[#18281e] placeholder-[#c2c8c8] transition-colors"
                    placeholder="you@email.com"
                    style={hl}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-3" style={hl}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-transparent border-0 border-b-2 border-[#777c77]/30 focus:border-[#18281e] focus:ring-0 py-3 text-[#18281e] placeholder-[#c2c8c8] transition-colors"
                    placeholder="(949) 838-7535"
                    style={hl}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-3" style={hl}>
                    Project Type
                  </label>
                  <select
                    className="w-full bg-transparent border-0 border-b-2 border-[#777c77]/30 focus:border-[#18281e] focus:ring-0 py-3 text-[#18281e] transition-colors"
                    style={hl}
                    defaultValue=""
                  >
                    <option value="" disabled>Select one</option>
                    <option>New Custom Home</option>
                    <option>Whole-Home Renovation</option>
                    <option>Addition / ADU</option>
                    <option>Kitchen & Bath</option>
                    <option>Outdoor Living / Pool</option>
                    <option>Design-Build</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-3" style={hl}>
                    Project Location
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-0 border-b-2 border-[#777c77]/30 focus:border-[#18281e] focus:ring-0 py-3 text-[#18281e] placeholder-[#c2c8c8] transition-colors"
                    placeholder="e.g. Newport Beach, Corona Del Mar, West Hollywood"
                    style={hl}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-3" style={hl}>
                    Tell Us About Your Project
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-transparent border-0 border-b-2 border-[#777c77]/30 focus:border-[#18281e] focus:ring-0 py-3 text-[#18281e] placeholder-[#c2c8c8] transition-colors resize-none"
                    placeholder="Budget range, timeline, architect involved, stage of design..."
                    style={hl}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-3" style={hl}>
                    How Did You Hear About Us?
                  </label>
                  <select
                    className="w-full bg-transparent border-0 border-b-2 border-[#777c77]/30 focus:border-[#18281e] focus:ring-0 py-3 text-[#18281e] transition-colors"
                    style={hl}
                    defaultValue=""
                  >
                    <option value="" disabled>Select one</option>
                    <option>Architect / Designer Referral</option>
                    <option>Friend / Past Client</option>
                    <option>Google Search</option>
                    <option>Instagram</option>
                    <option>Houzz</option>
                    <option>Drive-by / Saw Our Work</option>
                    <option>Other</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="bg-[#18281e] text-[#f4f4f1] px-10 py-4 rounded-sm font-bold text-sm uppercase tracking-wider hover:opacity-80 transition-opacity w-full md:w-auto"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32 space-y-12">
              {/* Direct Contact */}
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

              {/* Office */}
              <div>
                <h3 className="text-lg font-bold text-[#18281e] mb-6" style={hl}>Office</h3>
                <p className="text-[#424849] leading-relaxed" style={hl}>
                  Los Angeles, California<br />
                  CA Contractor License #1147644<br />
                  Fully Bonded &amp; Insured
                </p>
              </div>

              {/* Service Areas */}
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

              {/* What Happens Next */}
              <div className="bg-[#f2f4f2] rounded-sm p-8">
                <h3 className="text-lg font-bold text-[#18281e] mb-3" style={hl}>What Happens Next</h3>
                <div className="space-y-4">
                  {[
                    { step: "1", text: "We respond within one business day to schedule a call" },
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
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
