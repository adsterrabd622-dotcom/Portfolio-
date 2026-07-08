import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Laptop, Smartphone, Compass, ArrowUpRight, Play, Pause, SkipForward, SkipBack, 
  Layers, CreditCard, ChevronRight, CheckCircle2, TrendingUp, Sparkles, Volume2, 
  Heart, Eye, Maximize2, Palette, Sliders, Type, Check 
} from "lucide-react";
import { TranslationDict } from "./translations";

interface ProjectsProps {
  t: TranslationDict;
}

type ProjectId = "nexafinance" | "aurasound" | "echospace";

export default function Projects({ t }: ProjectsProps) {
  const [activeProj, setActiveProj] = useState<ProjectId>("nexafinance");

  // Project 1: NexaFinance States
  const [financePeriod, setFinancePeriod] = useState<"1W" | "1M" | "1Y">("1M");
  const [financeBalance, setFinanceBalance] = useState<number>(45290);
  const [transactions, setTransactions] = useState([
    { id: 1, type: "deposit", title: "Figma UI License", amount: 450, category: "Software", date: "Today" },
    { id: 2, type: "withdraw", title: "Stripe Client Payout", amount: 2850, category: "Business", date: "Today" },
    { id: 3, type: "deposit", title: "App Prototype Deliverable", amount: 1200, category: "Consulting", date: "Yesterday" },
  ]);
  const [amountInput, setAmountInput] = useState<string>("");

  // Project 2: AuraSound States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTrack, setCurrentTrack] = useState<number>(0);
  const [trackProgress, setTrackProgress] = useState<number>(34);
  const [liked, setLiked] = useState<boolean>(false);
  
  const tracks = [
    { title: "Grid Architecture Synth", artist: "Sakib.Lofi", duration: "2:45", color: "from-violet-500 to-indigo-500" },
    { title: "Ambient Dark Interface", artist: "Micro.Beats", duration: "3:12", color: "from-cyan-500 to-blue-500" },
    { title: "Fluid Pixel Sync", artist: "Neon.Grid", duration: "2:18", color: "from-fuchsia-500 to-purple-500" }
  ];

  // Project 3: EchoSpace States
  const [brandText, setBrandText] = useState<string>("Sakib");
  const [letterSpacing, setLetterSpacing] = useState<number>(4); // 0 to 16
  const [textTransform, setTextTransform] = useState<"uppercase" | "lowercase" | "capitalize">("uppercase");
  const [brandColor, setBrandColor] = useState<string>("#7c3aed");

  // AuraSound Progress Ticker
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setTrackProgress((prev) => {
          if (prev >= 100) {
            // Next track
            setCurrentTrack((curr) => (curr + 1) % tracks.length);
            return 0;
          }
          return prev + 1;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // SVG Chart data based on period
  const getChartPath = () => {
    switch (financePeriod) {
      case "1W":
        return "M 0 120 Q 50 150 100 80 T 200 40 T 300 110 T 400 30 L 400 200 L 0 200 Z";
      case "1M":
        return "M 0 100 Q 50 50 100 110 T 200 60 T 300 30 T 400 50 L 400 200 L 0 200 Z";
      case "1Y":
        return "M 0 140 Q 50 110 100 130 T 200 70 T 300 50 T 400 20 L 400 200 L 0 200 Z";
    }
  };

  const handleDeposit = (e: FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amountInput);
    if (isNaN(val) || val <= 0) return;
    
    setFinanceBalance(prev => prev + val);
    setTransactions(prev => [
      { id: Date.now(), type: "deposit", title: "Sandbox Deposit", amount: val, category: "Investment", date: "Just now" },
      ...prev
    ]);
    setAmountInput("");
  };

  return (
    <section id="projects" className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-950">
      
      {/* Background Orbs */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-3xs text-cyan-300 uppercase tracking-wider">Case Studies</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            {t.projectsTitle}
          </h2>
          <p className="font-sans text-slate-400 font-light text-sm md:text-base leading-relaxed">
            {t.projectsSubtitle}
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: "nexafinance", label: "NexaFinance App", icon: CreditCard, color: "hover:border-violet-500/50" },
            { id: "aurasound", label: "AuraSound Client", icon: Volume2, color: "hover:border-cyan-500/50" },
            { id: "echospace", label: "EchoSpace Studio", icon: Type, color: "hover:border-fuchsia-500/50" },
          ].map((proj) => {
            const Icon = proj.icon;
            const isSelected = activeProj === proj.id;
            return (
              <button
                key={proj.id}
                onClick={() => setActiveProj(proj.id as ProjectId)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl border text-sm font-sans transition-all cursor-pointer ${
                  isSelected 
                    ? "bg-white/10 border-white/20 text-white shadow-lg"
                    : "bg-white/[0.02] border-white/5 text-slate-400 hover:bg-white/[0.04]"
                } ${proj.color}`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-cyan-400 animate-pulse" : "text-slate-400"}`} />
                <span>{proj.label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Presentation Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block - Case Study Information */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 rounded-2xl border border-white/10 text-left bg-slate-900/40">
            <AnimatePresence mode="wait">
              {activeProj === "nexafinance" && (
                <motion.div
                  key="fin"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <span className="font-mono text-2xs uppercase tracking-wider text-violet-400 font-bold">Fintech Solution</span>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">NexaFinance</h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    A hyper-responsive wealth management dashboard prototype. It solves the friction of visual asset loading by utilizing streamlined SVG vectors and high-performance layout computations.
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-mono text-3xs uppercase text-slate-500 tracking-wider">Design Solutions</h4>
                    <ul className="space-y-2 text-xs text-slate-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                        <span>Ultra-responsive fluid SVG charting module</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                        <span>Micro-interactions on quick deposit actions</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                        <span>High contrast layout prioritizing financial reads</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex gap-4">
                    <span className="font-mono text-3xs text-slate-500">CLIENT: Nexa Corp</span>
                    <span className="font-mono text-3xs text-slate-500">ROLE: UI Design Lead</span>
                  </div>
                </motion.div>
              )}

              {activeProj === "aurasound" && (
                <motion.div
                  key="aura"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <span className="font-mono text-2xs uppercase tracking-wider text-cyan-400 font-bold">Acoustic Web UI</span>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">AuraSound</h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    A web player built to highlight fluid motion transitions. The player controls sync with continuous state feedback, creating smooth interactive rotations and adaptive audio waves.
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-mono text-3xs uppercase text-slate-500 tracking-wider">Design Solutions</h4>
                    <ul className="space-y-2 text-xs text-slate-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>3D vinyl rotational transformations</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>Interactive waveform analyzer tracking sound beats</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>Smooth color-theme shifting on song change</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex gap-4">
                    <span className="font-mono text-3xs text-slate-500">CLIENT: Aura Studio</span>
                    <span className="font-mono text-3xs text-slate-500">ROLE: Interaction Lead</span>
                  </div>
                </motion.div>
              )}

              {activeProj === "echospace" && (
                <motion.div
                  key="echo"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <span className="font-mono text-2xs uppercase tracking-wider text-fuchsia-400 font-bold">Brand Design System</span>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">EchoSpace</h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    An interactive design system sandbox representing typographic rules. It features letter-spacing configurations and live contrast ratio calculators to show pixel-level responsive grids.
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-mono text-3xs uppercase text-slate-500 tracking-wider">Design Solutions</h4>
                    <ul className="space-y-2 text-xs text-slate-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                        <span>Typographic tracking metrics and sliders</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                        <span>Real-time layout contrast validator</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                        <span>Scalable vector logo output parameters</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex gap-4">
                    <span className="font-mono text-3xs text-slate-500">CLIENT: Echo Space</span>
                    <span className="font-mono text-3xs text-slate-500">ROLE: Identity Director</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* General Action button to view all details */}
            <div className="mt-8 pt-6 border-t border-white/5 text-left">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-sans font-medium text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <span>{t.interactiveDemo}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Right Block - The actual interactive showcase playground */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-center items-center bg-slate-950/40 relative overflow-hidden min-h-[420px]">
            <div className="absolute top-4 right-4 font-mono text-[9px] text-slate-500 uppercase tracking-widest bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded">
              {activeProj.toUpperCase()}_LIVE_NODE
            </div>

            <AnimatePresence mode="wait">
              
              {/* NexaFinance Live Interaction */}
              {activeProj === "nexafinance" && (
                <motion.div
                  key="nex_play"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  className="w-full max-w-md bg-[#090d16] rounded-2xl border border-white/10 overflow-hidden text-left shadow-2xl"
                >
                  {/* Card Header */}
                  <div className="p-4 bg-slate-900/50 border-b border-white/5 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-violet-400" />
                      </div>
                      <span className="font-display font-bold text-xs text-white">Nexa Asset Tracker</span>
                    </div>
                    {/* Period filters */}
                    <div className="flex bg-black/40 rounded-lg p-0.5 border border-white/5">
                      {(["1W", "1M", "1Y"] as const).map((pr) => (
                        <button
                          key={pr}
                          onClick={() => setFinancePeriod(pr)}
                          className={`px-2.5 py-1 rounded text-[10px] font-mono transition-all cursor-pointer ${
                            financePeriod === pr 
                              ? "bg-violet-600 text-white font-bold" 
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {pr}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Core balance details */}
                  <div className="p-5 space-y-5">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">Aggregated Net Worth</div>
                      <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-1">
                        ${financeBalance.toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-sans mt-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+14.2% from last quarter</span>
                      </div>
                    </div>

                    {/* SVG Chart */}
                    <div className="relative h-28 w-full bg-slate-950/40 rounded-lg border border-white/5 overflow-hidden flex items-end">
                      {/* Grid line guidelines */}
                      <div className="absolute inset-x-0 top-1/4 border-b border-white/[0.02]" />
                      <div className="absolute inset-x-0 top-2/4 border-b border-white/[0.02]" />
                      <div className="absolute inset-x-0 top-3/4 border-b border-white/[0.02]" />

                      {/* Chart Vector Graph */}
                      <svg viewBox="0 0 400 200" className="w-full h-full text-violet-500 pointer-events-none">
                        <defs>
                          <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <motion.path
                          key={financePeriod}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          d={getChartPath()}
                          fill="url(#chart-grad)"
                          stroke="#8b5cf6"
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>

                    {/* Quick Deposit Form */}
                    <form onSubmit={handleDeposit} className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Amt e.g. 500"
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="bg-black/30 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-violet-500/50 grow placeholder:text-slate-600"
                      />
                      <button
                        type="submit"
                        className="bg-violet-600 hover:bg-violet-500 text-white font-sans text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer"
                      >
                        Deposit Fund
                      </button>
                    </form>

                    {/* Live transactions feed list */}
                    <div className="space-y-2 border-t border-white/5 pt-4">
                      <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500 mb-2">Live Logs Feed</div>
                      {transactions.map((tx) => (
                        <div key={tx.id} className="flex justify-between items-center text-xs p-2 rounded bg-white/[0.02] border border-white/[0.03]">
                          <div>
                            <div className="font-display font-medium text-white">{tx.title}</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">{tx.category} // {tx.date}</div>
                          </div>
                          <span className={`font-mono font-bold ${tx.type === 'deposit' ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {tx.type === 'deposit' ? '+' : '-'}${tx.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* AuraSound Live Interaction */}
              {activeProj === "aurasound" && (
                <motion.div
                  key="aura_play"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  className="w-full max-w-sm bg-[#080d16] rounded-2xl border border-white/10 overflow-hidden text-center p-6 shadow-2xl space-y-6"
                >
                  {/* Vinyl rotating representation */}
                  <div className="relative flex justify-center py-4">
                    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-violet-500/10 rounded-full blur-2xl" />
                    
                    <motion.div
                      animate={{ rotate: isPlaying ? 360 : 0 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="relative w-40 h-40 rounded-full bg-gradient-to-tr from-slate-950 via-zinc-900 to-slate-900 p-1 border border-white/10 shadow-2xl flex items-center justify-center cursor-pointer"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {/* Grooves */}
                      <div className="absolute inset-3 rounded-full border border-white/[0.04]" />
                      <div className="absolute inset-6 rounded-full border border-white/[0.04]" />
                      <div className="absolute inset-10 rounded-full border border-white/[0.04]" />
                      <div className="absolute inset-14 rounded-full border border-white/[0.04]" />
                      
                      {/* Album cover picture (representing dynamic image shifting) */}
                      <div className="relative w-14 h-14 rounded-full overflow-hidden bg-gradient-to-tr from-cyan-600 to-violet-600 p-[1.5px] z-10 flex items-center justify-center">
                        <div className="w-full h-full rounded-full bg-[#080d16] flex items-center justify-center font-display font-black text-white text-xs">
                          {isPlaying ? "ON" : "OFF"}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Audio visualizer wave */}
                  <div className="flex justify-center items-center gap-1 h-8">
                    {[6, 12, 18, 22, 10, 14, 20, 24, 16, 8, 12, 18, 6].map((ht, idx) => (
                      <motion.div
                        key={idx}
                        animate={{ height: isPlaying ? [ht/3, ht, ht/3] : 3 }}
                        transition={{ duration: 0.8 + idx * 0.05, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 bg-cyan-400 rounded-full"
                      />
                    ))}
                  </div>

                  {/* Track information */}
                  <div>
                    <h4 className="font-display font-bold text-white text-base truncate">{tracks[currentTrack].title}</h4>
                    <p className="font-sans text-xs text-slate-400 mt-1">{tracks[currentTrack].artist}</p>
                  </div>

                  {/* Play timeline bar */}
                  <div className="space-y-1">
                    <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer">
                      <div className="bg-gradient-to-r from-cyan-400 to-violet-500 h-full rounded-full" style={{ width: `${trackProgress}%` }} />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-slate-500">
                      <span>0:{Math.floor(trackProgress * 0.03)}</span>
                      <span>{tracks[currentTrack].duration}</span>
                    </div>
                  </div>

                  {/* Controller layout */}
                  <div className="flex items-center justify-center gap-6">
                    <button
                      onClick={() => {
                        setCurrentTrack((curr) => (curr - 1 + tracks.length) % tracks.length);
                        setTrackProgress(0);
                      }}
                      className="p-2 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <SkipBack className="w-5 h-5" />
                    </button>

                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-12 h-12 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center hover:bg-cyan-400 transition-transform hover:scale-105 shadow-lg shadow-cyan-500/20 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-5 h-5 fill-slate-950" /> : <Play className="w-5 h-5 fill-slate-950 translate-x-0.5" />}
                    </button>

                    <button
                      onClick={() => {
                        setCurrentTrack((curr) => (curr + 1) % tracks.length);
                        setTrackProgress(0);
                      }}
                      className="p-2 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <SkipForward className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Track Playlist list */}
                  <div className="border-t border-white/5 pt-4 text-left">
                    <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500 mb-2">Soundbank Queue</div>
                    <div className="space-y-1.5">
                      {tracks.map((tr, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setCurrentTrack(idx);
                            setTrackProgress(0);
                            setIsPlaying(true);
                          }}
                          className={`w-full flex justify-between items-center text-2xs p-2 rounded-lg transition-all ${
                            currentTrack === idx 
                              ? "bg-white/5 text-cyan-400 font-bold border border-white/10" 
                              : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.01]"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9px] opacity-50">0{idx+1}</span>
                            <span className="truncate">{tr.title}</span>
                          </div>
                          <span className="font-mono opacity-50">{tr.duration}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* EchoSpace Live Interaction */}
              {activeProj === "echospace" && (
                <motion.div
                  key="echo_play"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  className="w-full max-w-sm bg-[#080d16] rounded-2xl border border-white/10 overflow-hidden text-left p-6 shadow-2xl space-y-6"
                >
                  {/* Brand Vector Live Render */}
                  <div className="h-32 w-full bg-black/40 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
                    {/* Visual noise background for design feel */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px]" />
                    
                    {/* Rendered text based on customized variables */}
                    <div 
                      style={{ 
                        letterSpacing: `${letterSpacing}px`, 
                        color: brandColor,
                        textTransform: textTransform,
                        textShadow: `0 0 16px ${brandColor}50`
                      }}
                      className="font-display font-extrabold text-3xl tracking-wide transition-all"
                    >
                      {brandText || "ECHO"}
                    </div>
                  </div>

                  {/* Brand controllers */}
                  <div className="space-y-4">
                    {/* text input */}
                    <div className="space-y-1.5">
                      <label className="font-mono text-3xs text-slate-500 uppercase tracking-wider block">Logo Wordmark</label>
                      <input
                        type="text"
                        maxLength={10}
                        value={brandText}
                        onChange={(e) => setBrandText(e.target.value)}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-fuchsia-500/50"
                      />
                    </div>

                    {/* Letter spacing slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between font-mono text-3xs text-slate-500">
                        <span className="uppercase tracking-wider">Letter Spacing</span>
                        <span>{letterSpacing}px</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="16"
                        value={letterSpacing}
                        onChange={(e) => setLetterSpacing(Number(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
                      />
                    </div>

                    {/* Transform Case selector */}
                    <div className="space-y-1.5">
                      <label className="font-mono text-3xs text-slate-500 uppercase tracking-wider block">Letter Case</label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(["uppercase", "lowercase", "capitalize"] as const).map((cs) => (
                          <button
                            key={cs}
                            onClick={() => setTextTransform(cs)}
                            className={`py-1.5 rounded-lg border text-3xs font-mono transition-all cursor-pointer ${
                              textTransform === cs 
                                ? "bg-fuchsia-500/10 border-fuchsia-500/40 text-fuchsia-300 font-bold" 
                                : "bg-white/[0.01] border-white/5 text-slate-400 hover:text-white"
                            }`}
                          >
                            {cs.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Accent brand color selector */}
                    <div className="space-y-1.5">
                      <label className="font-mono text-3xs text-slate-500 uppercase tracking-wider block">Palette Token</label>
                      <div className="flex gap-2">
                        {[
                          { hex: "#7c3aed", name: "Violet" },
                          { hex: "#06b6d4", name: "Cyan" },
                          { hex: "#ec4899", name: "Pink" },
                          { hex: "#10b981", name: "Green" },
                          { hex: "#f59e0b", name: "Amber" },
                        ].map((cl) => (
                          <button
                            key={cl.hex}
                            onClick={() => setBrandColor(cl.hex)}
                            style={{ backgroundColor: cl.hex }}
                            className={`w-5 h-5 rounded-full transition-all flex items-center justify-center shrink-0 cursor-pointer ${
                              brandColor === cl.hex ? "ring-2 ring-white scale-110" : "opacity-80 hover:opacity-100"
                            }`}
                          >
                            {brandColor === cl.hex && <Check className="w-3 h-3 text-black font-bold" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
