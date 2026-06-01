import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles, Send, Phone, User } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

const FAQS: FAQItem[] = [
  {
    question: 'কীভাবে অর্ডার করবো?',
    answer: 'আপনার পছন্দের প্রোডাক্ট নির্বাচন করে WhatsApp, Instagram অথবা TikTok-এর মাধ্যমে আমাদের সাথে যোগাযোগ করুন।'
  },
  {
    question: 'অর্ডার কনফার্ম করতে কী করতে হবে?',
    answer: 'ডেলিভারি চার্জ বিকাশ/নগদে পাঠিয়ে নাম, ঠিকানা, মোবাইল নম্বর এবং প্রোডাক্টের নাম পাঠিয়ে দিন।'
  },
  {
    question: 'ডেলিভারি চার্জ কত?',
    answer: (
      <div className="space-y-2">
        <p>• ঢাকার মধ্যে: <span className="text-primary-pink font-bold">৳৫০</span></p>
        <p>• ঢাকার বাইরে: <span className="text-primary-pink font-bold">৳৯০</span></p>
      </div>
    )
  },
  {
    question: 'কতদিনে ডেলিভারি পাবো?',
    answer: 'অর্ডার কনফার্ম হওয়ার পর সাধারণত ২–৩ কার্যদিবসের মধ্যে ডেলিভারি সম্পন্ন হয়।'
  },
  {
    question: 'সারা বাংলাদেশে ডেলিভারি হয়?',
    answer: 'হ্যাঁ, TR Glowz সারা বাংলাদেশে হোম ডেলিভারি প্রদান করে।'
  },
  {
    question: 'পেমেন্ট কোথায় পাঠাবো?',
    answer: (
      <div className="p-4 bg-primary-pink/5 rounded-2xl border border-primary-pink/10">
        <p className="font-bold text-primary-pink mb-1">বিকাশ/নগদ (পার্সোনাল):</p>
        <p className="text-xl font-black tracking-widest text-dark-text">01813559239</p>
      </div>
    )
  },
  {
    question: 'কোনো সমস্যা হলে কোথায় যোগাযোগ করবো?',
    answer: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary-pink"><Phone size={18} /></div>
          <div>
            <p className="text-[10px] uppercase font-bold text-dark-text/40">WhatsApp</p>
            <p className="text-sm font-bold">01988029484</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary-pink"><User size={18} /></div>
          <div>
            <p className="text-[10px] uppercase font-bold text-dark-text/40">Instagram/TikTok</p>
            <p className="text-sm font-bold">@trglowz02</p>
          </div>
        </div>
      </div>
    )
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-pink/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass-pink text-[10px] font-black tracking-[0.2em] text-primary-pink mb-4 border border-white/50 animate-bounce">
            <Sparkles size={12} />
            <span>GET ANSWERS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-dark-text mb-4 tracking-tighter">
            {"❓ প্রায়শই জিজ্ঞাসিত প্রশ্ন".split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="inline-block mr-2"
              >
                {word}
              </motion.span>
            ))}
          </h2>
          <p className="text-dark-text/50 font-medium">আপনার যেকোনো প্রশ্নের উত্তর এখানে খুঁজে নিন। ✨</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -2 }}
                className={`rounded-[2rem] overflow-hidden transition-all duration-500 border-2 ${
                  openIndex === i 
                    ? 'bg-white shadow-[0_20px_50px_rgba(255,105,180,0.15)] border-primary-pink/10' 
                    : 'bg-white/40 border-white hover:bg-white/60 hover:shadow-xl'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                      openIndex === i ? 'bg-primary-pink text-white' : 'glass text-primary-pink group-hover:bg-primary-pink group-hover:text-white'
                    }`}>
                      <HelpCircle size={18} />
                    </div>
                    <span className={`font-extrabold text-lg transition-colors ${openIndex === i ? 'text-primary-pink' : 'text-dark-text'}`}>
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className={`text-primary-pink transition-opacity duration-300 ${openIndex === i ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'}`}
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-8 pb-8 pt-2">
                        <div className="h-[2px] w-12 bg-primary-pink/10 rounded-full mb-6" />
                        <div className="text-[#2A2A2A]/70 font-semibold leading-relaxed text-lg">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Support CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 p-2 pl-4 glass rounded-full border border-white max-w-sm mx-auto">
             <span className="text-xs font-bold text-dark-text/60">আরো প্রশ্ন আছে?</span>
             <a 
               href="#contact" 
               className="bg-primary-pink text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary-pink/20"
             >
               সরাসরি কথা বলুন
             </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
