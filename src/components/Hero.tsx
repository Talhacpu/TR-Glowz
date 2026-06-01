import { motion } from 'motion/react';
import { MessageCircle, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PRODUCTS, CONTACT_INFO, BRAND_LOGO } from '../data';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-pink/20 rounded-full blur-[100px] floating-shape" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-pink/15 rounded-full blur-[120px] floating-shape" style={{ animationDelay: '2s' }} />
      
      {/* Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="sparkle"
            style={{
              width: Math.random() * 6 + 2 + 'px',
              height: Math.random() * 6 + 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDuration: Math.random() * 5 + 3 + 's',
              animationDelay: Math.random() * i + 's',
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-pink text-xs font-black text-primary-pink mb-8 border border-white/50"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>বাংলাদেশের শিক্ষার্থীদের জন্য প্রিমিয়াম স্টাডি এক্সেসরিজ</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-8xl font-extrabold text-[#2A2A2A] leading-[1.1] mb-8 tracking-tighter">
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-[0.2em]">
                {"আপনার স্টাডি ডেস্ককে".split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-[0.2em]">
                <span className="text-primary-pink flex gap-x-[0.2em]">
                  {"সুন্দর".split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (i + 3) * 0.1, ease: "easeOut" }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                {"ও প্রোডাক্টিভ করুন".split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (i + 4) * 0.1, ease: "easeOut" }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </h1>
            
            <p className="text-lg md:text-2xl text-[#2A2A2A]/70 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              TR Glowz নিয়ে এসেছে শিক্ষার্থীদের জন্য আধুনিক ও প্রিমিয়াম স্টাডি ল্যাম্প, ডিজিটাল স্টপওয়াচ এবং প্রয়োজনীয় এক্সেসরিজ, যা আপনার পড়াশোনাকে করবে আরও কার্যকর। ✨
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-16 justify-center lg:justify-start">
              <a href={CONTACT_INFO.whatsappLink} className="btn-primary py-6 px-10 text-lg shadow-2xl shadow-primary-pink/20 hover:scale-105 active:scale-95 transition-all">
                <MessageCircle size={24} />
                <span>WhatsApp-এ অর্ডার করুন</span>
              </a>
              <a href="#products" className="btn-outline py-6 px-10 text-lg hover:bg-primary-pink/5 hover:border-primary-pink transition-all">
                <span>📚 প্রোডাক্ট দেখুন</span>
              </a>
            </div>

            {/* Trust Section / Info Card */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
               className="bg-white/40 border border-white/60 backdrop-blur-lg rounded-[2.5rem] p-8 space-y-4 max-w-md mx-auto lg:mx-0 shadow-xl"
            >
              <h3 className="text-sm font-black uppercase tracking-widest text-primary-pink">ডেলিভারি তথ্য 🚚</h3>
              <p className="text-sm text-[#2A2A2A]/80 leading-relaxed font-semibold">
                সারা বাংলাদেশে হোম ডেলিভারি: ঢাকার মধ্যে <span className="text-primary-pink">৳৫০</span> ও ঢাকার বাইরে <span className="text-primary-pink">৳৯০</span>। ২–৩ দিনের মধ্যে আপনার হাতে পৌঁছে যাবে।
              </p>
              <div className="flex justify-between items-center pt-2">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-pink-${100 + i * 100}`} />
                  ))}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2A2A2A]/40">
                  +৫০ জন শিক্ষার্থী আজ অর্ডার করেছেন
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 w-full aspect-square rounded-[3rem] overflow-hidden glass p-4 shadow-2xl">
              <div className="w-full h-full rounded-[2.5rem] overflow-hidden relative group">
                 <img 
                   src={PRODUCTS[0].image} 
                   alt={PRODUCTS[0].name} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-primary-pink/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 
                 {/* Floating Card */}
                 <motion.div 
                   animate={{ y: [0, -10, 0] }}
                   transition={{ duration: 3, repeat: Infinity }}
                   className="absolute bottom-6 left-6 right-6 p-4 glass rounded-2xl flex items-center justify-between shadow-2xl"
                 >
                    <div>
                      <p className="text-[10px] uppercase font-bold text-primary-pink tracking-widest">Featured Item</p>
                      <p className="font-bold text-dark-text">{PRODUCTS[0].name}</p>
                    </div>
                    <div className="font-bold text-primary-pink text-lg">৳{PRODUCTS[0].price}</div>
                 </motion.div>
              </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-soft-pink rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary-pink rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
