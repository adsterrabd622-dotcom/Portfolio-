import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    // Simulate API request delay
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', phone: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-24 px-4 bg-[#f4f7fb] dark:bg-[#050505] border-t border-zinc-200 dark:border-zinc-900 scroll-mt-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-xs md:text-sm font-bold text-[#0a46b5] dark:text-blue-500 uppercase tracking-widest mb-2 md:mb-3 font-bengali">যোগাযোগ করুন</h2>
          <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#022c4a] dark:text-white tracking-tight font-bengali mb-4 md:mb-6">আপনার প্রজেক্ট নিয়ে আলোচনা করুন</h3>
          <p className="text-zinc-700 dark:text-zinc-400 max-w-2xl mx-auto font-medium font-bengali text-sm md:text-lg leading-relaxed px-4">
            যেকোনো প্রশ্ন, পরামর্শ বা কাজের জন্য সরাসরি যোগাযোগ করতে পারেন। আমি যত দ্রুত সম্ভব উত্তর দেয়ার চেষ্টা করব।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-start">
          {/* Side Details card */}
          <div className="md:col-span-5 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-sm relative overflow-hidden">
            <h4 className="text-xl md:text-2xl font-bold text-[#022c4a] dark:text-white mb-6 md:mb-8 font-bengali">কন্টাক্ট ইনফো</h4>
            
            <div className="space-y-6">
              <a href="https://wa.me/01925723245" className="flex items-center gap-5 group cursor-pointer" target="_blank" rel="noopener noreferrer">
                <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center group-hover:bg-[#0a46b5] group-hover:text-white transition-colors">
                  <MessageCircle className="w-6 h-6 text-[#0a46b5] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 font-bengali">হোয়াটসঅ্যাপ</h5>
                  <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">মেসেজ পাঠান</p>
                </div>
              </a>

              <a href="mailto:skshakib4356@gmail.com" className="flex items-center gap-5 group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center group-hover:bg-[#0a46b5] group-hover:text-white transition-colors">
                  <Mail className="w-6 h-6 text-[#0a46b5] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 font-bengali">ইমেইল</h5>
                  <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">মেইল করুন</p>
                </div>
              </a>

              <a href="https://t.me/H6679_0" className="flex items-center gap-5 group cursor-pointer" target="_blank" rel="noopener noreferrer">
                <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center group-hover:bg-[#0a46b5] group-hover:text-white transition-colors">
                  <Send className="w-6 h-6 text-[#0a46b5] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 font-bengali">টেলিগ্রাম</h5>
                  <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">মেসেজ পাঠান</p>
                </div>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 bg-white dark:bg-zinc-900/30 p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-zinc-700 dark:text-zinc-300 font-bengali">আপনার নাম</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-[#f4f7fb] dark:bg-[#050505] border border-zinc-200 dark:border-zinc-800 rounded-xl px-5 py-3.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-[#0a46b5] focus:ring-1 focus:ring-[#0a46b5] transition-all font-bengali"
                    placeholder="নাম লিখুন"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-bold text-zinc-700 dark:text-zinc-300 font-bengali">ফোন নম্বর</label>
                  <input
                    type="text"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-[#f4f7fb] dark:bg-[#050505] border border-zinc-200 dark:border-zinc-800 rounded-xl px-5 py-3.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-[#0a46b5] focus:ring-1 focus:ring-[#0a46b5] transition-all font-bengali"
                    placeholder="ফোন নম্বর লিখুন"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-zinc-700 dark:text-zinc-300 font-bengali">আপনার মেসেজ</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={5}
                  className="w-full bg-[#f4f7fb] dark:bg-[#050505] border border-zinc-200 dark:border-zinc-800 rounded-xl px-5 py-3.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-[#0a46b5] focus:ring-1 focus:ring-[#0a46b5] transition-all resize-none font-bengali"
                  placeholder="কি বিষয়ে জানতে চান তা বিস্তারিত লিখুন..."
                />
              </div>

              {status === 'error' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-red-500 text-sm font-bengali">
                  <AlertCircle className="w-4 h-4" />
                  <span>অনুগ্রহ করে সবগুলো ঘর সঠিকভাবে পূরণ করুন।</span>
                </motion.div>
              )}

              {status === 'success' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-green-500 text-sm font-bengali">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>আপনার মেসেজ সফলভাবে পাঠানো হয়েছে!</span>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2 bg-[#0a46b5] hover:bg-[#08368b] text-white px-6 py-4 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed text-lg font-bold font-bengali shadow-lg hover:shadow-blue-500/30"
              >
                {status === 'submitting' ? (
                  <span className="flex items-center gap-2">পাঠানো হচ্ছে... <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /></span>
                ) : (
                  <>মেসেজ পাঠান <Send className="w-5 h-5 ml-2" /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
