import { useState } from "react";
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

export default function App() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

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
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-violet-600/30 selection:text-violet-200 overflow-x-hidden antialiased">
      
      {/* Dynamic Background Grid Pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      
      {/* 1. Elegant Sticky Header Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#030712]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 sm:h-20 flex justify-between items-center">
          
          {/* Logo Brand */}
          <button 
            onClick={() => handleScroll("hero")} 
            id="nav_brand_logo"
            className="flex items-center gap-2 group cursor-pointer text-left"
          >
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 p-[1.5px] shadow-md shadow-violet-600/10 flex items-center justify-center">
              <div className="w-full h-full bg-[#030712] rounded-[7px] flex items-center justify-center font-display font-black text-white text-xs tracking-tighter">
                S
              </div>
            </div>
            <div>
              <span className="font-display font-bold text-sm tracking-tight text-white block">S.HOSSAIN</span>
              <span className="font-mono text-[9px] text-cyan-400 tracking-wider uppercase block">Creative UI/UX</span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                id={`nav_link_${item.id}`}
                className="px-4 py-2 rounded-xl text-xs font-sans font-medium text-slate-400 hover:text-white hover:bg-white/[0.03] transition-all cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Control Utility actions */}
          <div className="flex items-center gap-3">
            
            {/* Language switch button */}
            <button
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              id="btn_lang_toggle"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-slate-300 hover:text-white transition-all text-xs font-sans font-medium cursor-pointer"
              title="Toggle Language (English / বাংলা)"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{lang === "en" ? "বাংলা" : "English"}</span>
            </button>

            {/* Direct Hire CTA - scrolls to contact */}
            <button
              onClick={() => handleScroll("contact")}
              id="header_btn_hire"
              className="hidden sm:inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-sans font-medium text-xs transition-all shadow-sm shadow-violet-600/15 cursor-pointer"
            >
              <span>Hire Sakib</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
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

    </div>
  );
}
