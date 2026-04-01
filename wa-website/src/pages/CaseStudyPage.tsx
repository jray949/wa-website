const IMGS = {
  hero: "https://lh3.googleusercontent.com/aida/ADBb0uiW6lOd2zhejbIgCcRwVr6CQNtP7FmsvU2sA7HdxER6eq2yaEF2ppMYzN8jF2swM0weFXa1dmMKHBlVc8cxjXL_9TeiOADUVEvaNkhUxov26zYwwsU0SmkfLzSu9jZtL9uzeMZsx7CgiXqubrAaZlTjjTxzT6y2z-OIfjjk52lonySooKBTjrusWA0CDUnKjzTkoTTAw20ZrVtkej7gg59sfHMktNyysaV8EZkyzZFKPvu62BDPwXNik67GIdzmRyW4BlN_ZpVtRw",
  interior: "https://lh3.googleusercontent.com/aida/ADBb0ujFPXOsZRrJHL5anEFLQMI2CGDm96kKi3II68CM-vTPGVkH1i5irMOvTO_uPBNk4jJJq9cp1mHJqQ002NCZZdqVsozDlr6g-HvolLgi07ZGXaPMISjRCAWb4yLvdKkLmJBC4cSYM4QmZzR0yACby2AmtctkcIxtdxNcInUTus9dU6m4qFNwgR-A_eueV2sty6lsVFNGTzsJ2IQBjoTlEnXD9egPk1EHxG5Yph0dDGWUbm35tuHYtjw9TrN0157Q7feK1Cx5QXcixQ",
  staircase: "https://lh3.googleusercontent.com/aida/ADBb0uhw4ByBHkQUJM3aN_YLTPVbpUrb7O90j2-QqIuVBpgRNewufZcotEK8bsR2boTZcDCKutW_x1xcJgcWfV18C6E547avRUtWkgUJTB90f1n9LifTsVekWXEM3WWAjF-Rr9ShmOtWJEV5oupWAgLJ-46GXO-jEAfTZRLQztfdHZn-ETdhvIZBtoODsRb2lAKAKDajEJEj8YMU05CKvbkq340TXfrQOieBSHnhvk0xJluO7QmBF0_dqCRxTI4N4tGNPf6DbZdbOiNt",
  pool: "https://lh3.googleusercontent.com/aida/ADBb0uiR09GnT6bNSOPf0x8u3OgCgcVcOk6kGBnKze-Xnyy0U6YFvwRZIRLKrBeFqrWRSNwkyht94UlcWKtMn5wfm6XBoqL8ha4AYr30mslJOoqm-wXusHIXH0SZfnXl0STrrLMxnPIYLqkZokYXIiSQ5ux_niq0J-xNXcOlqmcJRMFFmKkVF771fDPR-hvQFRVG1iwnqPGFPllTj9ZtwD_mIh-GSMaOsuVSIV0kke9_6Al6ub3gy9g8_gaCEn-wJ1eiV-Zhk__VSYlreQ",
  entry: "https://lh3.googleusercontent.com/aida/ADBb0uiLPe4416RU8U0dQ_NZO83UdHTOrTNXZkXsXf9WSEDLHPjAj8Zk9WnV6rQiCFHSxYrSXpU0mv3uiZDsi2RptNTVjfe8UasD8Mae-KqwVnFoDnhumsIuf8u6srUVoe0LdxTwdcKWnBzYnDoOq3F_NNTyFCuoF9FyJKjmKZLAvgWSWcwIZtWPO1YVU2w0Y8-G8l3m4xszRUaoAUW79pe7OR5weKvQtViQk-uH-3siiw2dNGMapoy_xTZKSLYT-6I9--1KKBuif1g37Q",
  gallery: "https://lh3.googleusercontent.com/aida/ADBb0ujwoabOXvg6aIUyvSY3e9I8peJPGcYC03biFxeQSx0oIAf3nAgMNFvvK8VlpGohpJYLZtKRfUOk7y5SyBU6WYsta-KmnLg9mP4Iu48Go2Ehl5NeOMKY7UvYOUsHxKktsD2A40EEW6Mm7DcDUxNskgpcJSGIYuQGeWP6J0VvG5dvq44sFTLNN1BuwqPhg_jg1Z38vPJ19gnQyoCd4ivTBNC-827gL_9xMXb9W6ewDBmjTC4jxXcBVBa861E7C2eZt9uSvtiv_UcmqQ",
  rooftop: "https://lh3.googleusercontent.com/aida/ADBb0ugHwIVOde2NESsVb9_SnuFSzP8G_4W8A00DQ8A_wBqkjs0VQd0HJtbjCfpmKgzWY5e1WS4Sv1c5nMKn6S3UJZccOXNeXkrlLGhsKm2TEeb05QAxbLG2JquIOpcUs-LbxImuU5qFsmG3z8wQyEjaDcEa99awoFRX6dgTzeaXC8rCzImvYrzGZ02P0UmQEUG9JZLjY17q9QcYi_s9iZcq_CKiHhbb1cH6N1AahB8sW-10VKuBf7DsLxwkUv-GCDR4V1iXEXhRESWPrA",
};

const hl = { fontFamily: "Manrope, sans-serif" };

export default function CaseStudyPage({ navigate }: { navigate: (p: "home" | "casestudy") => void }) {
  return (
    <main className="pt-16 pb-24">
      {/* ─── Hero Header ─── */}
      <header className="px-8 md:px-12 mb-20 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <button onClick={() => navigate("home")} className="text-[#3d6656] text-xs uppercase tracking-[0.2em] font-bold hover:text-[#18281e] transition-colors" style={hl}>Home</button>
            <span className="text-[#c2c8c8]">/</span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#424849] font-bold" style={hl}>Case Study</span>
          </div>

          <span className="text-xs uppercase tracking-[0.3em] text-[#3d6656] font-bold mb-4 block" style={hl}>Custom Home Construction &bull; West Hollywood, Los Angeles</span>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-[#18281e] leading-[0.95] mb-8" style={hl}>
            8164 Waring Ave.
          </h1>
          <div className="flex flex-col md:flex-row gap-12 mt-12 pt-8" style={{ borderTop: "1px solid rgba(194,200,200,0.3)" }}>
            <div className="flex-1">
              <p className="text-[#424849] text-xl leading-relaxed font-medium" style={hl}>
                A ground-up custom home in West Hollywood that redefines urban luxury — raw concrete, sculptural form, and meticulous craft on one of WeHo's most sought-after streets.
              </p>
            </div>
            <div className="flex gap-16">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-2" style={hl}>Location</span>
                <span className="text-sm font-semibold text-[#18281e]" style={hl}>Los Angeles, CA</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#3d6656] font-bold mb-2" style={hl}>Completion</span>
                <span className="text-sm font-semibold text-[#18281e]" style={hl}>2023</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Primary Feature Image ─── */}
      <section className="mb-24">
        <div className="w-full h-[80vh] overflow-hidden">
          <img alt="8164 Waring Ave Exterior" className="w-full h-full object-cover" src={IMGS.hero} />
        </div>
      </section>

      {/* ─── The Vision ─── */}
      <section className="px-8 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <h2 className="text-3xl font-extrabold text-[#18281e] uppercase tracking-tight mb-6" style={hl}>The Vision</h2>
            <p className="text-[#424849] leading-relaxed text-lg mb-8" style={hl}>
              The objective was to create a sanctuary that felt entirely removed from the bustle of West Hollywood while maintaining a bold, extroverted architectural presence. The design centers on a series of interconnected volumes that maximize natural light without sacrificing privacy.
            </p>
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img alt="The Entry Experience" className="w-full h-full object-cover" src={IMGS.entry} />
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="aspect-video overflow-hidden rounded-sm mb-12">
              <img alt="Living Space" className="w-full h-full object-cover" src={IMGS.interior} />
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <span className="block h-px bg-[#c2c8c8] w-12" />
                <p className="text-sm text-[#424849] leading-relaxed" style={hl}>The interior experience is one of atmospheric calm, defined by soaring ceilings and a seamless transition between indoor and outdoor environments.</p>
              </div>
              <div className="space-y-4">
                <span className="block h-px bg-[#c2c8c8] w-12" />
                <p className="text-sm text-[#424849] leading-relaxed" style={hl}>Strategic apertures allow the Southern California sun to track across textured surfaces throughout the day.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Materials & Craft ─── */}
      <section className="bg-[#f2f4f2] py-24 mb-32">
        <div className="px-8 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-4">
              <h2 className="text-3xl font-extrabold text-[#18281e] uppercase tracking-tight mb-6" style={hl}>Materials &amp; Craft</h2>
              <ul className="space-y-6">
                {[
                  { name: "Travertine", desc: "Honed silver travertine flooring flows throughout, grounding the space in timeless texture." },
                  { name: "Rift-Sawn Oak", desc: "Custom millwork and the sculptural spiral staircase provide a warm, organic contrast." },
                  { name: "Hand-Applied Plaster", desc: "Lime-wash plaster walls capture the light with a soft, ethereal quality." },
                ].map((mat, i, arr) => (
                  <li key={mat.name} className={i < arr.length - 1 ? "pb-4" : ""} style={i < arr.length - 1 ? { borderBottom: "1px solid rgba(194,200,200,0.3)" } : {}}>
                    <span className="font-bold text-[#18281e] block uppercase text-xs tracking-widest mb-1" style={hl}>{mat.name}</span>
                    <p className="text-[#424849] text-sm" style={hl}>{mat.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-8 grid grid-cols-2 gap-6">
              <div className="aspect-square rounded-sm overflow-hidden">
                <img alt="The Helix Detail" className="w-full h-full object-cover" src={IMGS.staircase} />
              </div>
              <div className="aspect-square rounded-sm overflow-hidden">
                <img alt="Gallery Living" className="w-full h-full object-cover" src={IMGS.gallery} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Key Features ─── */}
      <section className="px-8 md:px-12 max-w-7xl mx-auto mb-32">
        <h2 className="text-3xl font-extrabold text-[#18281e] uppercase tracking-tight mb-12 text-center" style={hl}>Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="group">
            <div className="aspect-[16/9] overflow-hidden rounded-sm mb-6">
              <img alt="Illuminated Lap Pool" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={IMGS.pool} />
            </div>
            <h3 className="text-xl font-bold text-[#18281e] uppercase tracking-tight mb-3" style={hl}>Subterranean Lap Pool</h3>
            <p className="text-[#424849] leading-relaxed font-medium" style={hl}>A masterwork of engineering, the narrow lap pool is framed by sheer white-stone walls and dramatic evening lighting, creating an intimate courtyard retreat.</p>
          </div>
          <div className="group">
            <div className="aspect-[16/9] overflow-hidden rounded-sm mb-6">
              <img alt="Rooftop Deck" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={IMGS.rooftop} />
            </div>
            <h3 className="text-xl font-bold text-[#18281e] uppercase tracking-tight mb-3" style={hl}>Skyline Rooftop Lounge</h3>
            <p className="text-[#424849] leading-relaxed font-medium" style={hl}>Providing 360-degree views of the Hollywood Hills and city skyline, the rooftop deck serves as an expansive outdoor living room for high-end entertaining.</p>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="px-8">
        <div className="max-w-7xl mx-auto bg-[#18281e] relative overflow-hidden rounded-sm p-16 md:p-32 flex flex-col items-center text-center">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${IMGS.hero}')`, backgroundSize: "cover" }} />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-[#f9f9f6] mb-8 tracking-tighter" style={hl}>Bring your vision to life.</h2>
            <p className="text-[#c3c8c2] text-xl mb-12 max-w-2xl mx-auto font-medium" style={hl}>Building custom homes and luxury renovations across Los Angeles and Orange County — from West Hollywood to Newport Beach and Corona Del Mar.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="bg-white text-[#18281e] px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-opacity">Consult on a Project</button>
              <button
                onClick={() => navigate("home")}
                className="border border-white/30 text-white px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors"
              >
                More Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
