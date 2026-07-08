import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sliders, Sparkles, Code, LayoutGrid, Check, RefreshCw, FileCode, CheckCircle2 } from "lucide-react";
import { TranslationDict } from "./translations";

interface SandboxProps {
  t: TranslationDict;
}

type ThemeType = "cosmic" | "minimalist" | "emerald" | "cyberpunk";
type ComponentType = "button" | "card" | "widget" | "toast";

export default function Sandbox({ t }: SandboxProps) {
  const [theme, setTheme] = useState<ThemeType>("cosmic");
  const [radius, setRadius] = useState<number>(16); // 0, 6, 16, 28
  const [glow, setGlow] = useState<number>(12); // 0px to 24px
  const [activeComp, setActiveComp] = useState<ComponentType>("widget");
  const [copied, setCopied] = useState(false);

  // Styling maps based on states
  const getThemeColors = () => {
    switch (theme) {
      case "cosmic":
        return {
          bg: "bg-[#0b0f19]",
          text: "text-white",
          accent: "#7c3aed", // violet-600
          accentText: "text-violet-400",
          accentBg: "bg-violet-600/10",
          accentBorder: "border-violet-500/30",
          cardBg: "bg-slate-900/60",
          glowColor: "rgba(124, 58, 237, 0.4)",
          textSecondary: "text-slate-400",
        };
      case "minimalist":
        return {
          bg: "bg-stone-50",
          text: "text-stone-900",
          accent: "#1c1917", // stone-900
          accentText: "text-stone-800",
          accentBg: "bg-stone-100",
          accentBorder: "border-stone-300",
          cardBg: "bg-white",
          glowColor: "rgba(0, 0, 0, 0.15)",
          textSecondary: "text-stone-500",
        };
      case "emerald":
        return {
          bg: "bg-[#041a16]",
          text: "text-emerald-50",
          accent: "#10b981", // emerald-500
          accentText: "text-emerald-400",
          accentBg: "bg-emerald-500/10",
          accentBorder: "border-emerald-500/30",
          cardBg: "bg-[#05261f]/80",
          glowColor: "rgba(16, 185, 129, 0.4)",
          textSecondary: "text-emerald-400/70",
        };
      case "cyberpunk":
        return {
          bg: "bg-zinc-950",
          text: "text-zinc-100",
          accent: "#eab308", // yellow-500
          accentText: "text-yellow-400",
          accentBg: "bg-yellow-500/10",
          accentBorder: "border-yellow-500/40",
          cardBg: "bg-zinc-900/90",
          glowColor: "rgba(234, 179, 8, 0.4)",
          textSecondary: "text-zinc-400",
        };
    }
  };

  const colors = getThemeColors();

  // Custom inline styling object for testing components
  const interactiveStyle = {
    borderRadius: `${radius}px`,
    boxShadow: glow > 0 ? `0 0 ${glow}px ${colors.glowColor}` : "none",
    borderColor: radius === 0 ? colors.accent : "rgba(255,255,255,0.08)",
  };

  // Stringified token to copy
  const tokenJson = JSON.stringify(
    {
      designSystem: "Sakib.Interactive.v1",
      token: {
        theme: theme.toUpperCase(),
        borderRadius: `${radius}px`,
        shadowGlow: `${glow}px`,
        shadowColor: colors.glowColor,
        activeComponent: activeComp,
      },
      css: `.custom-component {
  border-radius: ${radius}px;
  box-shadow: 0 0 ${glow}px ${colors.glowColor};
  background: ${theme === "minimalist" ? "#ffffff" : "#111827"};
}`
    },
    null,
    2
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(tokenJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="sandbox" className="py-20 px-4 md:px-8 border-t border-white/5 relative bg-[#070b14]/30">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4">
            <Sliders className="w-3.5 h-3.5 text-violet-400" />
            <span className="font-mono text-3xs text-violet-300 uppercase tracking-wider">UI Lab</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            {t.sandboxTitle}
          </h2>
          <p className="font-sans text-slate-400 font-light text-sm md:text-base leading-relaxed">
            {t.sandboxSubtitle}
          </p>
        </div>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block - Controls Configuration */}
          <div className="lg:col-span-5 glass-panel p-6 rounded-2xl border border-white/10 space-y-8 text-left bg-slate-950/40">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <h3 className="font-display font-semibold text-white text-base flex items-center gap-2">
                <Sliders className="w-4 h-4 text-violet-400" />
                <span>Control Panel</span>
              </h3>
              <button 
                onClick={() => {
                  setTheme("cosmic");
                  setRadius(16);
                  setGlow(12);
                  setActiveComp("widget");
                }}
                className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                title="Reset Tokens"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 1. Theme selection */}
            <div className="space-y-3">
              <label className="font-mono text-2xs text-slate-400 uppercase tracking-wider block font-medium">
                {t.sandboxTheme}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "cosmic", name: "Cosmic Dark", color: "bg-violet-600" },
                  { id: "minimalist", name: "Minimalist Light", color: "bg-stone-400" },
                  { id: "emerald", name: "Teal Forest", color: "bg-emerald-600" },
                  { id: "cyberpunk", name: "Cyberpunk Glow", color: "bg-yellow-500" },
                ].map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setTheme(th.id as ThemeType)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-sans text-left transition-all cursor-pointer ${
                      theme === th.id
                        ? "bg-white/10 border-white/20 text-white shadow-sm"
                        : "bg-white/[0.02] border-white/5 text-slate-400 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${th.color} shrink-0`} />
                    <span className="truncate">{th.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Corner radius Selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="font-mono text-2xs text-slate-400 uppercase tracking-wider block font-medium">
                  {t.sandboxRadius}
                </label>
                <span className="font-mono text-xs text-violet-400 font-semibold">{radius}px</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { value: 0, label: "0px" },
                  { value: 8, label: "8px" },
                  { value: 16, label: "16px" },
                  { value: 28, label: "28px" },
                ].map((rd) => (
                  <button
                    key={rd.value}
                    onClick={() => setRadius(rd.value)}
                    className={`py-2 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                      radius === rd.value
                        ? "bg-violet-500/20 border-violet-500/50 text-violet-300 font-bold"
                        : "bg-white/[0.02] border-white/5 text-slate-400 hover:bg-white/[0.04]"
                    }`}
                  >
                    {rd.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Glow range slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="font-mono text-2xs text-slate-400 uppercase tracking-wider block font-medium">
                  {t.sandboxGlow}
                </label>
                <span className="font-mono text-xs text-violet-400 font-semibold">{glow}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="24"
                value={glow}
                onChange={(e) => setGlow(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-violet-500"
              />
            </div>

            {/* 4. Interactive Component selector */}
            <div className="space-y-3">
              <label className="font-mono text-2xs text-slate-400 uppercase tracking-wider block font-medium">
                {t.sandboxComponent}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "widget", label: "Widget" },
                  { id: "button", label: "Button" },
                  { id: "card", label: "Card" },
                  { id: "toast", label: "Notification" },
                ].map((cp) => (
                  <button
                    key={cp.id}
                    onClick={() => setActiveComp(cp.id as ComponentType)}
                    className={`py-2 px-1 rounded-lg border text-2xs font-sans transition-all cursor-pointer ${
                      activeComp === cp.id
                        ? "bg-violet-500/20 border-violet-500/50 text-violet-300 font-bold"
                        : "bg-white/[0.02] border-white/5 text-slate-400 hover:bg-white/[0.04]"
                    }`}
                  >
                    {cp.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Block - Rendering Sandbox & Code Spec */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Live Canvas Frame */}
            <div className="glass-panel p-8 rounded-2xl border border-white/10 flex flex-col justify-center items-center min-h-[320px] relative overflow-hidden bg-slate-950/20">
              
              {/* Corner Grid Accents */}
              <div className="absolute top-4 left-4 font-mono text-3xs text-slate-500">CANVAS_01 // ACTIVE_RENDER</div>
              <div className="absolute bottom-4 left-4 font-mono text-3xs text-slate-500">THEME_MODE: {theme.toUpperCase()}</div>

              {/* Live Canvas Stage */}
              <div className="w-full flex justify-center items-center py-6">
                <AnimatePresence mode="wait">
                  
                  {/* widget components */}
                  {activeComp === "widget" && (
                    <motion.div
                      key="widget"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      style={interactiveStyle}
                      className={`w-full max-w-sm p-5 border text-left transition-all ${colors.bg} ${colors.text}`}
                    >
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">Memory Load</span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${colors.accentBg} ${colors.accentText}`}>Live API</span>
                      </div>
                      <div className="font-display text-3xl font-bold tracking-tight mb-2">98.4 GB/s</div>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-3">
                        <div className="bg-gradient-to-r from-violet-500 to-cyan-400 h-full rounded-full" style={{ width: '84%' }} />
                      </div>
                      <p className="font-sans text-xs text-slate-400 leading-snug">
                        Dynamic design parameter binding running at 60fps on local node render.
                      </p>
                    </motion.div>
                  )}

                  {/* interactive button */}
                  {activeComp === "button" && (
                    <motion.button
                      key="button"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      style={interactiveStyle}
                      className={`px-8 py-4 border text-sm font-sans font-medium transition-all flex items-center gap-2 cursor-pointer ${colors.bg} ${colors.text}`}
                    >
                      <Sparkles className="w-4 h-4 animate-spin text-amber-400" style={{ animationDuration: '4s' }} />
                      <span>Custom Design CTA</span>
                    </motion.button>
                  )}

                  {/* customizable card */}
                  {activeComp === "card" && (
                    <motion.div
                      key="card"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      style={interactiveStyle}
                      className={`w-full max-w-sm border text-left p-6 flex flex-col gap-4 overflow-hidden ${colors.bg} ${colors.text}`}
                    >
                      <div className="flex gap-4 items-center">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-400 shrink-0 flex items-center justify-center font-display font-bold text-white text-sm">
                          SH
                        </div>
                        <div>
                          <div className="font-display font-bold text-sm">Sakib Hossain</div>
                          <div className="font-sans text-xs text-slate-400">Creative Technologist</div>
                        </div>
                      </div>
                      <p className="font-sans text-xs text-slate-400 leading-relaxed">
                        I fuse visual beauty with clean architecture. Change my corner radius to see how rounding softens modern design interfaces.
                      </p>
                    </motion.div>
                  )}

                  {/* notifications toast */}
                  {activeComp === "toast" && (
                    <motion.div
                      key="toast"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      style={interactiveStyle}
                      className={`w-full max-w-xs p-4 border text-left flex items-start gap-3 shadow-2xl ${colors.bg} ${colors.text}`}
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-display font-semibold text-xs text-white">System Synchronized</div>
                        <p className="font-sans text-[11px] text-slate-400 mt-0.5">
                          Corner radius is set to <span className="font-mono text-white">{radius}px</span> successfully.
                        </p>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>

            {/* Spec / Token JSON Block */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 text-left bg-[#0c101d] flex flex-col">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
                <div className="flex items-center gap-2 font-mono text-2xs text-slate-400 uppercase tracking-wider">
                  <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Design Token Specification</span>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 font-sans text-3xs text-slate-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Code className="w-3 h-3" />
                      <span>Copy Token JSON</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono text-3xs text-cyan-200/90 leading-relaxed overflow-x-auto p-3 bg-black/30 rounded-xl max-h-[140px] scrollbar-thin">
                <code>{tokenJson}</code>
              </pre>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
