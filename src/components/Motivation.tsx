import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote as QuoteIcon, Sparkles } from 'lucide-react';
import { QUOTES } from '../data';

export default function Motivation() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((p) => (p + 1) % QUOTES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 relative">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-gradient-to-r from-primary-pink to-accent-pink rounded-[2.5rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
          {/* Decorative bubble */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex flex-col justify-center items-center min-h-[300px]">
            <QuoteIcon size={64} className="text-white/20 absolute -top-10 -left-6" fill="currentColor" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <h3 className="text-2xl md:text-4xl font-bold italic leading-tight drop-shadow-lg">
                  "{QUOTES[index].text}"
                </h3>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-12">
              {QUOTES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === i ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
