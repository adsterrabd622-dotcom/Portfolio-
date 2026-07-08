import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, X, Sparkles, Layers3, Compass, Cpu, MessageSquare, 
  PhoneCall, Globe, Code, ArrowUpRight 
} from "lucide-react";

import { translations } from "./components/translations";
import Hero from "./components/Hero";
import Sandbox from "./components/Sandbox";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import AiAssistant from "./components/AiAssistant";
import Contact from "./components/Contact";
import AmbientMusicPlayer from "./components/AmbientMusicPlayer";

export default function App() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScrollEvent = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScrollEvent);
    return () => window.removeEventListener("scroll", handleScrollEvent);
  }, []);

  const t = translations[lang];

  // Quick navigation handler
  const handleScroll = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navItems = [
    { id: "hero", label: t.navHome, icon: Globe },
    { id: "sandbox", label: t.navSandbox, icon: Layers3 },
    { id: "projects", label: t.navProjects, icon: Compass },
    { id: "skills", label: t.navSkills, icon: Cpu },
    { id: "ai", label: t.navAi, icon: Sparkles },
    { id: "contact", label: t.navContact, icon: PhoneCall },
  ];

  return (
    <div className={`min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-violet-600/30 selection:text-violet-200 overflow-x-hidden antialiased ${lang === "bn" ? "lang-bn" : ""}`}>
      
      {/* Dynamic Background Grid Pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      
      {/* 1. Elegant Sticky Header Navigation */}
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled 
          ? "py-3 bg-[#030712]/90 backdrop-blur-2xl border-violet-500/15 shadow-[0_10px_30px_rgba(3,7,18,0.6)]" 
          : "py-4 sm:py-5 bg-[#030712]/40 backdrop-blur-md border-white/5"
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center transition-all duration-300">
          
          {/* Logo Brand */}
          <button 
            onClick={() => handleScroll("hero")} 
            id="nav_brand_logo"
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 p-[1.5px] shadow-lg shadow-violet-600/15 flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
              <div className="w-full h-full bg-[#030712] rounded-[10px] flex items-center justify-center font-display font-black text-white text-xs tracking-tighter">
                SH
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-[#030712] animate-ping" />
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-[#030712]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-sm tracking-tight text-white block group-hover:text-cyan-400 transition-colors duration-300 bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">S.HOSSAIN</span>
                {/* Original WordPress Logo */}
                <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#21759b]/15 border border-[#21759b]/35 text-[#00a0d2] shadow-sm animate-pulse hover:animate-none hover:bg-[#21759b]/30 hover:border-[#21759b]/50 transition-all duration-300">
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-label="WordPress Logo">
                    <path d="M12.158 12.786l-2.698 7.84c.806.236 1.657.365 2.54.365 1.047 0 2.05-.176 2.986-.502-.036-.058-.069-.125-.097-.2l-2.73-7.503zm-7.66 4.316c.168.053.332.1.48.15.688.225 1.157.368 1.157.368.324.113.29.62-.036.533 0 0-.324-.097-1.077-.333l-1.04-.32c-.328-.103-.284-.61.042-.533 0 0 .15.04.474.135zm14.156-3.8c0-1.22-.437-2.065-.812-2.723-.5-.783-.97-1.442-.97-2.222 0-.88.66-1.7 1.583-1.7.042 0 .08.006.12.008-2.025-2.28-4.992-3.714-8.31-3.714-3.084 0-5.865 1.232-7.893 3.22.13.003.25.01.353.01.97 0 2.47-.116 2.47-.116.502-.028.56.71.057.766 0 0-.506.056-1.07.085l3.4 10.12 2.043-6.13-.145-.4c-.503.11-.983.167-1.442.224l3.14-9.394c-1.002-.19-2.036-.296-3.1-.296-.54 0-1.07.027-1.59.08.156.05.31.106.452.17.61.272.993.882.993 1.583 0 1.066-.757 1.94-.757 1.94s-.545.642-.986 1.258c-.623.864-1.265 1.954-1.265 3.328 0 1.237.493 2.14.938 2.855l5.63-16.342c3.483 1.053 6.012 4.29 6.012 8.114 0 2.493-1.01 4.747-2.64 6.368 1.344-.453 2.302-1.63 2.302-3.118zM12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0z"/>
                  </svg>
                  <span className="font-mono text-[7px] font-bold text-[#b1f2ff] uppercase tracking-wider">WP PRO</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="font-mono text-[8px] text-cyan-400 tracking-wider uppercase block">WordPress Expert &amp; Editor</span>
                <span className="inline-block w-1 h-1 rounded-full bg-emerald-400/80 animate-pulse" />
                <span className="font-mono text-[7px] text-emerald-400 uppercase tracking-widest block font-bold">Online</span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-white/[0.02] border border-white/5 rounded-2xl p-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                id={`nav_link_${item.id}`}
                className="relative px-4.5 py-2.5 rounded-xl text-xs font-sans font-semibold tracking-wide text-slate-400 hover:text-white hover:bg-white/[0.03] transition-all duration-300 cursor-pointer overflow-hidden group/nav"
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-0 group-hover/nav:w-3.5 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Control Utility actions */}
          <div className="flex items-center gap-3">
            
            {/* Language switch button */}
            <button
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              id="btn_lang_toggle"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-slate-300 hover:text-white transition-all text-xs font-sans font-medium cursor-pointer"
              title="Toggle Language (English / বাংলা)"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{lang === "en" ? "বাংলা" : "English"}</span>
            </button>

            {/* Direct Hire CTA - scrolls to contact */}
            <button
              onClick={() => handleScroll("contact")}
              id="header_btn_hire"
              className="relative hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-sans font-bold text-xs transition-all shadow-[0_4px_20px_rgba(124,58,237,0.25)] hover:shadow-[0_4px_25px_rgba(124,58,237,0.35)] cursor-pointer group/hire overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-transparent translate-x-[-100%] group-hover/hire:translate-x-[100%] transition-transform duration-700 ease-out" />
              <span>Hire Sakib</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover/hire:translate-x-0.5 group-hover/hire:-translate-y-0.5 transition-transform" />
            </button>

            {/* Mobile hamburger menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* 2. Responsive Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-white/5 bg-[#030712] relative z-40"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleScroll(item.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-sans font-medium text-slate-400 hover:text-white hover:bg-white/[0.03] transition-all text-left cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-2">
                <button
                  onClick={() => handleScroll("contact")}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-sans font-semibold text-xs shadow-md cursor-pointer"
                >
                  <span>Hire Sakib</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Main Sections Stream */}
      <main className="relative z-10">
        <Hero t={t} onNavigate={handleScroll} lang={lang} />
        <Sandbox t={t} />
        <Projects t={t} />
        <Skills t={t} />
        <AiAssistant t={t} />
        <Contact t={t} />
      </main>

      {/* 4. Elegant Footer */}
      <footer className="border-t border-white/5 bg-[#03060f] py-12 relative z-10 text-left">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-white text-base tracking-tight">S.HOSSAIN</span>
              <span className="font-mono text-[9px] text-cyan-400 border border-cyan-500/20 px-1.5 py-0.5 rounded uppercase">2026 Edition</span>
            </div>
            <p className="font-sans text-xs text-slate-500 font-light max-w-sm">
              Crafting state-of-the-art interactive digital experiences, responsive mobile apps, and robust SaaS layouts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-between md:justify-end gap-6 sm:items-center text-xs text-slate-500 font-sans">
            <div>
              Designed &amp; engineered with 🤍 by <strong className="text-slate-300">Sakib Hossain</strong>.
            </div>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/profile.php?id=61590490271224" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a 
                href="https://wa.me/8801925723245" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* Interactive Ambient Hindi Music Player */}
      <AmbientMusicPlayer />

    </div>
  );
}
