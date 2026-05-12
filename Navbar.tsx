import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onTourClick: () => void;
}

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'listings', label: 'Listings' },
  { id: 'investor', label: 'Investor Portal' },
  { id: 'about', label: 'About' },
];

export default function Navbar({ activeSection, onNavigate, onTourClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0d3328]/95 backdrop-blur-xl shadow-2xl shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 group"
            >
              <div className="w-9 h-9 bg-[#fbe7c5] rounded-sm flex items-center justify-center">
                <span className="text-[#144d3c] font-bold text-sm tracking-widest" style={{ fontFamily: 'Cormorant Garamond, serif' }}>P</span>
              </div>
              <div>
                <span className="text-white font-semibold tracking-[0.2em] text-sm uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Plusworld
                </span>
                <p className="text-[#fbe7c5]/60 text-[9px] tracking-[0.3em] uppercase leading-none">
                  Realtors & Investment
                </p>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="relative text-white/80 hover:text-white transition-colors duration-300 text-sm tracking-[0.1em] uppercase group"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-[#fbe7c5] transition-all duration-300 ${
                      activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={onTourClick}
                className="px-5 py-2.5 bg-[#fbe7c5] text-[#144d3c] text-xs font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-white transition-all duration-300"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Private Viewing
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0d3328] flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => { onNavigate(link.id); setMenuOpen(false); }}
                className="text-white text-3xl tracking-[0.2em] uppercase"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              onClick={() => { onTourClick(); setMenuOpen(false); }}
              className="mt-4 px-8 py-3 bg-[#fbe7c5] text-[#144d3c] text-sm font-semibold tracking-[0.15em] uppercase rounded-sm"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Schedule Private Tour
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
