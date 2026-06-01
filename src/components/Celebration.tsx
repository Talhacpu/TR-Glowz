import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

export default function Celebration({ active }: { active: boolean }) {
  if (!active) return null;

  const particles = [...Array(30)].map((_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 400,
    y: -(Math.random() * 400 + 100),
    rotate: Math.random() * 360,
    scale: Math.random() * 1.5 + 0.5,
    type: i % 3 === 0 ? 'sparkle' : i % 3 === 1 ? 'heart' : 'petal'
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-[110] flex items-center justify-center">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
            animate={{ 
              opacity: 0, 
              x: p.x, 
              y: p.y, 
              scale: p.scale,
              rotate: p.rotate 
            }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute text-primary-pink"
          >
            {p.type === 'sparkle' ? <Sparkles size={24} /> : 
             p.type === 'heart' ? <Heart size={20} fill="currentColor" /> :
             <div className="text-2xl">🌸</div>}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
