import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ShoppingBag, Sparkles, Eye, CheckCircle2, ShieldCheck, Zap, Heart, Star, LayoutGrid, Award } from 'lucide-react';
import { PRODUCTS, CONTACT_INFO } from '../data';
import { Product } from '../types';
import ProductModal from './ProductModal';

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleOrder = (productName: string) => {
    const message = `Hello TR Glowz,\nI want to order the ${productName}.`;
    window.open(`${CONTACT_INFO.whatsappLink}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const trustBadges = [
    { icon: <CheckCircle2 size={18} />, text: 'সারা বাংলাদেশে ডেলিভারি' },
    { icon: <Zap size={18} />, text: 'দ্রুত রেসপন্স' },
    { icon: <ShieldCheck size={18} />, text: 'নিরাপদ অর্ডার প্রক্রিয়া' },
    { icon: <Heart size={18} />, text: 'শিক্ষার্থীদের পছন্দের স্টোর' },
    { icon: <Award size={18} />, text: 'প্রিমিয়াম কোয়ালিটি' },
    { icon: <Sparkles size={18} />, text: 'Affordable Price' },
    { icon: <Star size={18} />, text: 'Trusted Seller' },
  ];

  return (
    <section id="products" className="py-24 bg-white/30 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pink text-xs font-bold text-primary-pink mb-4"
          >
            <ShoppingBag size={14} />
            <span>EXCLUSIVELY FOR STUDENTS</span>
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-4xl md:text-5xl font-bold text-dark-text mb-4"
          >
            আমাদের কালেকশন
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-pink to-accent-pink mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: idx * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ y: -15 }}
              className="group"
            >
              <div className="product-card flex flex-col h-full group relative overflow-hidden">
                {/* Image Container */}
                <div 
                   onClick={() => setSelectedProduct(product)}
                   className="relative w-full h-56 flex items-center justify-center mb-6 overflow-hidden rounded-3xl bg-rose-white/50 cursor-pointer"
                >
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="max-h-full object-contain transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3"
                  />
                  {product.badge && (
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }} 
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-[10px] font-bold text-primary-pink border border-light-pink shadow-sm"
                    >
                      {product.badge.toUpperCase()}
                    </motion.div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary-pink/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                     <motion.div 
                       initial={{ scale: 0 }}
                       whileHover={{ scale: 1 }}
                       className="p-3 bg-white rounded-full text-primary-pink shadow-lg"
                     >
                        <Eye size={20} />
                     </motion.div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-dark-text mb-1">
                    {product.name}
                  </h3>
                  <div className="text-primary-pink font-extrabold text-2xl mb-3">
                    ৳{product.price}
                  </div>
                  
                  <p className="text-xs text-dark-text/60 leading-relaxed mb-6 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-auto space-y-3">
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="w-full py-3 border-2 border-primary-pink/20 text-primary-pink rounded-xl font-bold text-sm hover:bg-primary-pink/5 transition-all flex items-center justify-center gap-2"
                    >
                      <Eye size={16} />
                      <span>বিস্তারিত দেখুন</span>
                    </button>
                    <button 
                      onClick={() => handleOrder(product.name)}
                      className="w-full py-3 bg-primary-pink text-white rounded-xl font-bold text-sm shadow-lg shadow-primary-pink/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={16} />
                      <span>অর্ডার করুন</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Trust Badges */}
        <div className="pt-16 border-t border-primary-pink/5">
           <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              {trustBadges.map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2 px-6 py-3 glass-pink rounded-2xl text-[11px] font-bold text-primary-pink/80 border border-white/40"
                >
                  <span className="text-primary-pink">{badge.icon}</span>
                  <span className="uppercase tracking-wider">{badge.text}</span>
                </motion.div>
              ))}
           </div>
        </div>
      </div>

      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </section>
  );
}
