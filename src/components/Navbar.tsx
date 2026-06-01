import { useState, useEffect } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Instagram, Youtube, Menu, X, Sparkles, Sun, Moon } from 'lucide-react';
import { BRAND_LOGO, CONTACT_INFO } from '../data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isGlowMode, setIsGlowMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleGlowMode = () => {
    setIsGlowMode(!isGlowMode);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { name: 'হোম', href: '#home' },
    { name: 'প্রোডাক্ট', href: '#products' },
    { name: 'গ্যালারি', href: '#gallery' },
    { name: 'ডেলিভারি', href: '#delivery' },
    { name: 'রিভিউ', href: '#reviews' },
    { name: 'যোগাযোগ', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 px-4 md:px-8 py-3 ${
        isScrolled ? 'top-2' : 'top-0'
      }`}
    >
      <div className={`max-w-7xl mx-auto transition-all duration-500 rounded-3xl ${
        isScrolled ? 'glass py-3 px-6 shadow-xl w-full' : 'bg-transparent py-4'
      }`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="relative"
            >
              <img 
                src={BRAND_LOGO} 
                alt="TR Glowz" 
                className="h-[50px] md:h-[60px] lg:h-[70px] w-auto rounded-full border-2 border-white/80 shadow-md transition-all duration-300" 
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 -right-1 text-primary-pink"
              >
                <Sparkles size={14} />
              </motion.div>
            </motion.div>
            <div className="hidden sm:block">
              <span className="text-xl md:text-2xl font-black text-dark-text tracking-tighter group-hover:text-primary-pink transition-colors">
                TR GLOWZ
              </span>
              <p className="text-[10px] items-center font-bold text-primary-pink tracking-widest uppercase leading-none">
                Study Better, Glow Better
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-dark-text/70 hover:text-primary-pink transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* Glow Mode Toggle */}
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={toggleGlowMode}
              className="w-10 h-10 rounded-full glass border border-primary-pink/20 flex items-center justify-center text-primary-pink shadow-lg hover:scale-110 transition-transform"
            >
              <AnimatePresence mode="wait">
                {isGlowMode ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <Sun size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <Moon size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Desktop Social Icons */}
            <div className="hidden md:flex items-center gap-2">
              <SocialIcon 
                href={CONTACT_INFO.instagramLink} 
                icon={<Instagram size={16} />} 
                bgColor="bg-pink-100" 
                textColor="text-pink-500" 
              />
              <SocialIcon 
                href={CONTACT_INFO.whatsappLink} 
                icon={<MessageCircle size={16} />} 
                bgColor="bg-whatsapp-green" 
                textColor="text-white shadow-lg" 
              />
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-dark-text p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 left-4 right-4 md:hidden glass rounded-3xl p-6 shadow-2xl z-[60]"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-semibold text-dark-text py-2 border-b border-primary-pink/10"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex gap-6 mt-4 justify-center">
                 <SocialIcon href={CONTACT_INFO.whatsappLink} icon={<MessageCircle size={20} />} bgColor="bg-whatsapp-green" textColor="text-white" />
                 <SocialIcon href={CONTACT_INFO.instagramLink} icon={<Instagram size={20} />} bgColor="bg-pink-100" textColor="text-pink-500" />
                 <SocialIcon href={CONTACT_INFO.tiktokLink} icon={<span className="text-xs font-bold">TT</span>} bgColor="bg-pink-100" textColor="text-pink-500" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function SocialIcon({ href, icon, bgColor, textColor }: { href: string; icon: React.ReactNode; bgColor: string; textColor: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${bgColor} ${textColor}`}
    >
      {icon}
    </a>
  );
}
