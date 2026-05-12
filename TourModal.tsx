import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, User, Phone, Mail, MessageSquare, CheckCircle } from 'lucide-react';
import { locations } from '../data/properties';

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TourModal({ isOpen, onClose }: TourModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    date: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', location: '', date: '', message: '' });
      onClose();
    }, 3500);
  };

  const inputClass = `w-full bg-[#fafaf8] border border-slate-200 rounded-sm px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#144d3c] transition-colors duration-200`;
  const labelClass = `text-[10px] tracking-[0.2em] uppercase text-slate-400 mb-1.5 block`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-70 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="bg-white w-full max-w-lg rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-[#144d3c] px-8 py-6 flex items-start justify-between">
                <div>
                  <p
                    className="text-[#fbe7c5]/60 text-[10px] tracking-[0.3em] uppercase mb-1"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Plusworld Realtors
                  </p>
                  <h3
                    className="text-white text-2xl font-light"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    Schedule a Private Viewing
                  </h3>
                  <p
                    className="text-white/50 text-xs mt-1"
                    style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                  >
                    Our team will confirm within 2 business hours.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/50 hover:text-white transition-colors mt-1"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Form / Success */}
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-12 flex flex-col items-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                      className="w-16 h-16 bg-[#144d3c]/10 rounded-full flex items-center justify-center mb-5"
                    >
                      <CheckCircle size={28} className="text-[#144d3c]" />
                    </motion.div>
                    <h4
                      className="text-[#0d3328] text-2xl font-light mb-2"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      Request Confirmed
                    </h4>
                    <p
                      className="text-slate-400 text-sm leading-relaxed"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      Thank you, {form.name || 'valued client'}. Our concierge team will be in touch shortly to confirm your private viewing.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="p-8 space-y-5"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass} style={{ fontFamily: 'DM Sans, sans-serif' }}>
                          <User size={9} className="inline mr-1" />Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          required
                          className={inputClass}
                          style={{ fontFamily: 'DM Sans, sans-serif' }}
                        />
                      </div>
                      <div>
                        <label className={labelClass} style={{ fontFamily: 'DM Sans, sans-serif' }}>
                          <Phone size={9} className="inline mr-1" />Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+234 000 000 0000"
                          required
                          className={inputClass}
                          style={{ fontFamily: 'DM Sans, sans-serif' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass} style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        <Mail size={9} className="inline mr-1" />Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className={inputClass}
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass} style={{ fontFamily: 'DM Sans, sans-serif' }}>
                          <MapPin size={9} className="inline mr-1" />Location Interest
                        </label>
                        <select
                          name="location"
                          value={form.location}
                          onChange={handleChange}
                          required
                          className={inputClass}
                          style={{ fontFamily: 'DM Sans, sans-serif' }}
                        >
                          <option value="">Select location</option>
                          {locations.map((loc) => (
                            <option key={loc} value={loc}>{loc}</option>
                          ))}
                          <option value="All Locations">Open to All</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass} style={{ fontFamily: 'DM Sans, sans-serif' }}>
                          <Calendar size={9} className="inline mr-1" />Preferred Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          required
                          className={inputClass}
                          style={{ fontFamily: 'DM Sans, sans-serif' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass} style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        <MessageSquare size={9} className="inline mr-1" />Message (Optional)
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements, budget, or specific property of interest..."
                        rows={3}
                        className={`${inputClass} resize-none`}
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#144d3c] text-white text-sm font-semibold tracking-[0.2em] uppercase rounded-sm hover:bg-[#0d3328] transition-colors duration-300"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      Request Private Viewing
                    </button>

                    <p
                      className="text-slate-400 text-[10px] text-center leading-relaxed"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      By submitting, you agree to be contacted by Plusworld's concierge team.
                      Your details will never be shared with third parties.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
