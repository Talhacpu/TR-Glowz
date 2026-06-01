import { motion } from 'motion/react';
import { Image as ImageIcon, ZoomIn, Heart, Quote } from 'lucide-react';
import { GALLERY_IMAGES } from '../data';

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-rose-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary-pink/5 rounded-full blur-3xl opacity-50" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pink text-xs font-bold text-primary-pink mb-4"
          >
            <ImageIcon size={14} />
            <span>MOMENTS & AESTHETICS</span>
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-bold text-dark-text mb-4"
          >
             গ্যালারি
          </motion.h2>
          <p className="text-dark-text/50 max-w-lg mx-auto">আমাদের প্রোডাক্টগুলোর বাস্তব ঝলক দেখে নিন।</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9, rotate: idx % 2 === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ 
                y: -15, 
                rotate: idx % 2 === 0 ? 2 : -2,
                scale: 1.02
              }}
              className="relative group aspect-square rounded-[3rem] overflow-hidden glass p-4 shadow-2xl"
            >
              <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
                <img 
                  src={img} 
                  alt={`Gallery ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-pink/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                   <div className="p-4 bg-white/90 rounded-full scale-0 group-hover:scale-110 transition-transform duration-500 shadow-xl">
                      <ZoomIn className="text-primary-pink" size={32} />
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Feed Visuals */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h3 className="text-2xl font-black text-dark-text uppercase tracking-widest mb-2">Social Vibes 📸</h3>
            <p className="text-sm text-dark-text/40 font-bold">Follow us for daily study inspiration</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[...Array(4)].map((_, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="aspect-[9/16] relative group rounded-3xl overflow-hidden glass border-4 border-white"
               >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/50 flex items-center justify-center">
                        {i % 2 === 0 ? <ImageIcon size={14} className="text-white" /> : <Quote size={14} className="text-white" />}
                     </div>
                     <span className="text-[10px] text-white font-bold tracking-widest uppercase">@tr_glowz</span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <Heart size={48} fill="#FF69B4" className="text-primary-pink animate-ping" />
                  </div>
               </motion.div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}
