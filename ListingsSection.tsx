import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { properties, locations, propertyTypes, investmentLevels } from '../data/properties';
import type { Location, PropertyType, InvestmentPotential, Property } from '../data/properties';
import PropertyCard from './PropertyCard';

interface ListingsSectionProps {
  onViewDetails: (property: Property) => void;
  onTourClick: () => void;
}

export default function ListingsSection({ onViewDetails, onTourClick }: ListingsSectionProps) {
  const [selectedLocation, setSelectedLocation] = useState<Location | 'All'>('All');
  const [selectedType, setSelectedType] = useState<PropertyType | 'All'>('All');
  const [selectedROI, setSelectedROI] = useState<InvestmentPotential | 'All'>('All');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = properties.filter((p) => {
    return (
      (selectedLocation === 'All' || p.location === selectedLocation) &&
      (selectedType === 'All' || p.type === selectedType) &&
      (selectedROI === 'All' || p.investmentPotential === selectedROI)
    );
  });

  const clearFilters = () => {
    setSelectedLocation('All');
    setSelectedType('All');
    setSelectedROI('All');
  };

  const hasFilters = selectedLocation !== 'All' || selectedType !== 'All' || selectedROI !== 'All';

  const FilterButton = ({
    active,
    onClick,
    children,
  }: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
  }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-xs tracking-[0.15em] uppercase rounded-sm transition-all duration-300 ${
        active
          ? 'bg-[#144d3c] text-white'
          : 'bg-white border border-slate-200 text-slate-600 hover:border-[#144d3c] hover:text-[#144d3c]'
      }`}
      style={{ fontFamily: 'DM Sans, sans-serif' }}
    >
      {children}
    </button>
  );

  return (
    <section id="listings" className="bg-[#fafaf8] py-28 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-[#144d3c] text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Our Portfolio
            </p>
            <h2
              className="text-4xl md:text-5xl text-[#0d3328] font-light leading-tight"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Exceptional Properties<br />
              <em>Across Lagos</em>
            </h2>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-[#144d3c] text-sm tracking-[0.1em] uppercase border border-[#144d3c]/30 px-4 py-2.5 rounded-sm hover:bg-[#144d3c] hover:text-white transition-all duration-300"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            <SlidersHorizontal size={14} />
            Filter
            {hasFilters && (
              <span className="ml-1 w-4 h-4 bg-[#fbe7c5] text-[#144d3c] text-[9px] rounded-full flex items-center justify-center font-bold">
                !
              </span>
            )}
          </button>
        </motion.div>

        {/* Filters Panel */}
        <motion.div
          initial={false}
          animate={{ height: showFilters ? 'auto' : 0, opacity: showFilters ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="bg-white border border-slate-100 rounded-sm p-6 mb-10 shadow-sm">
            <div className="flex flex-wrap gap-6">
              {/* Location Filter */}
              <div>
                <p className="text-[10px] text-slate-400 tracking-[0.2em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>Location</p>
                <div className="flex flex-wrap gap-2">
                  <FilterButton active={selectedLocation === 'All'} onClick={() => setSelectedLocation('All')}>All</FilterButton>
                  {locations.map((loc) => (
                    <FilterButton key={loc} active={selectedLocation === loc} onClick={() => setSelectedLocation(loc)}>
                      {loc}
                    </FilterButton>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <p className="text-[10px] text-slate-400 tracking-[0.2em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>Property Type</p>
                <div className="flex flex-wrap gap-2">
                  <FilterButton active={selectedType === 'All'} onClick={() => setSelectedType('All')}>All</FilterButton>
                  {propertyTypes.map((type) => (
                    <FilterButton key={type} active={selectedType === type} onClick={() => setSelectedType(type)}>
                      {type}
                    </FilterButton>
                  ))}
                </div>
              </div>

              {/* Investment Filter */}
              <div>
                <p className="text-[10px] text-slate-400 tracking-[0.2em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>Investment Potential</p>
                <div className="flex flex-wrap gap-2">
                  <FilterButton active={selectedROI === 'All'} onClick={() => setSelectedROI('All')}>All</FilterButton>
                  {investmentLevels.map((level) => (
                    <FilterButton key={level} active={selectedROI === level} onClick={() => setSelectedROI(level)}>
                      {level}
                    </FilterButton>
                  ))}
                </div>
              </div>

              {hasFilters && (
                <div className="flex items-end">
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-600 transition-colors"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    <X size={12} />
                    Clear All
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <p className="text-slate-400 text-sm mb-8" style={{ fontFamily: 'DM Sans, sans-serif' }}>
          Showing {filtered.length} {filtered.length === 1 ? 'property' : 'properties'}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((property, i) => (
              <PropertyCard
                key={property.id}
                property={property}
                index={i}
                onViewDetails={onViewDetails}
                onTourClick={onTourClick}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <p className="text-slate-400 text-lg" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              No properties match your current filters.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 text-[#144d3c] text-sm underline"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
