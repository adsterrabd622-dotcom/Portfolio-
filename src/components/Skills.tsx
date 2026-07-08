import { useState } from "react";
import { motion } from "motion/react";
import { Layers, Palette, MonitorPlay, Globe2, Cpu, Code } from "lucide-react";
import { TranslationDict } from "./translations";

interface SkillsProps {
  t: TranslationDict;
}

export default function Skills({ t }: SkillsProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const capabilities = [
    {
      title: "UI Design & Systems",
      sub: "Figma Libraries, Tokens",
      pct: 98,
      desc: "Creating pixel-perfect layouts, component specifications, typography scales, and responsive design guidelines.",
      icon: Layers,
      color: "from-violet-500 to-indigo-500",
      accent: "#8b5cf6"
    },
    {
      title: "Graphic Design",
      sub: "Branding, Vectors, Posters",
      pct: 95,
      desc: "Conducting vector composition, modern posters, social media banners, and cohesive brand design kits.",
      icon: Palette,
      color: "from-cyan-500 to-blue-500",
      accent: "#06b6d4"
    },
    {
      title: "WordPress & CMS",
      sub: "Elementor, Woo, Custom Sites",
      pct: 92,
      desc: "Building highly optimized, fully responsive WordPress websites using Elementor, WooCommerce, and modern frameworks.",
      icon: Globe2,
      color: "from-fuchsia-500 to-pink-500",
      accent: "#d946ef"
    },
    {
      title: "Video Editing",
      sub: "Premiere, Audio, Transitions",
      pct: 88,
      desc: "Cutting engaging video formats, timeline design, sound mixing, color grading, and short-form social content optimization.",
      icon: MonitorPlay,
      color: "from-emerald-500 to-teal-500",
      accent: "#10b981"
    }
  ];

  const tools = [
    { name: "Figma", level: "Expert", category: "UI/UX" },
    { name: "WordPress", level: "Expert", category: "Web CMS" },
    { name: "Elementor Pro", level: "Expert", category: "Builders" },
    { name: "Adobe Photoshop", level: "Expert", category: "Graphics" },
    { name: "Adobe Illustrator", level: "Expert", category: "Vectors" },
    { name: "Adobe Premiere Pro", level: "Advanced", category: "Video Edit" },
    { name: "Tailwind CSS", level: "Advanced", category: "Code" },
    { name: "React & TS", level: "Intermediate", category: "Code" },
  ];

  return (
    <section id="skills" className="py-24 px-4 md:px-8 border-t border-white/5 bg-slate-950/20 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono text-3xs text-emerald-300 uppercase tracking-wider">Toolbelt</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            {t.skillsTitle}
          </h2>
          <p className="font-sans text-slate-400 font-light text-sm md:text-base leading-relaxed">
            {t.skillsSubtitle}
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-16">
          {capabilities.map((cp, idx) => {
            const Icon = cp.icon;
            const isHovered = hoveredIdx === idx;
            
            // Calculate SVG Circle Parameters
            const radius = 40;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = circumference - (cp.pct / 100) * circumference;

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="glass-panel p-6 rounded-2xl border border-white/10 text-left bg-[#090e18] flex flex-col justify-between transition-all duration-300 hover:border-white/20 group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Background soft color splash on hover */}
                <div 
                  style={{ backgroundColor: `${cp.accent}03` }}
                  className="absolute inset-0 transition-opacity duration-300"
                />

                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-start">
                    {/* Capability Icon */}
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${cp.color} p-[1px] flex items-center justify-center shadow-lg shadow-black/45`}>
                      <div className="w-full h-full rounded-[11px] bg-slate-950 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    {/* Animated SVG Circle Progress Gauge */}
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="32"
                          cy="32"
                          r={radius}
                          fill="transparent"
                          stroke="rgba(255,255,255,0.03)"
                          strokeWidth="3"
                        />
                        <motion.circle
                          cx="32"
                          cy="32"
                          r={radius}
                          fill="transparent"
                          stroke={cp.accent}
                          strokeWidth="4.5"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          whileInView={{ strokeDashoffset }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute font-mono text-[10px] font-bold text-white">{cp.pct}%</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-white text-base tracking-tight">{cp.title}</h3>
                    <p className="font-mono text-[10px] text-slate-500 mt-1 uppercase tracking-wider">{cp.sub}</p>
                  </div>

                  <p className="font-sans text-xs text-slate-400 font-light leading-relaxed">
                    {cp.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Tool Logos / Software list */}
        <div className="border-t border-white/5 pt-12 text-left">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <h3 className="font-display font-bold text-white text-lg">Integrated Design Ecosystem</h3>
              <p className="font-sans text-xs text-slate-400 mt-1">Tools and frameworks I leverage daily to manufacture industry-leading interactive prototypes.</p>
            </div>
            
            {/* Tech tag loops */}
            <div className="flex flex-wrap gap-2.5 max-w-2xl">
              {tools.map((tl, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 hover:bg-white/[0.04] transition-all flex items-center gap-2.5 font-sans"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <div>
                    <span className="text-white text-xs font-medium block">{tl.name}</span>
                    <span className="text-[9px] text-slate-500 font-mono mt-0.5">{tl.category} // {tl.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
