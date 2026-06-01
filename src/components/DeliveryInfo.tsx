import React from 'react';
import { motion } from 'motion/react';
import { Truck, CreditCard, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export default function DeliveryInfo() {
  return (
    <section id="delivery" className="py-24 relative bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pink text-xs font-bold text-primary-pink mb-4"
          >
            <Truck size={14} />
            <span>NATIONWIDE SHIPPING</span>
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-bold text-dark-text mb-4"
          >
             ডেলিভারি তথ্য
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-pink to-accent-pink mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {/* Delivery Card */}
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="glass rounded-[2.5rem] p-8 relative overflow-hidden"
             >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-pink/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="flex items-center gap-4 mb-8">
                   <div className="p-3 bg-primary-pink/10 rounded-2xl text-primary-pink">
                      <Truck size={32} />
                   </div>
                   <div>
                      <h3 className="text-lg font-bold">শিপিং পলিসি</h3>
                      <p className="text-xs text-dark-text/40">সারা বাংলাদেশে দ্রুত ডেলিভারি</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <InfoItem icon={<MapPin size={20} />} label="ঢাকার মধ্যে ডেলিভারি চার্জ" value="৳৫০" highlight />
                   <InfoItem icon={<MapPin size={20} />} label="ঢাকার বাইরে ডেলিভারি চার্জ" value="৳৯০" highlight />
                   <InfoItem icon={<CheckCircle2 size={20} />} label="ডেলিভারি সুবিধা" value="প্রিমিয়াম হোম ডেলিভারি" />
                   <InfoItem icon={<Clock size={20} />} label="সময়সীমা" value="২–৩ দিনের মধ্যে ডেলিভারি" />
                </div>
             </motion.div>

             {/* Payment Card */}
             <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-pink rounded-[2.5rem] p-8 border-primary-pink/30 relative"
             >
                <div className="flex items-center gap-4 mb-8">
                   <div className="p-3 bg-white rounded-2xl text-primary-pink shadow-md">
                      <CreditCard size={32} />
                   </div>
                   <div>
                      <h3 className="text-lg font-bold">পেমেন্ট ও কনফার্মেশন</h3>
                      <p className="text-xs text-primary-pink/60">অর্ডার কনফার্ম করতে ডেলিভারি চার্জ আগে বিকাশ/নগদে পাঠাতে হবে।</p>
                   </div>
                </div>

                <div className="space-y-4 mb-8">
                   <p className="text-sm font-medium leading-relaxed">বিকাশ/নগদ (Personal):</p>
                   <div className="p-4 bg-white rounded-2xl border-2 border-dashed border-primary-pink/30 flex items-center justify-between shadow-inner">
                      <span className="font-bold text-xl tracking-wider text-primary-pink">{CONTACT_INFO.bkashNagad}</span>
                      <span className="text-[10px] font-bold px-2 py-1 bg-primary-pink/10 rounded text-primary-pink">PERSONAL</span>
                   </div>
                </div>

                <div className="p-4 bg-white/40 rounded-xl">
                   <p className="text-xs font-bold mb-3 uppercase tracking-widest text-primary-pink">পেমেন্ট করার পর পাঠাতে হবে:</p>
                   <div className="grid grid-cols-2 gap-2">
                       {['নাম', 'সম্পূর্ণ ঠিকানা', 'মোবাইল নাম্বার', 'প্রোডাক্টের নাম'].map((item) => (
                         <div key={item} className="flex items-center gap-2 text-[11px] font-semibold text-dark-text/70">
                            <CheckCircle2 size={12} className="text-primary-pink" />
                            {item}
                         </div>
                       ))}
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({ icon, label, value, highlight = false }: { icon: React.ReactNode; label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/50 rounded-2xl border border-white/40">
       <div className="flex items-center gap-3">
          <span className="text-primary-pink">{icon}</span>
          <span className="text-sm font-semibold opacity-60">{label}</span>
       </div>
       <span className={`text-sm font-bold ${highlight ? 'text-primary-pink text-lg' : ''}`}>{value}</span>
    </div>
  );
}
