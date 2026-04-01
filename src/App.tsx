import { useState } from "react";
import type { PageName, Navigate } from "./types";
import HomePage from "./pages/HomePage";
import CaseStudyPage from "./pages/CaseStudyPage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [page, setPage] = useState<PageName>("home");

  const navigate: Navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pages: Record<PageName, JSX.Element> = {
    home: <HomePage navigate={navigate} />,
    casestudy: <CaseStudyPage navigate={navigate} />,
    services: <ServicesPage navigate={navigate} />,
    about: <AboutPage navigate={navigate} />,
    contact: <ContactPage navigate={navigate} />,
  };

  return (
    <div className="min-h-screen bg-[#f9f9f6] text-[#191c1b] antialiased">
      <Nav currentPage={page} navigate={navigate} />
      {pages[page]}
      <Footer navigate={navigate} />
    </div>
  );
}

const f = { fontFamily: "Manrope, sans-serif" };

function Nav({ currentPage, navigate }: { currentPage: PageName; navigate: Navigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const linkBase = "pb-1 transition-colors duration-300 cursor-pointer";
  const active = `text-[#18281e] font-semibold border-b-2 border-[#18281e] ${linkBase}`;
  const inactive = `text-[#5b6464] hover:text-[#18281e] ${linkBase}`;

  const links: { label: string; page: PageName }[] = [
    { label: "Home", page: "home" },
    { label: "Projects", page: "casestudy" },
    { label: "Services", page: "services" },
    { label: "About", page: "about" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <nav className="sticky top-0 w-full z-50 bg-[#f9f9f6]/80 backdrop-blur-xl">
      <div className="flex justify-between items-center w-full px-5 sm:px-8 py-4 sm:py-5 max-w-7xl mx-auto">
        <button onClick={() => navigate("home")} className="text-lg sm:text-xl font-bold tracking-tighter text-[#18281e]" style={f}>
          W&amp;A
          <span className="hidden sm:inline"> — Wolpert &amp; Associates</span>
        </button>

        <div className="hidden md:flex items-center gap-10 text-base tracking-tight" style={f}>
          {links.map((link) => (
            <button key={link.page} onClick={() => navigate(link.page)} className={currentPage === link.page ? active : inactive}>
              {link.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate("contact")}
          className="hidden md:block bg-[#18281e] text-[#f4f4f1] px-6 py-2.5 rounded-sm text-sm uppercase tracking-wider font-semibold transition-all hover:opacity-80 active:scale-[0.99]"
        >
          Request Quote
        </button>

        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-[#18281e] transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[4px]" : ""}`} />
          <span className={`block h-0.5 bg-[#18281e] transition-all duration-300 ${mobileOpen ? "w-0 opacity-0" : "w-6"}`} />
          <span className={`block w-6 h-0.5 bg-[#18281e] transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[4px]" : "w-4"}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#f9f9f6] border-t border-[#e7e9e7] px-5 pt-4 pb-8 flex flex-col gap-1" style={f}>
          {links.map((link) => (
            <button
              key={link.page}
              onClick={() => { navigate(link.page); setMobileOpen(false); }}
              className={`text-left font-semibold py-3 px-2 rounded-sm transition-colors text-base ${currentPage === link.page ? "text-[#18281e] bg-[#f2f4f2]" : "text-[#5b6464]"}`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => { navigate("contact"); setMobileOpen(false); }}
            className="bg-[#18281e] text-[#f4f4f1] px-6 py-3.5 rounded-sm text-sm uppercase tracking-wider font-semibold w-full mt-4"
          >
            Request Quote
          </button>
        </div>
      )}
    </nav>
  );
}

function Footer({ navigate }: { navigate: Navigate }) {
  return (
    <footer className="bg-[#18281e] text-[#f4f4f1] w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full px-5 sm:px-8 md:px-12 py-12 md:py-16 gap-10 md:gap-8 max-w-7xl mx-auto text-sm tracking-wide" style={f}>
        {/* Brand */}
        <div className="flex flex-col gap-4 max-w-xs">
          <div className="text-lg font-black uppercase tracking-widest text-[#f9f9f6]">Wolpert &amp; Associates</div>
          <p className="text-[#c3c8c2]">
            Luxury custom home construction and renovations across Los Angeles and Orange County — the Westside, the Hills, the Coast, and beyond.
          </p>
          <p className="text-[#c3c8c2]">&copy; 2026 Wolpert &amp; Associates Construction, CA LIC #1147644</p>
        </div>

        {/* Nav */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] uppercase tracking-widest text-[#c3c8c2]/60 font-bold mb-1">Company</span>
          {(["home", "casestudy", "services", "about", "contact"] as PageName[]).map((p) => (
            <button
              key={p}
              onClick={() => navigate(p)}
              className="text-left text-[#c3c8c2] hover:text-white transition-colors"
            >
              {p === "home" ? "Home" : p === "casestudy" ? "Projects" : p === "services" ? "Services" : p === "about" ? "About" : "Contact"}
            </button>
          ))}
        </div>

        {/* Service Areas */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] uppercase tracking-widest text-[#c3c8c2]/60 font-bold mb-1">Service Areas</span>
          {["The Westside", "Hollywood & The Hills", "Coastal Orange County", "The Beach Cities", "South Orange County", "Greater LA"].map((area) => (
            <span key={area} className="text-[#c3c8c2]">{area}</span>
          ))}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] uppercase tracking-widest text-[#c3c8c2]/60 font-bold mb-1">Contact</span>
          <a href="mailto:Jeremy@wolpertbuilders.com" className="text-[#c3c8c2] hover:text-white transition-colors">Jeremy@wolpertbuilders.com</a>
          <a href="tel:+19498387535" className="text-[#c3c8c2] hover:text-white transition-colors">(949) 838-7535</a>
          <span className="text-[#c3c8c2]">Los Angeles & Orange County, CA</span>
          <div className="flex gap-4 mt-2">
            {["Privacy", "Terms"].map((link) => (
              <span key={link} className="text-[#c3c8c2]/60 hover:text-white transition-colors cursor-pointer text-xs">{link}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
