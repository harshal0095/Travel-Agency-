
import React, { useState, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-animate', {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 2000);
  };

  return (
    <div ref={sectionRef} className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 contact-animate">
          <h1 className="text-5xl md:text-6xl font-black font-heading text-primary mb-6">Let's Plan Your Journey</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to pack your bags? Get in touch with us and we'll handle the rest.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-10 contact-animate">
            <div className="bg-white p-10 rounded-3xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Mail className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-heading mb-2 text-primary">Email Us</h3>
              <p className="text-gray-600">hello@trinetra.com</p>
              <p className="text-gray-600">booking@trinetra.com</p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-highlight/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Phone className="text-highlight w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-heading mb-2 text-primary">Call Us</h3>
              <p className="text-gray-600">+1 (800) AZURE-TRIP</p>
              <p className="text-gray-600">+1 (415) 555-1234</p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="text-accent w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-heading mb-2 text-primary">Visit Us</h3>
              <p className="text-gray-600">123 Adventure Way,</p>
              <p className="text-gray-600">San Francisco, CA 94103</p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:w-2/3 contact-animate">
            <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl">
              {formState === 'success' ? (
                <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-highlight rounded-full flex items-center justify-center mb-8 shadow-lg shadow-highlight/40">
                    <CheckCircle2 size={48} className="text-white" />
                  </div>
                  <h2 className="text-4xl font-black font-heading text-primary mb-4">Message Received!</h2>
                  <p className="text-xl text-gray-600 max-w-md">
                    Thank you for reaching out. One of our travel experts will contact you within the next 24 hours to start planning your dream trip.
                  </p>
                  <button 
                    onClick={() => setFormState('idle')}
                    className="mt-10 text-primary font-bold hover:text-accent transition-colors"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-primary font-bold mb-3">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full px-6 py-4 bg-secondary rounded-2xl border-2 border-transparent focus:border-accent focus:bg-white outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-primary font-bold mb-3">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full px-6 py-4 bg-secondary rounded-2xl border-2 border-transparent focus:border-accent focus:bg-white outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-primary font-bold mb-3">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="+1 (555) 000-0000" 
                        className="w-full px-6 py-4 bg-secondary rounded-2xl border-2 border-transparent focus:border-accent focus:bg-white outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-primary font-bold mb-3">Target Destination</label>
                      <select 
                        required
                        className="w-full px-6 py-4 bg-secondary rounded-2xl border-2 border-transparent focus:border-accent focus:bg-white outline-none transition-all duration-300 appearance-none"
                      >
                        <option value="">Select a location</option>
                        <option value="santorini">Santorini, Greece</option>
                        <option value="rockies">Rocky Mountains, USA</option>
                        <option value="maldives">Maldives</option>
                        <option value="bali">Bali, Indonesia</option>
                        <option value="switzerland">Swiss Alps</option>
                        <option value="other">Other / Custom</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-primary font-bold mb-3">Your Message</label>
                    <textarea 
                      required
                      rows={5} 
                      placeholder="Tell us about your dream trip..." 
                      className="w-full px-6 py-4 bg-secondary rounded-2xl border-2 border-transparent focus:border-accent focus:bg-white outline-none transition-all duration-300 resize-none"
                    ></textarea>
                  </div>

                  <button 
                    disabled={formState === 'loading'}
                    className="w-full bg-accent text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-xl hover:bg-primary transition-all duration-300 disabled:opacity-70"
                  >
                    {formState === 'loading' ? (
                      <>
                        <Loader2 className="animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Send size={24} />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
