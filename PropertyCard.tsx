import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bed, Bath, Square, TrendingUp, MapPin, Shield, CheckCircle } from 'lucide-react';
import { Property } from '../data/properties';

interface PropertyCardProps {
  property: Property;
  index: number;
  onViewDetails: (property: Property) => void;
  onTourClick: () => void;
}

const investmentColors = {
  High: { bg: 'bg-slate-700/80', text: 'text-slate-200', dot: 'bg-slate-400' },
  Premium: { bg: 'bg-[#144d3c]/80', text: 'text-[#a8d5c2]', dot: 'bg-[#a8d5c2]' },
  Ultra: { bg: 'bg-amber-900/80', text: 'text-amber-200', dot: 'bg-amber-400' },
};

export default function PropertyCard({ property, index, onViewDetails, onTourClick }: PropertyCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const colors = investmentColors[property.investmentPotential];

  const formatPrice = (price: number) => {
    if (price >= 1000000) return `$${(price / 1000000).toFixed(1)}M`;
    return `$${(price / 1000).toFixed(0)}K`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white rounded-sm overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500 cursor-pointer"
      onClick={() => onViewDetails(property)}
    >
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden bg-[#144d3c]/20">
        <motion.img
          src={hovered && !imgError ? property.hoverImage : property.image}
          alt={property.title}
          onError={() => setImgError(true)}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover"
        />

        {/* Overlay on Hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-gradient-to-t from-[#144d3c]/80 via-transparent to-transparent"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {property.verified && (
            <div className="flex items-center gap-1.5 bg-[#144d3c] text-white text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-sm backdrop-blur-sm">
              <CheckCircle size={9} />
              <span style={{ fontFamily: 'DM Sans, sans-serif' }}>Verified</span>
            </div>
          )}
          <div className={`flex items-center gap-1.5 ${colors.bg} ${colors.text} text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-sm backdrop-blur-sm`}>
            <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            <span style={{ fontFamily: 'DM Sans, sans-serif' }}>{property.investmentPotential} ROI</span>
          </div>
        </div>

        {/* Price Tag */}
        <div className="absolute top-4 right-4">
          <div className="bg-[#fbe7c5] text-[#144d3c] px-3 py-1.5 rounded-sm">
            <p className="text-sm font-semibold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              {formatPrice(property.price)}
            </p>
          </div>
        </div>

        {/* Hover CTA */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.35 }}
          className="absolute bottom-4 left-4 right-4 flex gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onViewDetails(property); }}
            className="flex-1 py-2.5 bg-white text-[#144d3c] text-xs font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-[#fbe7c5] transition-colors"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            View Details
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onTourClick(); }}
            className="flex-1 py-2.5 bg-[#144d3c] text-white text-xs font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-[#0d3328] transition-colors"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Private Tour
          </button>
        </motion.div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Location */}
        <div className="flex items-center gap-1.5 mb-2">
          <MapPin size={11} className="text-[#144d3c]/60" />
          <span className="text-[#144d3c]/60 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            {property.location}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-[#0d3328] text-xl font-light mb-2 leading-tight group-hover:text-[#144d3c] transition-colors"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          {property.title}
        </h3>

        <p
          className="text-slate-500 text-sm leading-relaxed mb-5 line-clamp-2"
          style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
        >
          {property.description}
        </p>

        {/* Specs */}
        <div className="flex items-center gap-5 mb-5 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Bed size={13} />
            <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>{property.bedrooms} Bed</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Bath size={13} />
            <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>{property.bathrooms} Bath</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Square size={13} />
            <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* ROI */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp size={13} className="text-[#144d3c]" />
            <span className="text-[#144d3c] text-sm font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              {property.roi}% Projected ROI
            </span>
          </div>
          <Shield size={13} className="text-[#144d3c]/40" />
        </div>
      </div>
    </motion.div>
  );
}
