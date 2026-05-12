import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TrendingUp, Globe, Shield, BarChart3, ArrowRight } from 'lucide-react';

interface InvestorPortalProps {
  onTourClick: () => void;
}

const investmentHighlights = [
  {
    icon: <TrendingUp size={20} />,
    title: 'Superior Returns',
    desc: 'Lagos prime real estate has delivered 15–22% annual ROI consistently, outperforming regional markets.',
    stat: '17.2% Avg ROI',
  },
  {
    icon: <Globe size={20} />,
    title: 'Strategic Location',
    desc: 'Nigeria\'s commercial capital. The Ibeju-Lekki corridor is undergoing a $25B infrastructure transformation.',
    stat: '$25B Corridor',
  },
  {
    icon: <Shield size={20} />,
    title: 'Fully Protected',
    desc: 'All transactions are backed by verified title deeds, survey plans, and registered governor\'s consent.',
    stat: '100% Legal',
  },
  {
    icon: <BarChart3 size={20} />,
    title: 'Portfolio Growth',
    desc: 'Diversify across residential, commercial, and development land for a balanced, high-growth portfolio.',
    stat: '$2.4T+ Managed',
  },
];

export default function InvestorPortal({ onTourClick }: InvestorPortalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section id="investor" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/investor-bg.jpg')" }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-[#0d3328]/88" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-[#fbe7c5]/60 text-xs tracking-[0.3em] uppercase mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Investor Portal
          </p>
          <h2
            className="text-4xl md:text-6xl text-white font-light leading-tight mb-6"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Where Capital<br /><em>Meets Opportunity</em>
          </h2>
          <p
            className="text-white/60 text-base leading-relaxed"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
          >
            Lagos is the heartbeat of African commerce. Plusworld gives high-net-worth investors exclusive access to
            curated opportunities in Nigeria's most dynamic real estate markets — before they reach the open market.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {investmentHighlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group p-6 border border-white/10 rounded-sm hover:border-[#fbe7c5]/30 hover:bg-white/5 transition-all duration-500"
            >
              <div className="text-[#fbe7c5] mb-5 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <p
                className="text-[#fbe7c5] text-xl font-light mb-2"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {item.stat}
              </p>
              <h4
                className="text-white font-medium text-sm mb-3 tracking-wide"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {item.title}
              </h4>
              <p
                className="text-white/50 text-xs leading-relaxed"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 border border-[#fbe7c5]/20 rounded-sm bg-white/5 backdrop-blur-sm"
        >
          <div>
            <p
              className="text-white text-2xl md:text-3xl font-light"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Access Off-Market Opportunities
            </p>
            <p
              className="text-white/50 text-sm mt-1"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Exclusive portfolio briefings for qualified investors only.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <button
              onClick={onTourClick}
              className="group flex items-center gap-3 px-8 py-4 bg-[#fbe7c5] text-[#144d3c] text-sm font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-white transition-all duration-300"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Request Briefing
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              className="px-6 py-4 border border-white/30 text-white text-sm tracking-[0.15em] uppercase rounded-sm hover:border-[#fbe7c5] hover:text-[#fbe7c5] transition-all duration-300"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Download Report
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
