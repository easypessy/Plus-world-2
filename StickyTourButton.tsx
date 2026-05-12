import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck } from 'lucide-react';

interface StickyTourButtonProps {
  onClick: () => void;
}

export default function StickyTourButton({ onClick }: StickyTourButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClick}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-3.5 bg-[#144d3c] text-white rounded-sm shadow-xl shadow-[#144d3c]/30 hover:bg-[#0d3328] hover:shadow-[#0d3328]/40 hover:-translate-y-0.5 transition-all duration-300"
        >
          <CalendarCheck size={16} />
          <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Private Tour
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
