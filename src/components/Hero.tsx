import { motion } from "motion/react";
import { ArrowRight, Sparkles, MessageSquareCode, Layers3, Play } from "lucide-react";
import { TranslationDict } from "./translations";

interface HeroProps {
  t: TranslationDict;
  onNavigate: (section: string) => void;
  lang: "en" | "bn";
}

export default function Hero({ t, onNavigate, lang }: HeroProps) {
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
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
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
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-violet-600 to-cyan-500 blur-xl opacity-35 animate-pulse" />

            {/* Glowing Border Frame */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-violet-500/20 via-slate-700/50 to-cyan-400/20 p-[1.5px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              
              <div className="relative w-full h-full bg-[#0a0f1d] rounded-3xl overflow-hidden group">
                {/* Secondary artistic illustration on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-transparent to-transparent z-10 opacity-70 pointer-events-none" />

                {/* Sakib's actual Photo (Portrait) */}
                <img 
                  src="https://i.ibb.co/QjYTcN0v/x.jpg" 
                  alt="Sakib Hossain Portrait" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-all duration-700 scale-102 group-hover:scale-108 group-hover:rotate-1 filter brightness-95 contrast-102"
                  onError={(e) => {
                    // Fallback if image fails to load
                    e.currentTarget.src = "https://i.ibb.co/4zm9Zhr/x.png";
                  }}
                />

                {/* Overlaid Silhouette Accent for Tech-Vibe */}
                <div className="absolute inset-x-0 bottom-0 p-6 z-20 transform translate-y-1 group-hover:translate-y-0 transition-transform">
                  <div className="glass-panel px-4 py-3 rounded-xl border border-white/10 backdrop-blur-md flex items-center justify-between">
                    <div>
                      <div className="font-display font-bold text-white text-sm">Sakib Hossain</div>
                      <div className="font-sans text-xs text-cyan-400">Dhaka, Bangladesh</div>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-violet-600/30 flex items-center justify-center border border-violet-500/30">
                      <Sparkles className="w-4 h-4 text-violet-400" />
                    </div>
                  </div>
                </div>

                {/* Top Glowing Corner Accent */}
                <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-400/30 text-[10px] font-mono tracking-wider text-cyan-400 uppercase">
                  Active
                </div>
              </div>
            </div>

            {/* Floatings UI elements around portrait */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 glass-panel px-4 py-2.5 rounded-2xl border border-white/10 shadow-lg flex items-center gap-2 z-30"
            >
              <div className="w-3 h-3 rounded-full bg-violet-500 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>
              <span className="font-mono text-2xs text-white uppercase tracking-wider">Figma Expert</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-4 -right-6 glass-panel px-4 py-2.5 rounded-2xl border border-white/10 shadow-lg flex items-center gap-2 z-30"
            >
              <div className="w-3.5 h-3.5 rounded-lg bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center">
                <span className="text-[9px] text-cyan-400 font-bold font-mono">R</span>
              </div>
              <span className="font-mono text-2xs text-white uppercase tracking-wider">React Prototyping</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
