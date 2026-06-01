import { motion } from 'motion/react';
import { MessageCircle, Instagram, Youtube, Mail, ExternalLink, Sparkles } from 'lucide-react';
import { CONTACT_INFO, BRAND_LOGO } from '../data';

export default function Contact() {
  const socialCards = [
    {
      name: 'WhatsApp',
      handle: CONTACT_INFO.whatsapp,
      icon: <MessageCircle size={32} />,
      link: CONTACT_INFO.whatsappLink,
      color: 'bg-whatsapp-green',
      glow: 'shadow-whatsapp-green/20'
    },
    {
      name: 'Instagram',
      handle: CONTACT_INFO.instagram,
      icon: <Instagram size={32} />,
      link: CONTACT_INFO.instagramLink,
      color: 'bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600',
      glow: 'shadow-pink-500/20'
    },
    {
      name: 'TikTok',
      handle: CONTACT_INFO.tiktok,
      icon: <Youtube size={32} />,
      link: CONTACT_INFO.tiktokLink,
      color: 'bg-black',
      glow: 'shadow-black/20'
    }
  ];

  return (
    <section id="contact" className="py-24 relative bg-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-rose-white to-white" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none">
         <div className="w-full h-full border-[1px] border-primary-pink rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pink text-xs font-bold text-primary-pink mb-4"
          >
            <Mail size={14} />
            <span>LET'S CONNECT</span>
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-bold text-dark-text mb-4"
          >
             যোগাযোগ করুন
          </motion.h2>
          <p className="text-dark-text/50 max-w-lg mx-auto">আমরা সবসময় আপনার সহায়তায় প্রস্তুত আছি। নিচের মাধ্যমে আমাদের সাথে যোগাযোগ করুন।</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
           {socialCards.map((card, idx) => (
             <motion.a
               key={card.name}
               href={card.link}
               target="_blank"
               rel="noopener noreferrer"
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               className="group"
             >
                <div className={`p-8 rounded-[2.5rem] glass hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-primary-pink/10 shadow-xl ${card.glow}`}>
                   <div className={`w-16 h-16 rounded-2xl ${card.color} text-white flex items-center justify-center mb-6 shadow-lg transform group-hover:rotate-12 transition-transform`}>
                      {card.icon}
                   </div>
                   <h3 className="text-xl font-bold mb-2">{card.name}</h3>
                   <div className="flex items-center justify-between text-dark-text/50">
                      <span className="font-medium">{card.handle}</span>
                      <ExternalLink size={16} className="group-hover:text-primary-pink transition-colors" />
                   </div>
                </div>
             </motion.a>
           ))}
        </div>

        {/* CTA Section */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="mt-24 p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-primary-pink to-accent-pink text-white text-center relative overflow-hidden shadow-2xl"
        >
           {/* Animated blobs in CTA */}
           <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse" />
           <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse" />

           <div className="relative z-10">
              <Sparkles className="mx-auto mb-8 opacity-60" size={48} />
              <h2 className="text-3xl md:text-5xl font-bold mb-6">আপনার স্টাডি সেটআপকে <br />আরও সুন্দর করতে আজই অর্ডার করুন</h2>
              <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">হাজারো শিক্ষার্থী আমাদের এক্সেসরিজ ব্যবহার করে তাদের পড়াশোনাকে করে তুলছে আনন্দময়। আপনি কেন পিছিয়ে থাকবেন?</p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                 <a href={CONTACT_INFO.whatsappLink} className="bg-white text-primary-pink px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-3 group">
                   <MessageCircle size={24} />
                   <span>WhatsApp-এ অর্ডার করুন</span>
                 </a>
                 <div className="flex gap-4 justify-center">
                    <a href={CONTACT_INFO.instagramLink} className="p-5 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all">
                       <Instagram size={24} />
                    </a>
                    <a href={CONTACT_INFO.tiktokLink} className="p-5 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all">
                       <Youtube size={24} />
                    </a>
                 </div>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 bg-white/40 backdrop-blur-md border-t border-light-pink text-[10px] uppercase font-bold tracking-widest text-dark-text/50">
       <div className="container mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row gap-6 text-center md:text-left">
             <span>© 2026 TR Glowz</span>
             <span>বাংলাদেশি শিক্ষার্থীদের জন্য আস্থার স্টোর</span>
          </div>
          
          <div className="flex items-center gap-6">
             <a href={CONTACT_INFO.instagramLink} target="_blank" className="hover:text-primary-pink transition-colors">Instagram</a>
             <a href={CONTACT_INFO.tiktokLink} target="_blank" className="hover:text-primary-pink transition-colors">TikTok</a>
             <a href={CONTACT_INFO.whatsappLink} target="_blank" className="hover:text-primary-pink transition-colors">WhatsApp</a>
             <div className="hidden md:block h-3 w-[1px] bg-dark-text/20"></div>
             <span className="text-primary-pink">STUDY BETTER, GLOW BETTER</span>
          </div>
       </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-20 right-8 z-[100] flex items-center">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2 }}
        className="mr-3 bg-white px-4 py-2 rounded-2xl shadow-xl border border-light-pink text-[10px] font-black uppercase tracking-widest text-[#2A2A2A] hidden md:block"
      >
        Need Help? 💬
      </motion.div>
      <motion.a
        href={CONTACT_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: [1, 1.1, 1],
          shadow: [
            "0 10px 25px -5px rgba(37, 211, 102, 0.4)",
            "0 20px 35px -5px rgba(37, 211, 102, 0.6)",
            "0 10px 25px -5px rgba(37, 211, 102, 0.4)"
          ]
        }}
        transition={{ 
          scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          shadow: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 0.5 }
        }}
        className="bg-whatsapp-green text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 transition-all group relative"
      >
         <div className="absolute inset-0 bg-whatsapp-green rounded-full animate-ping opacity-20" />
         <MessageCircle size={32} className="relative z-10" />
         
         <div className="absolute right-full mr-6 bg-white px-5 py-3 rounded-2xl shadow-2xl border border-light-pink text-sm font-bold text-dark-text opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap translate-x-4 group-hover:translate-x-0">
           দ্রুত অর্ডার করতে ক্লিক করুন! 🚀
         </div>
      </motion.a>
    </div>
  );
}
