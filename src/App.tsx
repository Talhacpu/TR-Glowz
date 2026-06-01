import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Star } from 'lucide-react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Gallery from './components/Gallery';
import Motivation from './components/Motivation';
import DeliveryInfo from './components/DeliveryInfo';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact, { Footer, FloatingWhatsApp } from './components/ContactFooter';
import StatsSection from './components/StatsCounter';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Premium loading sequence duration
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 6500); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      
      <AnimatePresence>
        {!isLoading && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative"
          >
            <Navbar />
            
            <div className="space-y-0">
               <Hero />
               <StatsSection />
               <Products />
               <Gallery />
               <Motivation />
               <DeliveryInfo />
               <FAQ />
               <Reviews />
               <Contact />
            </div>

            <Footer />
            <FloatingWhatsApp />
            
            {/* Premium Ambient Background Elements */}
            <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
               <div className="absolute top-[10%] right-[5%] w-[40vw] h-[40vw] bg-primary-pink/5 rounded-full blur-[120px] animate-pulse" />
               <div className="absolute bottom-[20%] left-[10%] w-[35vw] h-[35vw] bg-accent-pink/5 rounded-full blur-[100px] animate-pulse animation-delay-2000" />
               
               {/* Global Floating Elements */}
               {[...Array(30)].map((_, i) => (
                 <motion.div
                   key={i}
                   initial={{ opacity: 0 }}
                   animate={{ 
                     opacity: [0, 0.5, 0],
                     y: ['110vh', '-10vh'],
                     x: Math.sin(i) * 120 + 'px',
                     rotate: 360
                   }}
                   transition={{ 
                     duration: 15 + Math.random() * 20,
                     repeat: Infinity,
                     delay: Math.random() * 25,
                     ease: "linear"
                   }}
                   className="absolute text-primary-pink/20"
                   style={{ left: Math.random() * 100 + '%' }}
                 >
                   {i % 5 === 0 ? <Heart size={14} fill="currentColor" /> : 
                    i % 5 === 1 ? <Star size={12} fill="currentColor" /> : 
                    i % 5 === 2 ? <Sparkles size={16} /> :
                    i % 5 === 3 ? <div className="text-[14px]">🌸</div> :
                    <div className="text-[12px]">🎀</div>}
                 </motion.div>
               ))}
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
