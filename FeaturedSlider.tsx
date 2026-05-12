import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Bed, Bath, Square, TrendingUp, CheckCircle } from 'lucide-react';
import { properties } from '../data/properties';
import type { Property } from '../data/properties';

interface FeaturedSliderProps {
  onViewDetails: (p: Property) => void;
  onTourClick: () => void;
}

const featured = properties.filter((p) => p.featured);

export default function FeaturedSlider({ onViewDetails, onTourClick }: FeaturedSliderProps) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 0.98]);

  const prev = () => setActive((a) => (a - 1 + featured.length) % featured.length);
  const next = () => setActive((a) => (a + 1) % featured.length);

  const property = featured[active];
  if (!property) return null;

  const formatPrice = (price: number) => {
    if (price >= 1000000) return `$${(price / 1000000).toFixed(1)}M`;
    return `$${(price / 1000).toFixed(0)}K`;
  };

  return (
    <section ref={ref} className="bg-white py-28 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-[#144d3c] text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Featured Portfolios
            </p>
            <h2
              className="text-4xl md:text-5xl text-[#0d3328] font-light"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Handpicked <em>Masterpieces</em>
            </h2>
          </div>
          {/* Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 border border-slate-200 rounded-sm flex items-center justify-center hover:bg-[#144d3c] hover:border-[#144d3c] hover:text-white text-slate-500 transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-slate-400 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              {active + 1} / {featured.length}
            </span>
            <button
              onClick={next}
              className="w-11 h-11 border border-slate-200 rounded-sm flex items-center justify-center hover:bg-[#144d3c] hover:border-[#144d3c] hover:text-white text-slate-500 transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Feature Card */}
        <div className="grid md:grid-cols-2 gap-0 rounded-sm overflow-hidden shadow-2xl shadow-slate-200/60">
          {/* Image Side */}
          <div className="relative h-80 md:h-auto overflow-hidden">
            <motion.img
              key={property.id}
              src={property.image}
              alt={property.title}
              style={{ scale: imgScale }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-white/5" />

            {/* Badge */}
            {property.verified && (
              <div className="absolute top-5 left-5 flex items-center gap-1.5 bg-[#144d3c] text-white text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 rounded-sm">
                <CheckCircle size={10} />
                <span style={{ fontFamily: 'DM Sans, sans-serif' }}>Verified by Plusworld</span>
              </div>
            )}

            {/* Slide dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {featured.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-5 h-0.5 rounded-full transition-all duration-300 ${
                    i === active ? 'bg-[#fbe7c5] w-8' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Info Side */}
          <motion.div
            key={property.id + '-info'}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#fafaf8] p-8 md:p-12 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-[#144d3c] text-xs tracking-[0.25em] uppercase"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {property.location} · {property.type}
                </span>
                <span
                  className="text-2xl text-[#0d3328] font-light"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {formatPrice(property.price)}
                </span>
              </div>

              <h3
                className="text-3xl md:text-4xl text-[#0d3328] font-light leading-tight mb-4"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {property.title}
              </h3>

              <p
                className="text-slate-500 text-sm leading-relaxed mb-8"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
              >
                {property.description}
              </p>

              {/* Specs */}
              <div className="grid grid-cols-3 gap-4 mb-8 p-5 bg-white rounded-sm border border-slate-100">
                <div className="text-center">
                  <Bed size={16} className="text-[#144d3c] mx-auto mb-1.5" />
                  <p className="text-[#0d3328] font-medium text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>{property.bedrooms}</p>
                  <p className="text-slate-400 text-[10px] uppercase tracking-widest" style={{ fontFamily: 'DM Sans, sans-serif' }}>Beds</p>
                </div>
                <div className="text-center border-x border-slate-100">
                  <Bath size={16} className="text-[#144d3c] mx-auto mb-1.5" />
                  <p className="text-[#0d3328] font-medium text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>{property.bathrooms}</p>
                  <p className="text-slate-400 text-[10px] uppercase tracking-widest" style={{ fontFamily: 'DM Sans, sans-serif' }}>Baths</p>
                </div>
                <div className="text-center">
                  <Square size={16} className="text-[#144d3c] mx-auto mb-1.5" />
                  <p className="text-[#0d3328] font-medium text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>{property.sqft.toLocaleString()}</p>
                  <p className="text-slate-400 text-[10px] uppercase tracking-widest" style={{ fontFamily: 'DM Sans, sans-serif' }}>sqft</p>
                </div>
              </div>

              {/* ROI */}
              <div className="flex items-center gap-3 mb-8 p-4 bg-[#144d3c]/5 rounded-sm border border-[#144d3c]/10">
                <TrendingUp size={18} className="text-[#144d3c] shrink-0" />
                <div>
                  <p className="text-[#144d3c] font-semibold text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {property.roi}% Projected Annual ROI
                  </p>
                  <p className="text-slate-400 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {property.investmentPotential} Investment Potential
                  </p>
                </div>
              </div>

              {/* Amenities */}
              <div className="flex flex-wrap gap-2 mb-8">
                {property.amenities.slice(0, 4).map((a) => (
                  <span
                    key={a}
                    className="text-[10px] text-slate-500 tracking-[0.1em] uppercase px-3 py-1.5 bg-white border border-slate-200 rounded-sm"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {a}
                  </span>
                ))}
                {property.amenities.length > 4 && (
                  <span
                    className="text-[10px] text-[#144d3c] tracking-[0.1em] uppercase px-3 py-1.5 bg-[#144d3c]/5 border border-[#144d3c]/20 rounded-sm"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    +{property.amenities.length - 4} More
                  </span>
                )}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3">
              <button
                onClick={() => onViewDetails(property)}
                className="flex-1 py-3.5 bg-[#144d3c] text-white text-xs font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-[#0d3328] transition-colors"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                View Full Details
              </button>
              <button
                onClick={onTourClick}
                className="flex-1 py-3.5 border border-[#144d3c] text-[#144d3c] text-xs font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-[#144d3c] hover:text-white transition-all duration-300"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Schedule Tour
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
