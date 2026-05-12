import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Users, Building2, Star } from 'lucide-react';

const pillars = [
  {
    icon: <Award size={18} />,
    title: 'Market Authority',
    desc: 'Over a decade of deep expertise across Lagos\'s most premium micro-markets.',
  },
  {
    icon: <Users size={18} />,
    title: 'White-Glove Service',
    desc: 'Bespoke guidance from initial consultation through to post-purchase portfolio management.',
  },
  {
    icon: <Building2 size={18} />,
    title: 'Exclusive Access',
    desc: 'First-look on off-market listings before they reach any public portal.',
  },
  {
    icon: <Star size={18} />,
    title: 'Verified Integrity',
    desc: 'Every listing undergoes rigorous legal, structural, and valuation due diligence.',
  },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  return (
    <section id="about" ref={ref} className="bg-white py-28 px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative h-[550px] overflow-hidden rounded-sm">
              <motion.div
                style={{ y: imgY }}
                className="absolute inset-[-10%]"
              >
                <img
                  src="/images/about-bg.jpg"
                  alt="Lagos skyline"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#144d3c]/40 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="absolute -bottom-8 -right-4 md:right-[-2rem] bg-[#fbe7c5] p-6 rounded-sm shadow-xl w-52"
            >
              <p
                className="text-[#0d3328] text-4xl font-light mb-1"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                12+
              </p>
              <p
                className="text-[#144d3c] text-xs tracking-[0.2em] uppercase"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Years Shaping Lagos Luxury
              </p>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border border-[#144d3c]/20 rounded-sm" />
          </motion.div>

          {/* Content Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-10"
            >
              <p className="text-[#144d3c] text-xs tracking-[0.3em] uppercase mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Who We Are
              </p>
              <h2
                className="text-4xl md:text-5xl text-[#0d3328] font-light leading-tight mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Lagos's Most Trusted<br /><em>Luxury Real Estate Firm</em>
              </h2>
              <p
                className="text-slate-500 text-base leading-relaxed mb-4"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
              >
                Plusworld Realtors and Investment Limited was founded on a singular philosophy: that acquiring
                premium real estate in Nigeria should be as seamless, transparent, and prestigious as the properties themselves.
              </p>
              <p
                className="text-slate-500 text-base leading-relaxed"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
              >
                From Lagos's iconic Victoria Island to the untapped potential of Ibeju-Lekki, we connect
                discerning clients with opportunities that define wealth and legacy.
              </p>
            </motion.div>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group p-5 border border-slate-100 rounded-sm hover:border-[#144d3c]/30 hover:bg-[#fafaf8] transition-all duration-300"
                >
                  <div className="text-[#144d3c] mb-3 group-hover:scale-110 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <h4
                    className="text-[#0d3328] font-medium text-sm mb-2"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {pillar.title}
                  </h4>
                  <p
                    className="text-slate-400 text-xs leading-relaxed"
                    style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                  >
                    {pillar.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
