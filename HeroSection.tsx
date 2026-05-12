import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, MapPin, TrendingUp, Shield } from 'lucide-react';

interface HeroSectionProps {
  onTourClick: () => void;
  onNavigate: (section: string) => void;
}

const heroSlides = [
  {
    image: '/images/hero-bg.jpg',
    tag: 'Featured — Victoria Island',
    title: 'Where Ambition\nFinds Its Address',
    subtitle: 'Ultra-premium residences and investment portfolios curated for the discerning few.',
  },
  {
    image: '/images/prop-4.jpg',
    tag: 'New Listing — Ibeju-Lekki',
    title: 'Nigeria\'s Most\nCoveted Coastline',
    subtitle: 'Beachfront estates at the epicentre of Lagos\'s fastest-growing corridor.',
  },
  {
    image: '/images/prop-1.jpg',
    tag: 'Sold Out — Lekki Phase 1',
    title: 'Architectural\nMasterpieces',
    subtitle: 'Bespoke villas that transcend property and become a generational legacy.',
  },
];

export default function HeroSection({ onTourClick, onNavigate }: HeroSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <section ref={ref} id="home" className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{ scale, y }}
        className="absolute inset-0 will-change-transform"
      >
        {heroSlides.map((s, i) => (
          <motion.div
            key={i}
            animate={{ opacity: i === currentSlide ? 1 : 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${s.image})` }}
          />
        ))}
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#144d3c]/50 to-transparent" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-16 max-w-7xl mx-auto"
      >
        {/* Tag */}
        <motion.div
          key={currentSlide + '-tag'}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2 mb-6"
        >
          <MapPin size={13} className="text-[#fbe7c5]" />
          <span className="text-[#fbe7c5] text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            {slide.tag}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          key={currentSlide + '-title'}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.05] mb-6 whitespace-pre-line"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          {slide.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          key={currentSlide + '-sub'}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/70 text-base md:text-lg max-w-md leading-relaxed mb-10"
          style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
        >
          {slide.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={() => onNavigate('listings')}
            className="group px-8 py-4 bg-[#fbe7c5] text-[#144d3c] text-sm font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-white transition-all duration-300 flex items-center gap-3"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Explore Portfolio
            <span className="w-5 h-px bg-[#144d3c] group-hover:w-8 transition-all duration-300" />
          </button>
          <button
            onClick={onTourClick}
            className="px-8 py-4 border border-white/40 text-white text-sm font-medium tracking-[0.15em] uppercase rounded-sm hover:border-[#fbe7c5] hover:text-[#fbe7c5] transition-all duration-300 backdrop-blur-sm"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Schedule Private Tour
          </button>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-24 left-6 lg:left-16 right-6 flex flex-wrap gap-6 md:gap-12"
        >
          {[
            { icon: <TrendingUp size={14} />, label: 'Avg. ROI', value: '17.2%' },
            { icon: <Shield size={14} />, label: 'Verified Listings', value: '100%' },
            { icon: <MapPin size={14} />, label: 'Prime Locations', value: '4 Zones' },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="text-[#fbe7c5]">{stat.icon}</div>
              <div>
                <p className="text-white text-lg font-light" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{stat.value}</p>
                <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-6 lg:left-16 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-px transition-all duration-500 ${
                i === currentSlide ? 'w-10 bg-[#fbe7c5]' : 'w-4 bg-white/30'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase rotate-90 mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
}
