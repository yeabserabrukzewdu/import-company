import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, ShieldCheck, Mail, Building, FileText, Globe } from 'lucide-react';
import { QuoteRequest } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: 'coffee' | 'livestock' | 'fruits' | 'all';
}

export default function QuoteModal({ isOpen, onClose, defaultCategory = 'all' }: QuoteModalProps) {
  const [formData, setFormData] = useState<QuoteRequest>({
    fullName: '',
    email: '',
    companyName: '',
    phone: '',
    productCategory: defaultCategory === 'all' ? 'all' : defaultCategory,
    estimatedVolume: '',
    destinationCountry: '',
    additionalMessage: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      companyName: '',
      phone: '',
      productCategory: 'all',
      estimatedVolume: '',
      destinationCountry: '',
      additionalMessage: ''
    });
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-900/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl relative z-10 overflow-hidden border border-stone-200"
        >
          {/* Top Banner accent */}
          <div className="h-2 bg-gradient-to-r from-brand-emerald via-brand-gold to-orange-500 w-full" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSubmitted ? (
            <div className="p-8 text-left">
              <div className="mb-6">
                <span className="font-sans font-extrabold text-xs tracking-wider text-brand-emerald uppercase block mb-1">
                  Global Trade Inquiry
                </span>
                <h3 className="font-display font-bold text-2xl text-brand-primary">
                  Request a Custom Quote
                </h3>
                <p className="font-sans text-xs text-stone-500 mt-1 leading-relaxed">
                  Provide your business requirements below, and our specialized agricultural export coordinators will review details and compile a formal quote within 1 business day.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* 2x2 grid for contact details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="px-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Corporate Email *
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-4 w-4 h-4 text-stone-400" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Company Name
                    </label>
                    <div className="relative flex items-center">
                      <Building className="absolute left-4 w-4 h-4 text-stone-400" />
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="e.g. Al-Madina Food Imports"
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 019-2834"
                      className="px-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Logistics details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Export Product Category *
                    </label>
                    <div className="relative flex items-center">
                      <FileText className="absolute left-4 w-4 h-4 text-stone-400 pointer-events-none" />
                      <select
                        value={formData.productCategory}
                        onChange={(e) => setFormData({ ...formData, productCategory: e.target.value as any })}
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm bg-white cursor-pointer appearance-none transition-all"
                      >
                        <option value="all">All Categories</option>
                        <option value="coffee">Coffee Export Only</option>
                        <option value="livestock">Livestock Export Only</option>
                        <option value="fruits">Fruits Export Only</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Target Destination Country *
                    </label>
                    <div className="relative flex items-center">
                      <Globe className="absolute left-4 w-4 h-4 text-stone-400" />
                      <input
                        type="text"
                        required
                        value={formData.destinationCountry}
                        onChange={(e) => setFormData({ ...formData, destinationCountry: e.target.value })}
                        placeholder="e.g. Saudi Arabia, UAE, Germany"
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                    Estimated Order Volume & Frequency *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.estimatedVolume}
                    onChange={(e) => setFormData({ ...formData, estimatedVolume: e.target.value })}
                    placeholder="e.g. 10 Metric Tons (Monthly), 500 Cattle Heads"
                    className="px-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                    Additional Message & Packaging Specifications
                  </label>
                  <textarea
                    rows={3}
                    value={formData.additionalMessage}
                    onChange={(e) => setFormData({ ...formData, additionalMessage: e.target.value })}
                    placeholder="Provide specific grade requirements, packaging types (e.g. jute bags vs cardboard boxes), or shipping preferences..."
                    className="px-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all resize-none"
                  />
                </div>

                {/* Policy warning */}
                <div className="flex items-start gap-2 text-[10px] text-stone-400 bg-stone-50 p-3 rounded-lg">
                  <ShieldCheck className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                  <span>By submitting this inquiry, you agree to our privacy standards. Your corporate details are kept confidential and are strictly used to coordinate official international trade arrangements.</span>
                </div>

                {/* Actions */}
                <div className="pt-2 flex justify-end gap-3 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl border border-stone-200 hover:border-stone-300 hover:bg-stone-50 font-sans font-bold text-xs text-stone-500 uppercase tracking-wider transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-brand-emerald hover:bg-brand-primary disabled:bg-stone-300 text-white font-sans font-bold text-xs uppercase tracking-wider shadow-md transition-colors"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Submit Inquiry
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Success State */
            <div className="p-12 text-center flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 15 }}
                className="w-20 h-20 bg-brand-emerald-light rounded-full border border-brand-emerald/20 flex items-center justify-center mb-6"
              >
                <CheckCircle2 className="w-12 h-12 text-brand-emerald" />
              </motion.div>

              <h3 className="font-display font-bold text-2xl text-brand-primary">
                Inquiry Received Successfully
              </h3>
              
              <p className="font-sans text-stone-600 text-sm mt-3 leading-relaxed max-w-md">
                Thank you for your interest in partnering with <strong>Amin Abdulkadir Hassen</strong>. We have dispatched your request to our global agricultural export coordinators.
              </p>

              <div className="bg-stone-50 rounded-xl p-4 border border-stone-100 mt-6 text-left text-xs text-stone-500 font-sans max-w-sm space-y-1">
                <div><strong>Inquirer:</strong> {formData.fullName} ({formData.companyName || 'Private'})</div>
                <div><strong>Target Destination:</strong> {formData.destinationCountry}</div>
                <div><strong>Product Code:</strong> {formData.productCategory.toUpperCase()}</div>
                <div className="pt-2 border-t border-stone-200/50 mt-2 text-[10px] text-stone-400">
                  A verification confirmation has been sent to <strong>{formData.email}</strong>. Reference ID: EXP-{Math.floor(100000 + Math.random() * 900000)}
                </div>
              </div>

              <button
                onClick={handleReset}
                className="mt-8 px-6 py-3 rounded-xl bg-brand-emerald hover:bg-brand-primary text-white font-sans font-bold text-sm shadow-md transition-colors"
              >
                Return to Website
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
