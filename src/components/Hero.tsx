import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, Sparkles, MessageSquareCode, Layers3, Play, 
  FileText, Download, Printer, X, Globe, Palette, MonitorPlay, BookOpen 
} from "lucide-react";
import { TranslationDict } from "./translations";

interface HeroProps {
  t: TranslationDict;
  onNavigate: (section: string) => void;
  lang: "en" | "bn";
}

export default function Hero({ t, onNavigate, lang }: HeroProps) {
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);

  // Trigger browser print screen for PDF download simulation
  const handlePrint = () => {
    window.print();
  };
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 md:px-8 py-16 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 md:w-96 h-72 md:h-96 rounded-full bg-violet-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-72 md:w-96 h-72 md:h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] animate-grid-pulse pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column - Text Details */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-xs tracking-wider text-emerald-400 uppercase font-medium">
              {t.heroTagline}
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]"
          >
            {t.heroTitle}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 font-sans font-light leading-relaxed max-w-2xl"
          >
            {t.heroSubtitle}
          </motion.p>

          {/* Social / Contact Fast Status Block */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-3 gap-4 sm:gap-6 border-y border-white/5 py-4 w-full max-w-lg text-left"
          >
            <div>
              <div className="font-display text-2xl font-bold text-white tracking-tight">12+</div>
              <div className="font-sans text-xs text-slate-400 mt-1">Live Platforms</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white tracking-tight">50+</div>
              <div className="font-sans text-xs text-slate-400 mt-1">Interactive Prototypes</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white tracking-tight">100%</div>
              <div className="font-sans text-xs text-slate-400 mt-1">Grid Perfection</div>
            </div>
          </motion.div>

          {/* Action Callouts */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row flex-wrap gap-4 w-full"
          >
            <button
              onClick={() => onNavigate("sandbox")}
              id="hero_btn_sandbox"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-sans font-medium text-sm transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] cursor-pointer"
            >
              <Layers3 className="w-4 h-4 text-violet-200 group-hover:scale-110 transition-transform" />
              <span>{t.heroCTA1}</span>
              <ArrowRight className="w-4 h-4 text-violet-200 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate("ai")}
              id="hero_btn_ai"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 font-sans font-medium text-sm transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>{t.heroCTA2}</span>
            </button>

            <button
              onClick={() => setCvModalOpen(true)}
              id="hero_btn_cv"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600/10 hover:bg-emerald-600/25 text-emerald-400 hover:text-emerald-300 border border-emerald-500/20 hover:border-emerald-500/50 font-sans font-medium text-sm transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span>{t.downloadCV}</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column - Avatar Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
            className="relative w-72 sm:w-80 md:w-96 aspect-square rounded-3xl"
          >
            {/* Elegant Outer Interactive Glow (Moves on Hover) */}
            <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-tr from-violet-600/30 via-transparent to-cyan-500/30 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Ambient Back Pulsating Halo */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-violet-500 via-indigo-600 to-cyan-400 blur-xl opacity-30 animate-pulse" />

            {/* Glowing Double-Layer Border Frame */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-violet-500/30 via-slate-700/60 to-cyan-400/30 p-[1.5px] shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
              
              <div className="relative w-full h-full bg-[#070b14] rounded-3xl overflow-hidden group">
                
                {/* Tech/Design Fine Grid Overlay Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none z-10 opacity-60" />
                
                {/* Holographic Laser Scanner Sweep Effect */}
                <motion.div 
                  animate={{ y: ["-10%", "110%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-20 opacity-40 pointer-events-none"
                />

                {/* Micro tech specs floating numbers */}
                <div className="absolute top-4 left-4 z-20 font-mono text-[8px] text-violet-400/60 tracking-wider pointer-events-none select-none">
                  SYS_INIT // RES_2026
                </div>

                {/* Vignette & Color Splash overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/30 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/5 via-transparent to-cyan-400/5 z-10 pointer-events-none" />

                {/* Cyber Focus Brackets / Corner Targets */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-violet-500/70 z-20 rounded-tl-sm pointer-events-none" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-cyan-400/70 z-20 rounded-tr-sm pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-violet-500/70 z-20 rounded-bl-sm pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-cyan-400/70 z-20 rounded-br-sm pointer-events-none" />

                {/* Sakib's Portrait Image */}
                <img 
                  src="https://i.ibb.co/NdxGm6rB/x.jpg" 
                  alt="Sakib Hossain Portrait" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_30%] transition-all duration-700 scale-102 group-hover:scale-[1.07] group-hover:rotate-0.5 filter brightness-105 contrast-[1.03] saturate-[1.05]"
                  onError={(e) => {
                    e.currentTarget.src = "https://i.ibb.co/NdxGm6rB/x.jpg";
                  }}
                />

                {/* Overlaid Modern Design Specs Badge */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-20 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="glass-panel px-4 py-3.5 rounded-2xl border border-white/10 backdrop-blur-lg bg-slate-950/80 flex items-center justify-between shadow-2xl">
                    <div className="text-left">
                      <div className="font-display font-bold text-white text-sm tracking-tight flex items-center gap-1.5">
                        <span>Sakib Hossain</span>
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-wider text-slate-400 mt-0.5">Dhaka, Bangladesh</div>
                    </div>
                    <div className="h-8.5 w-8.5 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 p-[1px] flex items-center justify-center">
                      <div className="w-full h-full rounded-[11px] bg-slate-950 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modern Indicator Badge with Ping Animation */}
                <div className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/90 border border-emerald-500/30 text-[9px] font-mono tracking-wider text-emerald-400 font-bold uppercase backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Interactive Portfolio</span>
                </div>
              </div>
            </div>

            {/* WordPress Specialist Floating Badge */}
            <motion.div 
              animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute -top-6 -right-5 sm:-right-8 glass-panel px-3.5 py-2.5 rounded-2xl border border-blue-500/20 bg-slate-950/90 shadow-[0_15px_30px_rgba(33,117,155,0.15)] flex items-center gap-2 z-30"
            >
              <div className="w-5 h-5 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.158 12.786l-2.698 7.84c.806.236 1.657.365 2.54.365 1.047 0 2.05-.176 2.986-.502-.036-.058-.069-.125-.097-.2l-2.73-7.503zm-7.66 4.316c.168.053.332.1.48.15.688.225 1.157.368 1.157.368.324.113.29.62-.036.533 0 0-.324-.097-1.077-.333l-1.04-.32c-.328-.103-.284-.61.042-.533 0 0 .15.04.474.135zm14.156-3.8c0-1.22-.437-2.065-.812-2.723-.5-.783-.97-1.442-.97-2.222 0-.88.66-1.7 1.583-1.7.042 0 .08.006.12.008-2.025-2.28-4.992-3.714-8.31-3.714-3.084 0-5.865 1.232-7.893 3.22.13.003.25.01.353.01.97 0 2.47-.116 2.47-.116.502-.028.56.71.057.766 0 0-.506.056-1.07.085l3.4 10.12 2.043-6.13-.145-.4c-.503.11-.983.167-1.442.224l3.14-9.394c-1.002-.19-2.036-.296-3.1-.296-.54 0-1.07.027-1.59.08.156.05.31.106.452.17.61.272.993.882.993 1.583 0 1.066-.757 1.94-.757 1.94s-.545.642-.986 1.258c-.623.864-1.265 1.954-1.265 3.328 0 1.237.493 2.14.938 2.855l5.63-16.342c3.483 1.053 6.012 4.29 6.012 8.114 0 2.493-1.01 4.747-2.64 6.368 1.344-.453 2.302-1.63 2.302-3.118zM12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0z"/>
                </svg>
              </div>
              <div className="text-left">
                <span className="font-sans font-bold text-[10px] text-white block leading-none">WordPress</span>
                <span className="font-mono text-[8px] text-slate-500 block mt-0.5">CMS Developer</span>
              </div>
            </motion.div>

            {/* Photoshop Graphic Design Floating Badge */}
            <motion.div 
              animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
              className="absolute -bottom-6 -left-5 sm:-left-8 glass-panel px-3.5 py-2.5 rounded-2xl border border-cyan-500/20 bg-slate-950/90 shadow-[0_15px_30px_rgba(0,115,170,0.15)] flex items-center gap-2 z-30"
            >
              <div className="w-5 h-5 rounded bg-[#001c3d] border border-[#00a8ff] flex items-center justify-center font-mono font-black text-[9px] text-[#00a8ff]">
                Ps
              </div>
              <div className="text-left">
                <span className="font-sans font-bold text-[10px] text-white block leading-none">Photoshop</span>
                <span className="font-mono text-[8px] text-slate-500 block mt-0.5">Graphic Design</span>
              </div>
            </motion.div>

            {/* Adobe Illustrator Vector Art Floating Badge */}
            <motion.div 
              animate={{ y: [0, 7, 0], rotate: [0, -2, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2.1 }}
              className="absolute top-1/4 -left-12 sm:-left-16 glass-panel px-3 py-2.5 rounded-2xl border border-amber-500/20 bg-slate-950/90 shadow-[0_15px_30px_rgba(245,158,11,0.12)] flex items-center gap-2 z-30"
            >
              <div className="w-5 h-5 rounded bg-[#261300] border border-[#ff9a00] flex items-center justify-center font-mono font-black text-[9px] text-[#ff9a00]">
                Ai
              </div>
              <div className="text-left">
                <span className="font-sans font-bold text-[10px] text-white block leading-none">Illustrator</span>
                <span className="font-mono text-[8px] text-slate-500 block mt-0.5">Vector Arts</span>
              </div>
            </motion.div>

            {/* Adobe Premiere Pro Video Editing Floating Badge */}
            <motion.div 
              animate={{ y: [0, -7, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 2.8 }}
              className="absolute top-1/2 -right-12 sm:-right-16 glass-panel px-3 py-2.5 rounded-2xl border border-violet-500/20 bg-slate-950/90 shadow-[0_15px_30px_rgba(139,92,246,0.12)] flex items-center gap-2 z-30"
            >
              <div className="w-5 h-5 rounded bg-[#1d0033] border border-[#ea00ff] flex items-center justify-center font-mono font-black text-[9px] text-[#ea00ff]">
                Pr
              </div>
              <div className="text-left">
                <span className="font-sans font-bold text-[10px] text-white block leading-none">Premiere Pro</span>
                <span className="font-mono text-[8px] text-slate-500 block mt-0.5">Video Editor</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Elegant Interactive printable CV Modal */}
      <AnimatePresence>
        {cvModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto print:absolute print:inset-0 print:bg-white print:p-0"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-[#0b101d] border border-white/10 rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl overflow-hidden print:border-none print:shadow-none print:bg-white print:text-black print:p-0 print:rounded-none"
            >
              {/* Decorative Glow elements (Hidden during print) */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-emerald-500/5 blur-[80px] pointer-events-none print:hidden" />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-violet-600/5 blur-[80px] pointer-events-none print:hidden" />

              {/* Modal Top Controls (Hidden during print) */}
              <div className="flex justify-between items-center pb-4 border-b border-white/5 print:hidden">
                <div className="flex items-center gap-2">
                  <FileText className="w-4.5 h-4.5 text-emerald-400" />
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-300">Curriculum Vitae</span>
                </div>
                <div className="flex items-center gap-2">
                  {/* Print / Save button */}
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-[11px] font-sans font-semibold text-emerald-300 hover:text-emerald-200 transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / Save PDF</span>
                  </button>
                  {/* Close button */}
                  <button
                    onClick={() => setCvModalOpen(false)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* CV Body Content */}
              <div className="space-y-6 text-left font-sans text-xs print:text-black">
                
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-5 print:border-slate-200">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white print:text-black">SAKIB HOSSAIN</h2>
                    <p className="font-mono text-3xs sm:text-2xs text-emerald-400 font-bold uppercase tracking-widest mt-1 flex flex-wrap gap-x-2 gap-y-1 print:text-slate-700">
                      <span>Graphic Designer</span>
                      <span className="text-slate-600">•</span>
                      <span>WordPress Specialist</span>
                      <span className="text-slate-600">•</span>
                      <span>Video Editor</span>
                      <span className="text-slate-600">•</span>
                      <span>Student</span>
                    </p>
                  </div>
                  
                  {/* Direct Contact info block */}
                  <div className="space-y-1 text-slate-400 print:text-black">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-3xs text-slate-500 print:text-slate-600">PHONE/WA:</span>
                      <a href="https://wa.me/8801925723245" className="font-medium text-white hover:text-emerald-400 print:text-black print:no-underline underline transition-colors">+88 01925 723245</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-3xs text-slate-500 print:text-slate-600">FACEBOOK:</span>
                      <a href="https://www.facebook.com/profile.php?id=61590490271224" target="_blank" rel="noreferrer" className="font-medium text-white hover:text-emerald-400 print:text-black print:no-underline underline transition-colors">Sakib Profile</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-3xs text-slate-500 print:text-slate-600">LOCATION:</span>
                      <span className="font-medium text-slate-300 print:text-black">Dhaka, Bangladesh</span>
                    </div>
                  </div>
                </div>

                {/* Professional Objective */}
                <div className="space-y-2">
                  <h3 className="font-display text-sm font-bold text-white tracking-tight flex items-center gap-2 border-b border-white/5 pb-1 print:text-black print:border-slate-200">
                    <BookOpen className="w-3.5 h-3.5 text-violet-400 print:hidden" />
                    <span>Career Objective</span>
                  </h3>
                  <p className="text-slate-300 leading-relaxed font-light print:text-slate-800 text-xs">
                    An ambitious and highly collaborative student, freelance graphic designer, WordPress developer, and video editor. Experienced in generating engaging social media artwork, designing customized brand guidelines, producing high-impact video edits, and launching responsive WordPress websites utilizing Elementor. Focused on delivering premium visuals and code prototypes that resonate with digital audiences.
                  </p>
                </div>

                {/* Focus Areas & Competency Domains */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Left Column: Key domains */}
                  <div className="space-y-4">
                    <h3 className="font-display text-sm font-bold text-white tracking-tight flex items-center gap-2 border-b border-white/5 pb-1 print:text-black print:border-slate-200">
                      <Palette className="w-3.5 h-3.5 text-cyan-400 print:hidden" />
                      <span>Specialized Expertise</span>
                    </h3>
                    
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-sans font-bold text-slate-200 print:text-black">Graphic Design &amp; Brand Systems</h4>
                        <p className="text-slate-400 print:text-slate-700 leading-relaxed mt-0.5 font-light">Custom vectors, poster design, aesthetic Facebook profile layouts, and visual layouts paired with modern typography tokens.</p>
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-slate-200 print:text-black">WordPress Development &amp; Setup</h4>
                        <p className="text-slate-400 print:text-slate-700 leading-relaxed mt-0.5 font-light">Custom landing pages, Elementor Pro design integration, speed optimization, and responsive mobile CMS adjustments.</p>
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-slate-200 print:text-black">Cinematic Video Editing</h4>
                        <p className="text-slate-400 print:text-slate-700 leading-relaxed mt-0.5 font-light">Premium timeline cuts, sound effects mixing, color grading, and dynamic text typography transitions optimized for social content.</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Experience, Education & Tools */}
                  <div className="space-y-4">
                    <h3 className="font-display text-sm font-bold text-white tracking-tight flex items-center gap-2 border-b border-white/5 pb-1 print:text-black print:border-slate-200">
                      <Globe className="w-3.5 h-3.5 text-indigo-400 print:hidden" />
                      <span>Profile &amp; Education</span>
                    </h3>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between font-sans">
                          <strong className="text-slate-200 print:text-black">Student &amp; Independent Professional</strong>
                          <span className="font-mono text-3xs text-emerald-400 print:text-slate-700">Ongoing</span>
                        </div>
                        <p className="text-slate-400 print:text-slate-700 leading-relaxed mt-0.5 font-light">Pursuing active academic education while designing creative content for private projects and digital agency briefs.</p>
                      </div>
                      
                      <div>
                        <h4 className="font-sans font-bold text-slate-200 print:text-black">Primary Toolchain</h4>
                        <div className="flex flex-wrap gap-1.5 mt-1.5 print:text-black">
                          {["Figma", "WordPress", "Elementor Pro", "Adobe Photoshop", "Adobe Illustrator", "Premiere Pro", "CapCut Pro"].map((tl, index) => (
                            <span 
                              key={index} 
                              className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[9px] text-slate-300 print:bg-slate-100 print:text-black print:border-slate-200"
                            >
                              {tl}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Footer Section inside modal */}
                <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 font-mono text-[9px] print:border-slate-200 print:text-slate-600">
                  <span>VERIFICATION CODE: SH-RES-2026</span>
                  <span>PREVIEW PRINT-READY MODE ACTIVE</span>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
