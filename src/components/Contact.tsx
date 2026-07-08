import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, Send, PhoneCall, Facebook, AlertCircle, Sparkles, 
  CheckCircle2, FileText, ClipboardList, RefreshCw 
} from "lucide-react";
import { TranslationDict } from "./translations";

interface ContactProps {
  t: TranslationDict;
}

interface ProposalReceipt {
  id: string;
  name: string;
  email: string;
  platform: string;
  handle: string;
  message: string;
  timestamp: string;
}

export default function Contact({ t }: ContactProps) {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [platform, setPlatform] = useState<string>("WhatsApp");
  const [handle, setHandle] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<ProposalReceipt | null>(null);
  const [tgNotification, setTgNotification] = useState<boolean>(false);

  // Load existing submission receipt from localStorage if present
  useEffect(() => {
    const saved = localStorage.getItem("sakib_portfolio_proposal");
    if (saved) {
      try {
        setSubmittedReceipt(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !handle.trim() || !message.trim()) return;

    setIsSubmitting(true);

    try {
      // Post to Express backend
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, platform, handle, message }),
      });

      const data = await response.json();

      if (response.ok) {
        const receipt: ProposalReceipt = {
          id: "PR-" + Math.floor(100000 + Math.random() * 900000),
          name,
          email,
          platform,
          handle,
          message,
          timestamp: new Date().toLocaleString(),
        };

        localStorage.setItem("sakib_portfolio_proposal", JSON.stringify(receipt));
        setSubmittedReceipt(receipt);
        
        // Reset form
        setName("");
        setEmail("");
        setHandle("");
        setMessage("");
      }
    } catch (err) {
      console.error("Submission failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearReceipt = () => {
    localStorage.removeItem("sakib_portfolio_proposal");
    setSubmittedReceipt(null);
  };

  const triggerTelegramAlert = () => {
    setTgNotification(true);
    setTimeout(() => setTgNotification(false), 5000);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 border-t border-white/5 bg-[#060a12] relative overflow-hidden">
      
      {/* Visual glowing meshes */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-72 h-72 rounded-full bg-cyan-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-3xs text-cyan-300 uppercase tracking-wider">Book Appointment</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            {t.contactTitle}
          </h2>
          <p className="font-sans text-slate-400 font-light text-sm md:text-base leading-relaxed">
            {t.contactSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block - Quick Social Connect CTAs */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="font-display font-semibold text-white text-lg">Direct Integrations</h3>
            <p className="font-sans text-xs sm:text-sm text-slate-400 font-light leading-relaxed mb-6">
              Skip the forms entirely and connect directly with Sakib through active communication lines. Response latency is typically under 15 minutes during standard operational hours.
            </p>

            {/* social buttons lists */}
            <div className="space-y-3">
              {/* Facebook Button */}
              <a
                href="https://www.facebook.com/profile.php?id=61590490271224"
                target="_blank"
                rel="noreferrer"
                id="contact_btn_facebook"
                className="flex items-center justify-between p-4 rounded-xl bg-blue-600/10 hover:bg-blue-600/15 border border-blue-500/20 hover:border-blue-500/40 text-white transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                    <Facebook className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-bold block">{t.facebookCTA}</span>
                    <span className="text-[10px] text-slate-500 font-mono">Sakib Hossain FB Profile</span>
                  </div>
                </div>
                <span className="font-mono text-3xs text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">CONNECT &gt;</span>
              </a>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/8801925723245?text=Hi%20Sakib%2C%20I%20saw%20your%20UI/UX%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20with%20you!"
                target="_blank"
                rel="noreferrer"
                id="contact_btn_whatsapp"
                className="flex items-center justify-between p-4 rounded-xl bg-emerald-600/10 hover:bg-emerald-600/15 border border-emerald-500/20 hover:border-emerald-500/40 text-white transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
                    <PhoneCall className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-bold block">{t.whatsappCTA}</span>
                    <span className="text-[10px] text-slate-500 font-mono">01925723245 // BD Area Code</span>
                  </div>
                </div>
                <span className="font-mono text-3xs text-emerald-400 font-semibold group-hover:translate-x-1 transition-transform">CONNECT &gt;</span>
              </a>

              {/* Telegram Button with dynamic alert */}
              <button
                onClick={triggerTelegramAlert}
                id="contact_btn_telegram"
                className="w-full flex items-center justify-between p-4 rounded-xl bg-sky-600/5 hover:bg-sky-600/10 border border-sky-500/10 hover:border-sky-500/20 text-white transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-sky-600/20 border border-sky-500/30 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-bold block text-slate-300">{t.telegramCTA}</span>
                    <span className="text-[10px] text-slate-500 font-mono">Configuring secure channel</span>
                  </div>
                </div>
                <span className="font-mono text-3xs text-slate-500 font-semibold">INFO &gt;</span>
              </button>

              {/* Telegram Floating Help Notice */}
              <AnimatePresence>
                {tgNotification && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-3 bg-sky-500/10 border border-sky-500/20 rounded-xl text-left flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <p className="font-sans text-[10px] text-sky-300 leading-normal">
                      Sakib is currently configuring his official Telegram secure channel. In the meantime, please select <strong>&quot;Telegram&quot;</strong> as your preferred platform in the booking form on the right and submit your username handle. Sakib will ping you there!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Block - The actual interactive booking engine */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              
              {/* Case 1: Receipt Screen if visitor already sent a proposal */}
              {submittedReceipt ? (
                <motion.div
                  key="receipt"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#0b101c] text-left space-y-6"
                >
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span className="font-display font-bold text-sm text-white">Proposal Transmitted</span>
                    </div>
                    <span className="font-mono text-xs text-cyan-400 font-bold">{submittedReceipt.id}</span>
                  </div>

                  <div className="space-y-4 font-sans text-xs text-slate-300 bg-black/40 p-5 rounded-xl border border-white/5">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-mono text-2xs">CLIENT NAME:</span>
                      <span className="text-white font-medium">{submittedReceipt.name}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-mono text-2xs">EMAIL ADDRESS:</span>
                      <span className="text-white font-medium">{submittedReceipt.email}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-mono text-2xs">PLATFORM DIRECT:</span>
                      <span className="text-cyan-400 font-bold">{submittedReceipt.platform} ({submittedReceipt.handle})</span>
                    </div>
                    <div className="border-t border-white/5 pt-3 mt-3">
                      <span className="text-slate-500 font-mono text-2xs block mb-1">PROJECT SCOPE SUMMARY:</span>
                      <p className="text-slate-300 leading-relaxed font-light">{submittedReceipt.message}</p>
                    </div>
                    <div className="flex justify-between items-center border-t border-white/5 pt-3 text-[10px] text-slate-500 font-mono">
                      <span>TIMESTAMP: {submittedReceipt.timestamp}</span>
                      <span>STATUS: PENDING_REVIEW</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-sans text-xs">
                      <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
                      <span>{t.contactFormSuccess}</span>
                    </div>
                    <button
                      onClick={handleClearReceipt}
                      className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-sans text-slate-300 hover:text-white transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Submit New Proposal</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                
                /* Case 2: Standard Booking Form */
                <motion.form
                  key="booking-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 text-left space-y-5 bg-[#0b101c]/60 shadow-xl"
                >
                  <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                    <ClipboardList className="w-4 h-4 text-violet-400" />
                    <span className="font-display font-bold text-xs text-white uppercase tracking-wider">Project Specification Questionnaire</span>
                  </div>

                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-3xs text-slate-400 uppercase tracking-wider block">{t.contactFormName}</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shakib Ahmed"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-violet-500/50 placeholder:text-slate-700"
                    />
                  </div>

                  {/* Email & Platform selection dual row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-3xs text-slate-400 uppercase tracking-wider block">{t.contactFormEmail}</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-violet-500/50 placeholder:text-slate-700"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-mono text-3xs text-slate-400 uppercase tracking-wider block">{t.contactFormPlatform}</label>
                      <select
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-violet-500/50 cursor-pointer"
                      >
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Facebook">Facebook Messenger</option>
                        <option value="Telegram">Telegram Handle</option>
                        <option value="Email">Standard Email</option>
                      </select>
                    </div>
                  </div>

                  {/* Platform Handle field */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-3xs text-slate-400 uppercase tracking-wider block">
                      {platform} {t.contactFormHandle}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={
                        platform === "WhatsApp" 
                          ? "e.g. 01925723245" 
                          : platform === "Facebook" 
                            ? "e.g. facebook.com/profile.php?id=..." 
                            : platform === "Telegram" 
                              ? "e.g. @shakib_tg" 
                              : "e.g. my-email@domain.com"
                      }
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-violet-500/50 placeholder:text-slate-700"
                    />
                  </div>

                  {/* Message details */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-3xs text-slate-400 uppercase tracking-wider block">{t.contactFormMessage}</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="e.g. We want to design a financial dashboard in light theme with responsive mobile mockups. Deliverables must include Figma assets and components system..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-violet-500/50 placeholder:text-slate-700 resize-none"
                    />
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-sans font-medium text-xs sm:text-sm py-3.5 rounded-xl transition-all shadow-lg shadow-violet-600/10 flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Transmitting Specification...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-violet-200" />
                        <span>{t.contactFormSubmit}</span>
                      </>
                    )}
                  </button>

                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
