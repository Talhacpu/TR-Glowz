import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Instagram, Youtube, CheckCircle2, Star, ShoppingBag, Sparkles, Heart } from 'lucide-react';
import { Product } from '../types';
import { CONTACT_INFO } from '../data';
import Celebration from './Celebration';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [isCelebrated, setIsCelebrated] = useState(false);
  
  if (!product) return null;

  const handleOrder = (platform: 'whatsapp' | 'instagram' | 'tiktok') => {
    setIsCelebrated(true);
    
    const message = `Hello TR Glowz,\nI want to order the ${product.name}.`;
    let url = '';
    
    if (platform === 'whatsapp') {
      url = `${CONTACT_INFO.whatsappLink}?text=${encodeURIComponent(message)}`;
    } else if (platform === 'instagram') {
      url = CONTACT_INFO.instagramLink;
    } else if (platform === 'tiktok') {
      url = CONTACT_INFO.tiktokLink;
    }
    
    setTimeout(() => {
      window.open(url, '_blank');
      setIsCelebrated(false);
    }, 1500);
  };

  return (
    <>
      <Celebration active={isCelebrated} />
      <AnimatePresence>
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-5xl max-h-[90vh] glass rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-white/40"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 p-2 bg-white/80 rounded-full text-dark-text hover:bg-primary-pink hover:text-white transition-all shadow-lg"
          >
            <X size={24} />
          </button>

          {/* Left Side: Image Showcase */}
          <div className="w-full md:w-1/2 h-64 md:h-auto bg-rose-white/50 relative overflow-hidden flex items-center justify-center p-12">
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              src={product.image}
              alt={product.name}
              className="max-h-full object-contain filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-700"
            />
            {product.badge && (
              <div className="absolute top-8 left-8 glass-pink px-4 py-2 rounded-full text-primary-pink font-bold text-xs flex items-center gap-2 shadow-xl border border-white/60">
                <Sparkles size={14} />
                {product.badge.toUpperCase()}
              </div>
            )}
          </div>

          {/* Right Side: Details Content */}
          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto bg-white/80">
            <div className="mb-8">
              <div className="flex items-center gap-2 text-primary-pink mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
                <span className="text-xs font-bold text-dark-text/40 ml-2">Verified Product</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-text mb-2 tracking-tight">
                {product.name}
              </h2>
              <div className="text-3xl font-extrabold text-primary-pink mb-4">
                ৳{product.price}
              </div>
              <p className="text-dark-text/70 leading-relaxed text-sm md:text-base">
                {product.description}
              </p>
            </div>

            {/* Features & Benefits Tabs */}
            <div className="space-y-8 mb-12">
              {product.features && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary-pink mb-4 flex items-center gap-2">
                    <CheckCircle2 size={14} />
                    ✨ ফিচারসমূহ
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-semibold text-dark-text/60 bg-rose-white/50 p-2 rounded-lg border border-primary-pink/5">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-pink" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {product.benefits && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-accent-pink mb-4 flex items-center gap-2">
                    <Heart size={14} fill="currentColor" />
                    🎯 উপকারিতা
                  </h4>
                  <div className="space-y-2">
                    {product.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm font-medium text-dark-text/60">
                        <div className="p-1 bg-accent-pink/10 rounded-full text-accent-pink">
                           <CheckCircle2 size={12} />
                        </div>
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Order Section */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-primary-pink/5 border border-primary-pink/10 mb-6">
                <p className="text-[10px] font-bold text-primary-pink uppercase tracking-widest mb-1">Shipping Info</p>
                <div className="flex justify-between text-xs font-bold text-dark-text/60">
                   <span>ঢাকার মধ্যে: ৳৫০</span>
                   <span>ঢাকার বাইরে: ৳৯০</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                 <button 
                   onClick={() => handleOrder('whatsapp')}
                   className="btn-primary w-full py-4 text-sm gap-3 group"
                 >
                   <MessageCircle size={20} />
                   <span>WhatsApp-এ অর্ডার</span>
                 </button>
                 <div className="flex gap-2">
                    <button 
                      onClick={() => handleOrder('instagram')}
                      className="flex-1 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white rounded-2xl font-bold text-sm shadow-lg flex items-center justify-center gap-2 hover:scale-105 transition-all"
                    >
                      <Instagram size={20} />
                    </button>
                    <button 
                      onClick={() => handleOrder('tiktok')}
                      className="flex-1 bg-black text-white rounded-2xl font-bold text-sm shadow-lg flex items-center justify-center gap-2 hover:scale-105 transition-all"
                    >
                      <Youtube size={20} />
                    </button>
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      </AnimatePresence>
    </>
  );
}
