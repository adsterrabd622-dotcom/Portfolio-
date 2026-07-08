import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, MessageSquare, ShieldAlert, Check, HelpCircle } from "lucide-react";
import { TranslationDict } from "./translations";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
}

interface AiAssistantProps {
  t: TranslationDict;
}

export default function AiAssistant({ t }: AiAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Assalamu Alaikum! I am Sakib Hossain's custom AI Design Advocate. I can answer any questions you have about Sakib's design process, services, contact channels, or even help you draft a design brief. How can I help you today?"
    }
  ]);
  const [input, setInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [configError, setConfigError] = useState<string | null>(null);
  const [apiWarning, setApiWarning] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (messageText: string) => {
    if (!messageText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString() + "-user",
      sender: "user",
      text: messageText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    setConfigError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: messageText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An unexpected error occurred.");
      }

      if (data.isDemoFallback) {
        setApiWarning(data.apiKeyError || "Active: Smart Fallback Responder");
      } else {
        setApiWarning(null);
      }

      const assistantMsg: Message = {
        id: Date.now().toString() + "-assistant",
        sender: "assistant",
        text: data.reply,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setConfigError(err.message || "Failed to communicate with the design server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai" className="py-24 px-4 md:px-8 border-t border-white/5 bg-[#080d17]/40 relative">
      {/* Visual background accents */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span className="font-mono text-3xs text-violet-300 uppercase tracking-wider">AI Integration</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            {t.aiTitle}
          </h2>
          <p className="font-sans text-slate-400 font-light text-sm leading-relaxed">
            {t.aiSubtitle}
          </p>
        </div>

        {/* Chat UI Card */}
        <div className="glass-panel border border-white/10 rounded-2xl bg-slate-950/40 shadow-2xl overflow-hidden flex flex-col h-[550px] relative">
          
          {/* Active Model Indicator Header */}
          <div className="p-4 bg-slate-900/50 border-b border-white/5 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <div>
                <span className="font-display font-bold text-xs text-white">Sakib_Advocate_v2.5</span>
                <span className="font-mono text-[9px] text-slate-500 ml-2">MODEL: GEMINI-3.5-FLASH</span>
              </div>
            </div>
            <div className="px-2.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[9px] text-slate-400 uppercase tracking-widest">
              Online
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="grow p-6 overflow-y-auto space-y-4 scrollbar-thin">
            
            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"} w-full`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm font-sans text-left leading-relaxed ${
                      isUser
                        ? "bg-violet-600 text-white rounded-tr-none shadow-md shadow-violet-600/10"
                        : "bg-white/[0.04] border border-white/5 text-slate-200 rounded-tl-none"
                    }`}
                  >
                    {/* Rich text line break replacement */}
                    <div className="whitespace-pre-line">{msg.text}</div>
                  </div>
                </div>
              );
            })}

            {/* Response Loader */}
            {isLoading && (
              <div className="flex justify-start w-full">
                <div className="bg-white/[0.04] border border-white/5 rounded-2xl rounded-tl-none px-4 py-3 text-left flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" />
                </div>
              </div>
            )}

            {/* Error notifications */}
            {configError && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-left flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-xs text-red-200">AI Service Alert</div>
                  <p className="font-sans text-2xs text-red-300 mt-1">
                    Failed to request response from portfolio backend. Please verify your <code className="bg-black/30 px-1 py-0.5 rounded font-mono font-bold">GEMINI_API_KEY</code> environment secret inside AI Studio settings panel.
                  </p>
                </div>
              </div>
            )}

            {/* API Warning for leaked or offline keys */}
            {apiWarning && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl text-left flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-xs text-amber-200">System Advisory: Gemini Key Status</div>
                  <p className="font-sans text-2xs text-amber-300 mt-1">
                    {apiWarning} A smart local portfolio fallback has been automatically engaged so that clients can still query details, check project channels, and connect with Sakib.
                  </p>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-6 py-3 border-t border-white/5 bg-slate-950/20 overflow-x-auto whitespace-nowrap shrink-0 flex gap-2 scrollbar-none scroll-smooth">
            {[
              t.aiQuickPrompt1,
              t.aiQuickPrompt2,
              t.aiQuickPrompt3,
            ].map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(qp)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-2xs font-sans text-slate-300 hover:text-white transition-all cursor-pointer shrink-0"
              >
                <HelpCircle className="w-3.5 h-3.5 text-violet-400" />
                <span>{qp}</span>
              </button>
            ))}
          </div>

          {/* Message input field */}
          <div className="p-4 border-t border-white/5 bg-slate-900/40 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder={t.aiPlaceholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-violet-500/50 grow disabled:opacity-50 placeholder:text-slate-600"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-violet-600 hover:bg-violet-500 disabled:bg-white/5 disabled:text-slate-500 text-white p-3 rounded-xl transition-all flex items-center justify-center shrink-0 cursor-pointer shadow-md shadow-violet-600/10"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
