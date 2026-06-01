import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'motion/react';

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function Counter({ end, suffix = '', duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const stats = [
    { label: 'সন্তুষ্ট শিক্ষার্থী', value: 1000, suffix: '+' },
    { label: 'অর্ডার সম্পন্ন', value: 500, suffix: '+' },
    { label: 'প্রোডাক্ট ভেরিয়েশন', value: 64, suffix: '+' },
    { label: 'ডেলিভারি জেলা', value: 64, suffix: '' },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-white/50 backdrop-blur-md">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-6xl font-black text-primary-pink mb-2 flex justify-center items-baseline gap-1">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-dark-text/40">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
