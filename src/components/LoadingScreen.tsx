import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Book, Lightbulb, Clock, Pencil, Heart, Star } from 'lucide-react';
import { BRAND_LOGO } from '../data';

export default function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  const messages = [
    "📚 আপনার স্টাডি স্পেস প্রস্তুত করা হচ্ছে...",
    "💡 প্রোডাক্টিভিটি লোড করা হচ্ছে...",
    "⏰ সময় ব্যবস্থাপনা উন্নত করা হচ্ছে...",
    "🌸 সুন্দর স্টাডি সেটআপ তৈরি করা হচ্ছে...",
    "✨ স্বাগতম TR Glowz-এ"
  ];
  
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setMsgIndex((prev) => (prev + 1) % messages.length);
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
           initial={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
           className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE4EC] via-[#FFF8FA] to-white overflow-hidden"
        >
          {/* Floating Sakura Petals & Sparkles Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * 100 + '%', 
                  y: -20, 
                  rotate: 0,
                  opacity: 0 
                }}
                animate={{ 
                  y: '110vh', 
                  rotate: 360,
                  opacity: [0, 0.6, 0] 
                }}
                transition={{ 
                  duration: Math.random() * 5 + 5, 
                  repeat: Infinity, 
                  delay: Math.random() * 5,
                  ease: "linear"
                }}
                className="absolute text-primary-pink/30"
              >
                {i % 2 === 0 ? <Heart size={12} fill="currentColor" /> : <Sparkles size={10} />}
              </motion.div>
            ))}
          </div>

          {/* Floating Study Objects */}
          <div className="absolute inset-0 pointer-events-none">
             <FloatingObject delay={0} x="15%" y="20%" icon={<Book size={40} />} />
             <FloatingObject delay={0.5} x="80%" y="15%" icon={<Lightbulb size={40} />} />
             <FloatingObject delay={1} x="10%" y="70%" icon={<Clock size={40} />} />
             <FloatingObject delay={1.5} x="75%" y="80%" icon={<Pencil size={40} />} />
             <FloatingObject delay={2} x="85%" y="45%" icon={<Star size={30} fill="#FF69B4" opacity={0.2} />} />
          </div>

          {/* Center Logo & Ring */}
          <div className="relative flex flex-col items-center z-10">
            {/* Soft Pink Ring Expansion */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.5, opacity: [0, 0.2, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-4 border-primary-pink rounded-full blur-xl"
            />

            {/* Logo container with Reflection & Glow */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotateY: 90 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
              className="relative w-[180px] md:w-[250px] lg:w-[300px] aspect-square rounded-full border-[6px] border-white shadow-[0_0_50px_rgba(255,105,180,0.3)] glass overflow-hidden mb-12 group"
            >
              <img src={BRAND_LOGO} alt="TR Glowz" className="w-full h-full object-cover" />
              
              {/* Light Reflection Sweep */}
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 translate-x-[-100%]"
              />
              
              {/* Internal Glow */}
              <div className="absolute inset-0 rounded-full border border-white/50 shadow-inner" />
            </motion.div>

            {/* Tagline Animation */}
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1, duration: 1 }}
               className="text-center"
            >
               <h1 className="text-2xl md:text-4xl font-extrabold text-dark-text tracking-tight flex items-center gap-3 drop-shadow-sm">
                 <motion.span animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="text-primary-pink">✨</motion.span>
                 <span className="bg-clip-text text-transparent bg-gradient-to-r from-dark-text via-primary-pink to-dark-text bg-[length:200%_auto] animate-gradient">
                   Study Better, Glow Better
                 </span>
                 <motion.span animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }} className="text-primary-pink">✨</motion.span>
               </h1>
            </motion.div>

            {/* Loading Indicator */}
            <div className="mt-16 relative w-64 h-1 bg-primary-pink/10 rounded-full overflow-hidden shadow-inner">
               <motion.div
                 initial={{ x: '-100%' }}
                 animate={{ x: '100%' }}
                 transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-pink to-transparent"
               />
            </div>

            {/* Loading Text */}
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 text-primary-pink font-bold text-sm md:text-base tracking-wide"
              >
                {messages[msgIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FloatingObject({ x, y, icon, delay }: { x: string; y: string; icon: React.ReactNode; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0, 0.4, 0.4, 0], 
        scale: [0.8, 1, 1.1, 0.9],
        y: [0, -40, 0],
        x: [0, 20, 0]
      }}
      transition={{ 
        duration: 8, 
        repeat: Infinity, 
        delay,
        times: [0, 0.2, 0.8, 1]
      }}
      style={{ left: x, top: y }}
      className="absolute text-primary-pink/40"
    >
      {icon}
    </motion.div>
  );
}
