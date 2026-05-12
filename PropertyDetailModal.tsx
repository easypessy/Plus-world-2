import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Bed, Bath, Square, Car, TrendingUp, CheckCircle, Shield } from 'lucide-react';
import type { Property } from '../data/properties';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
  onTourClick: () => void;
}

export default function PropertyDetailModal({ property, onClose, onTourClick }: PropertyDetailModalProps) {
  const [activeImg, setActiveImg] = useState(0);

  if (!property) return null;

  const imgs = [property.image, property.hoverImage].filter(Boolean);

  const formatPrice = (price: number) => {
    if (price >= 1000000) return `$${(price / 1000000).toFixed(1)}M`;
    return `$${(price / 1000).toFixed(0)}K`;
  };

  const investmentBadge = {
    High: 'bg-slate-100 text-slate-600',
    Premium: 'bg-[#144d3c]/10 text-[#144d3c]',
    Ultra: 'bg-amber-50 text-amber-700',
  };

  return (
    <AnimatePresence>
      {property && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-70 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="bg-white w-full max-w-3xl rounded-sm shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Gallery */}
              <div className="relative h-72 md:h-96 overflow-hidden bg-slate-100">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImg}
                    src={imgs[activeImg]}
                    alt={property.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* Close */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-9 h-9 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white hover:bg-white/30 transition-all flex items-center justify-center"
                >
                  <X size={16} />
                </button>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {property.verified && (
                    <span className="flex items-center gap-1.5 bg-[#144d3c] text-white text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-sm">
                      <CheckCircle size={9} />Verified
                    </span>
                  )}
                  <span className={`text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-sm ${investmentBadge[property.investmentPotential]}`}>
                    {property.investmentPotential} ROI
                  </span>
                </div>

                {/* Thumbnail Nav */}
                {imgs.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {imgs.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`w-6 h-0.5 rounded-full transition-all ${i === activeImg ? 'bg-[#fbe7c5] w-10' : 'bg-white/40'}`}
                      />
                    ))}
                  </div>
                )}

                {/* Price */}
                <div className="absolute bottom-4 right-4 bg-[#fbe7c5] px-4 py-2 rounded-sm">
                  <p className="text-[#144d3c] text-xl font-light" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                    {formatPrice(property.price)}
                  </p>
                </div>
              </div>

              {/* Detail Content */}
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <MapPin size={11} className="text-[#144d3c]/60" />
                      <span className="text-[#144d3c]/60 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        {property.location} · {property.type}
                      </span>
                    </div>
                    <h2
                      className="text-3xl md:text-4xl text-[#0d3328] font-light"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      {property.title}
                    </h2>
                    <p className="text-slate-400 text-sm mt-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      {property.address}
                    </p>
                  </div>
                </div>

                <p
                  className="text-slate-500 text-sm leading-relaxed mb-8"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  {property.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { icon: <Bed size={16} />, label: 'Bedrooms', value: property.bedrooms },
                    { icon: <Bath size={16} />, label: 'Bathrooms', value: property.bathrooms },
                    { icon: <Square size={16} />, label: 'Area (sqft)', value: property.sqft.toLocaleString() },
                    { icon: <Car size={16} />, label: 'Parking', value: property.parkingSpaces },
                  ].map((spec, i) => (
                    <div key={i} className="text-center p-4 bg-[#fafaf8] rounded-sm border border-slate-100">
                      <div className="text-[#144d3c] flex justify-center mb-2">{spec.icon}</div>
                      <p className="text-[#0d3328] font-medium text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>{spec.value}</p>
                      <p className="text-slate-400 text-[10px] uppercase tracking-widest" style={{ fontFamily: 'DM Sans, sans-serif' }}>{spec.label}</p>
                    </div>
                  ))}
                </div>

                {/* ROI Banner */}
                <div className="flex items-center gap-4 p-5 bg-[#144d3c]/5 border border-[#144d3c]/10 rounded-sm mb-8">
                  <TrendingUp size={20} className="text-[#144d3c] shrink-0" />
                  <div className="flex-1">
                    <p className="text-[#144d3c] font-semibold text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      {property.roi}% Projected Annual ROI
                    </p>
                    <p className="text-slate-400 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      Built {property.yearBuilt} · {property.investmentPotential} Investment Potential
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Shield size={14} className="text-[#144d3c]" />
                    <span className="text-[#144d3c] text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>Secured</span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-8">
                  <p className="text-[10px] text-slate-400 tracking-[0.2em] uppercase mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Amenities & Features
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((a) => (
                      <div
                        key={a}
                        className="flex items-center gap-1.5 text-[11px] text-[#144d3c] tracking-[0.1em] uppercase px-3 py-2 bg-[#144d3c]/5 border border-[#144d3c]/15 rounded-sm"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        <CheckCircle size={9} />
                        {a}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex gap-4">
                  <button
                    onClick={() => { onTourClick(); onClose(); }}
                    className="flex-1 py-4 bg-[#144d3c] text-white text-sm font-semibold tracking-[0.2em] uppercase rounded-sm hover:bg-[#0d3328] transition-colors"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Schedule Private Tour
                  </button>
                  <button
                    onClick={onClose}
                    className="px-6 py-4 border border-slate-200 text-slate-500 text-sm tracking-[0.15em] uppercase rounded-sm hover:border-[#144d3c] hover:text-[#144d3c] transition-all duration-300"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Back
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
