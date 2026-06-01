import { motion } from 'motion/react';
import { Star, Quote, Heart } from 'lucide-react';
import { REVIEWS } from '../data';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-rose-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pink text-xs font-bold text-primary-pink mb-4"
          >
            <Heart size={14} fill="currentColor" />
            <span>LOVED BY STUDENTS</span>
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-bold text-dark-text mb-4"
          >
             কাস্টমার রিভিউ
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-pink to-accent-pink mx-auto rounded-full" />
        </div>

        <div className="relative overflow-hidden py-10">
          <motion.div 
            className="flex gap-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 40, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {[...REVIEWS, ...REVIEWS].map((review, idx) => (
              <motion.div
                key={`${review.id}-${idx}`}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex-shrink-0 w-[400px] glass p-8 rounded-[2.5rem] flex flex-col relative group border-2 border-white/40 shadow-xl"
              >
                <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-30 transition-opacity">
                   <Quote size={40} className="text-primary-pink" />
                </div>
                
                <div className="flex gap-1 mb-6">
                   {[...Array(review.rating)].map((_, i) => (
                     <motion.div
                       key={i}
                       animate={{ 
                         scale: [1, 1.2, 1],
                         opacity: [1, 0.6, 1] 
                       }}
                       transition={{ 
                         duration: 2, 
                         repeat: Infinity, 
                         delay: i * 0.2 + idx * 0.5 
                       }}
                     >
                       <Star size={18} fill="#FF69B4" className="text-primary-pink" />
                     </motion.div>
                   ))}
                </div>

                <p className="text-dark-text font-medium italic mb-8 leading-relaxed flex-grow text-lg">"{review.text}"</p>

                <div className="flex items-center gap-4">
                   <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-pink to-accent-pink flex items-center justify-center font-bold text-white text-xl shadow-lg">
                      {review.name[0]}
                   </div>
                   <div>
                      <h4 className="font-extrabold text-dark-text">{review.name}</h4>
                      <p className="text-[10px] uppercase font-black tracking-widest text-[#2A2A2A]/40 flex items-center gap-1">
                        <Heart size={10} fill="currentColor" className="text-primary-pink" /> Verified Student
                      </p>
                   </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
