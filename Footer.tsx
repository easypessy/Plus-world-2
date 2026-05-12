import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
  onTourClick: () => void;
}

export default function Footer({ onNavigate, onTourClick }: FooterProps) {
  return (
    <footer className="bg-[#0d3328] text-white">
      {/* Pre-footer CTA */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <h3
                className="text-3xl md:text-4xl font-light text-white mb-2"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Ready to Find Your<br /><em>Defining Address?</em>
              </h3>
              <p className="text-white/50 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Our concierge team is available for private consultations, seven days a week.
              </p>
            </div>
            <button
              onClick={onTourClick}
              className="shrink-0 px-10 py-4 bg-[#fbe7c5] text-[#144d3c] text-sm font-semibold tracking-[0.2em] uppercase rounded-sm hover:bg-white transition-colors duration-300"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Schedule a Viewing
            </button>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-[#fbe7c5] rounded-sm flex items-center justify-center">
                <span className="text-[#144d3c] font-bold text-sm" style={{ fontFamily: 'Cormorant Garamond, serif' }}>P</span>
              </div>
              <div>
                <span className="text-white font-semibold tracking-[0.2em] text-sm uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Plusworld
                </span>
                <p className="text-white/40 text-[9px] tracking-[0.3em] uppercase leading-none">
                  Realtors & Investment Limited
                </p>
              </div>
            </div>
            <p
              className="text-white/50 text-sm leading-relaxed max-w-sm mb-8"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
            >
              Nigeria's foremost luxury real estate firm. Connecting discerning clients with
              exceptional properties across Lagos's most prestigious addresses since 2012.
            </p>
            {/* Contact */}
            <div className="space-y-3">
              {[
                { icon: <MapPin size={13} />, text: '14 Adeola Odeku Street, Victoria Island, Lagos' },
                { icon: <Phone size={13} />, text: '+234 (0) 801 234 5678' },
                { icon: <Mail size={13} />, text: 'concierge@plusworld.ng' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="text-[#fbe7c5]/60 mt-0.5">{item.icon}</div>
                  <span className="text-white/50 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white text-xs tracking-[0.25em] uppercase mb-6" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Navigation
            </p>
            <div className="space-y-4">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Property Listings', id: 'listings' },
                { label: 'Investor Portal', id: 'investor' },
                { label: 'About Us', id: 'about' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="block text-white/50 hover:text-[#fbe7c5] text-sm transition-colors duration-300 text-left"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={onTourClick}
                className="block text-white/50 hover:text-[#fbe7c5] text-sm transition-colors duration-300 text-left"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Schedule Private Tour
              </button>
            </div>
          </div>

          {/* Locations */}
          <div>
            <p className="text-white text-xs tracking-[0.25em] uppercase mb-6" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Our Markets
            </p>
            <div className="space-y-4">
              {['Victoria Island', 'Lekki Phase 1 & 2', 'Banana Island', 'Ibeju-Lekki', 'Ikoyi', 'Ajah'].map((loc) => (
                <div key={loc} className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#fbe7c5]/40" />
                  <span className="text-white/50 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>{loc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            © 2025 Plusworld Realtors and Investment Limited. All rights reserved. RC: 1234567
          </p>
          {/* Social */}
          <div className="flex items-center gap-4">
            {['IG', 'X', 'in', 'fb'].map((label) => (
              <button
                key={label}
                aria-label={label}
                className="w-8 h-8 border border-white/10 rounded-sm flex items-center justify-center text-white/40 hover:text-[#fbe7c5] hover:border-[#fbe7c5]/30 transition-all duration-300 text-[11px] font-medium"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
