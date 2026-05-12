import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { stats } from '../data/properties';

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);

  return (
    <section ref={ref} className="relative py-28 overflow-hidden bg-[#144d3c]">
      {/* Parallax decorative element */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 opacity-10"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#fbe7c5] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-white rounded-full blur-3xl" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#fbe7c5]/60 text-xs tracking-[0.3em] uppercase mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Our Track Record
          </p>
          <h2
            className="text-4xl md:text-5xl text-white font-light"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Numbers That Tell<br /><em>Our Story</em>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-center group"
            >
              <div className="relative inline-block">
                <p
                  className="text-5xl md:text-6xl text-white font-light mb-3 group-hover:text-[#fbe7c5] transition-colors duration-500"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {stat.value}
                </p>
                <div className="w-8 h-px bg-[#fbe7c5]/40 mx-auto mb-3" />
              </div>
              <p
                className="text-white/50 text-xs tracking-[0.25em] uppercase"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center mt-16 pt-16 border-t border-white/10"
        >
          <p
            className="text-white/40 text-sm tracking-[0.3em] uppercase"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Lagos · Lekki · Victoria Island · Ibeju-Lekki · Banana Island
          </p>
        </motion.div>
      </div>
    </section>
  );
}
