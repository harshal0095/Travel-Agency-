
import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        opacity: 0,
        scale: 0.9,
        stagger: 0.2,
        duration: 1,
        ease: 'back.out(1.7)'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-black font-heading text-primary mb-6">What Our Travelers Say</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Read real stories from real people who explored the world with Trinetra.
        </p>
      </div>

      <div ref={containerRef} className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {TESTIMONIALS.map((t) => (
          <div 
            key={t.id} 
            className="testimonial-card bg-white p-10 rounded-[2.5rem] shadow-xl relative hover:shadow-2xl transition-all duration-300 border-b-8 border-highlight"
          >
            <div className="absolute top-8 right-8 text-gray-100">
              <Quote size={64} fill="currentColor" />
            </div>
            
            <div className="flex items-center mb-8">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={18} 
                  className={i < t.rating ? 'text-accent' : 'text-gray-300'} 
                  fill={i < t.rating ? 'currentColor' : 'none'} 
                />
              ))}
            </div>

            <p className="text-xl text-primary italic leading-relaxed mb-8 relative z-10">
              "{t.content}"
            </p>

            <div className="flex items-center space-x-4">
              <img 
                src={t.avatar} 
                alt={t.name} 
                className="w-16 h-16 rounded-full border-2 border-highlight"
              />
              <div>
                <h4 className="font-bold text-primary text-lg">{t.name}</h4>
                <p className="text-gray-500 font-medium">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-24 bg-white py-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-around gap-12 text-center opacity-40 grayscale">
            <div className="text-4xl font-black font-heading tracking-tighter">TRAVELER MAGAZINE</div>
            <div className="text-4xl font-black font-heading tracking-tighter">VOYAGE WEEKLY</div>
            <div className="text-4xl font-black font-heading tracking-tighter">GLOBAL EXPLORER</div>
            <div className="text-4xl font-black font-heading tracking-tighter">ADVENTURE CO.</div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
