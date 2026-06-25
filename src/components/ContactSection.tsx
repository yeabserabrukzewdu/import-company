import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Globe, Send, CheckCircle2, Facebook, Linkedin, Instagram, Twitter } from 'lucide-react';
import { ContactMessage } from '../types';
import EthiopiaMap from './EthiopiaMap';

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactMessage>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSent(false);
  };

  return (
    <section id="contact" className="py-24 bg-stone-100/40 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-emerald via-brand-gold to-brand-emerald/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Text */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans font-extrabold text-xs tracking-widest text-brand-emerald uppercase block mb-2">
            Contact Info
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight">
            Connect With Our Global Trade Team
          </h2>
          <div className="w-16 h-1 bg-brand-gold rounded-full mx-auto mt-4 mb-6" />
          <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed">
            Have questions about shipment schedules, animal health protocols, or custom packaging options? Send us a message or visit our regional headquarters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Details block (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Contact Information card */}
            <div className="bg-white rounded-3xl border border-stone-200/60 p-8 shadow-sm flex flex-col text-left">
              <h3 className="font-display font-bold text-lg text-stone-900 mb-6 border-b border-stone-100 pb-3">
                Corporate Headquarters
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-emerald-light border border-brand-emerald/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-emerald" />
                  </div>
                  <div>
                    <span className="font-sans font-bold text-[10px] text-stone-400 uppercase tracking-widest block">Address Location</span>
                    <p className="font-sans text-sm text-stone-700 font-semibold mt-1">
                      Addama Town, Oromia Region, Ethiopia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold-light border border-brand-gold/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <span className="font-sans font-bold text-[10px] text-stone-400 uppercase tracking-widest block">Direct Phone Line</span>
                    <a href="tel:+251913251444" className="font-sans text-sm text-stone-700 font-semibold hover:text-brand-emerald transition-colors mt-1 block">
                      +251 913 251 444
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-emerald-light border border-brand-emerald/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-emerald" />
                  </div>
                  <div>
                    <span className="font-sans font-bold text-[10px] text-stone-400 uppercase tracking-widest block">Official Email Contacts</span>
                    <a href="mailto:info@aminabdulkadirhassen.com" className="font-sans text-sm text-stone-700 font-semibold hover:text-brand-emerald transition-colors mt-1 block break-all">
                      info@aminabdulkadirhassen.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <span className="font-sans font-bold text-[10px] text-stone-400 uppercase tracking-widest block">Global Web Portal</span>
                    <a href="https://www.aminabdulkadirhassen.com" target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-stone-700 font-semibold hover:text-brand-emerald transition-colors mt-1 block">
                      www.aminabdulkadirhassen.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 border-t border-stone-100 pt-6">
                <span className="font-sans font-bold text-[10px] text-stone-400 uppercase tracking-widest block mb-4 text-left">Connect with us</span>
                <div className="flex gap-3">
                  <a href="#" className="w-8 h-8 rounded-lg bg-stone-50 border border-stone-200/60 flex items-center justify-center text-stone-500 hover:text-brand-emerald hover:bg-brand-emerald-light/30 hover:border-brand-emerald/20 transition-all">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-lg bg-stone-50 border border-stone-200/60 flex items-center justify-center text-stone-500 hover:text-brand-emerald hover:bg-brand-emerald-light/30 hover:border-brand-emerald/20 transition-all">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-lg bg-stone-50 border border-stone-200/60 flex items-center justify-center text-stone-500 hover:text-brand-emerald hover:bg-brand-emerald-light/30 hover:border-brand-emerald/20 transition-all">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-lg bg-stone-50 border border-stone-200/60 flex items-center justify-center text-stone-500 hover:text-brand-emerald hover:bg-brand-emerald-light/30 hover:border-brand-emerald/20 transition-all">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Map Placeholder Graphic showcasing Ethiopian map */}
            <div className="bg-brand-primary text-white rounded-3xl p-8 shadow-sm border border-stone-800 flex flex-col justify-between h-full relative overflow-hidden">
              <div className="absolute inset-0 bg-brand-emerald/5 mix-blend-color-dodge opacity-20 pointer-events-none" />
              
              <div className="text-left z-10">
                <span className="font-sans font-extrabold text-[10px] text-brand-gold uppercase tracking-widest block mb-1">Our Roots</span>
                <h3 className="font-display font-bold text-lg text-white mb-3">Ethiopia Sourcing Hub</h3>
                <p className="font-sans text-xs text-stone-300 leading-relaxed">
                  We maintain a wide network of local washing stations, cattle pastoral networks, and fruit plantations throughout Oromia, Sidamo, Yirgacheffe, and the fertile Rift Valley.
                </p>
              </div>

              {/* Stylized Vector Map representation */}
              <div className="my-6 w-full h-[320px] z-10 rounded-2xl overflow-hidden shadow-md">
                <EthiopiaMap />
              </div>

              <div className="text-left text-[10px] text-stone-400 font-mono z-10 flex items-center gap-1.5 bg-stone-900/40 p-3 rounded-xl border border-stone-800">
                <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse" />
                <span>ACTIVE EXPORTS: AIR & SEA FREIGHT FREQUENCIES IN TRANSIT</span>
              </div>
            </div>

          </div>

          {/* Right Message Form (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-stone-200/60 p-8 shadow-sm text-left">
              {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-stone-900 border-b border-stone-100 pb-3 mb-4">
                    Send an Instant Message
                  </h3>

                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Salim Al-Otaibi"
                      className="px-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="salim@merchant.com"
                      className="px-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Subject Matter
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Sourcing Yirgacheffe Grade 1 washed"
                      className="px-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans font-semibold text-xs text-stone-700 uppercase tracking-wider mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Provide some details on your question, custom volume requirements or shipment dates..."
                      className="px-4 py-2.5 rounded-xl border border-stone-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/10 outline-none text-sm transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-emerald hover:bg-brand-primary disabled:bg-stone-300 text-white font-sans font-bold text-sm uppercase tracking-wider shadow-md transition-colors cursor-pointer mt-4"
                  >
                    {isSending ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="py-12 px-4 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-brand-emerald-light rounded-full border border-brand-emerald/20 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-brand-emerald" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-stone-900">
                    Message Sent Successfully
                  </h3>
                  
                  <p className="font-sans text-stone-600 text-xs mt-3 leading-relaxed max-w-sm">
                    Thank you. Your message has been routed to our team inbox. One of our regional coordinators will reply to you at <strong>{formData.email}</strong> shortly.
                  </p>

                  <button
                    onClick={handleReset}
                    className="mt-6 px-5 py-2.5 rounded-xl border border-stone-200 hover:border-stone-300 hover:bg-stone-50 font-sans font-bold text-xs text-stone-600 uppercase tracking-wider transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
