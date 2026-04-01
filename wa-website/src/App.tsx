import { useState } from "react";
import HomePage from "./pages/HomePage";
import CaseStudyPage from "./pages/CaseStudyPage";

export default function App() {
  const [page, setPage] = useState<"home" | "casestudy">("home");

  const navigate = (p: "home" | "casestudy") => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f9f9f6] text-[#191c1b] antialiased">
      <Nav currentPage={page} navigate={navigate} />
      {page === "home" ? (
        <HomePage navigate={navigate} />
      ) : (
        <CaseStudyPage navigate={navigate} />
      )}
      <Footer />
    </div>
  );
}

function Nav({
  currentPage,
  navigate,
}: {
  currentPage: string;
  navigate: (p: "home" | "casestudy") => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const linkBase = "pb-1 transition-colors duration-300 cursor-pointer";
  const active = `text-[#18281e] font-semibold border-b-2 border-[#18281e] ${linkBase}`;
  const inactive = `text-[#5b6464] hover:text-[#18281e] ${linkBase}`;

  return (
    <nav className="sticky top-0 w-full z-50 bg-[#f9f9f6]/80 backdrop-blur-xl">
      <div className="flex justify-between items-center w-full px-8 py-5 max-w-7xl mx-auto">
        <button
          onClick={() => navigate("home")}
          className="text-xl font-bold tracking-tighter text-[#18281e]"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Wolpert &amp; Associates
        </button>

        <div className="hidden md:flex items-center gap-10 text-base tracking-tight" style={{ fontFamily: "Manrope, sans-serif" }}>
          <button onClick={() => navigate("home")} className={currentPage === "home" ? active : inactive}>Home</button>
          <button onClick={() => navigate("casestudy")} className={currentPage === "casestudy" ? active : inactive}>Case Studies</button>
          <span className={inactive}>Services</span>
          <span className={inactive}>About</span>
          <span className={inactive}>Contact</span>
        </div>

        <button className="hidden md:block bg-[#18281e] text-[#f4f4f1] px-6 py-2.5 rounded-sm text-sm uppercase tracking-wider font-semibold transition-all hover:opacity-80 active:scale-[0.99]">
          Request Quote
        </button>

        <button className="md:hidden flex flex-col gap-1.5" onClick={() => setMobileOpen(!mobileOpen)}>
          <span className="block w-6 h-0.5 bg-[#18281e]"></span>
          <span className="block w-6 h-0.5 bg-[#18281e]"></span>
          <span className="block w-4 h-0.5 bg-[#18281e]"></span>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#f9f9f6] px-8 pb-6 flex flex-col gap-4" style={{ fontFamily: "Manrope, sans-serif" }}>
          <button onClick={() => { navigate("home"); setMobileOpen(false); }} className="text-left text-[#18281e] font-semibold">Home</button>
          <button onClick={() => { navigate("casestudy"); setMobileOpen(false); }} className="text-left text-[#18281e] font-semibold">Case Studies</button>
          <span className="text-[#5b6464]">Services</span>
          <span className="text-[#5b6464]">About</span>
          <span className="text-[#5b6464]">Contact</span>
          <button className="bg-[#18281e] text-[#f4f4f1] px-6 py-2.5 rounded-sm text-sm uppercase tracking-wider font-semibold w-full mt-2">Request Quote</button>
        </div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-[#18281e] text-[#f4f4f1] w-full">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-12 py-16 gap-8 max-w-7xl mx-auto text-sm tracking-wide" style={{ fontFamily: "Manrope, sans-serif" }}>
        <div className="flex flex-col md:items-start gap-4 text-center md:text-left">
          <div className="text-lg font-black uppercase tracking-widest text-[#f9f9f6]">Wolpert &amp; Associates</div>
          <p className="text-[#c3c8c2] max-w-xs">Luxury custom home construction and renovations serving Los Angeles and Orange County — West Hollywood, Newport Beach, Corona Del Mar, and beyond.</p>
          <p className="text-[#c3c8c2]">&copy; 2025 Wolpert &amp; Associates Construction, CA LIC #1147644</p>
        </div>
        <div className="flex flex-wrap gap-x-12 gap-y-4 md:justify-end">
          {["Privacy", "Terms", "Sustainability", "Careers"].map((link) => (
            <span key={link} className="text-[#c3c8c2] hover:text-white hover:underline underline-offset-4 transition-all duration-200 cursor-pointer">{link}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
