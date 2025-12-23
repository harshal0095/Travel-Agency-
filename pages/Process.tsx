
import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../constants';
import { Search, PenTool, CheckCircle, Ticket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        opacity: 0,
        x: (index) => (index % 2 === 0 ? -100 : 100),
        duration: 1.2,
        stagger: 0.3,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        }
      });
      
      // Vertical line animation
      gsap.from('.timeline-line', {
        height: 0,
        duration: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 50%',
          end: 'bottom 50%',
          scrub: 1,
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const icons = [<Search size={32}/>, <PenTool size={32}/>, <CheckCircle size={32}/>];

  return (
    <div className="pt-32 pb-24 overflow-hidden">
      <div className="container mx-auto px-6 text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-black font-heading text-primary mb-6">Our Booking Process</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          We've streamlined our process to ensure your booking experience is as relaxing as your vacation.
        </p>
      </div>

      <div ref={containerRef} className="container mx-auto px-6 relative">
        {/* Central Timeline Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gray-200 -translate-x-1/2 z-0">
          <div className="timeline-line absolute top-0 left-0 w-full bg-accent z-10" />
        </div>

        <div className="space-y-24">
          {PROCESS_STEPS.map((step, index) => (
            <div 
              key={step.number} 
              className={`process-step flex flex-col md:flex-row items-center justify-between gap-12 z-10 relative ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className={`md:w-5/12 ${index % 2 !== 0 ? 'md:text-right' : 'md:text-left'} text-center`}>
                <div className={`inline-block p-6 rounded-3xl bg-white shadow-xl mb-6 text-accent`}>
                  {icons[index]}
                </div>
                <h2 className="text-3xl font-black font-heading text-primary mb-4">{step.title}</h2>
                <p className="text-lg text-gray-600 leading-relaxed">{step.description}</p>
              </div>

              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary border-4 border-white shadow-xl items-center justify-center text-white font-black text-xl z-20">
                {step.number}
              </div>

              <div className="md:w-5/12 flex justify-center">
                 <div className="w-full max-w-sm aspect-video bg-white rounded-3xl shadow-lg flex items-center justify-center border-4 border-dashed border-gray-100 p-8 overflow-hidden group">
                   <img 
                    src={`https://picsum.photos/seed/${step.number}/800/600`} 
                    alt={step.title}
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                   />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-32 text-center">
        <div className="bg-primary p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Ticket size={200} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-heading text-white mb-8 relative z-10">Ready to Start Planning?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto relative z-10">Join thousands of travelers who found their paradise with Trinetra.</p>
          <a 
            href="#/contact" 
            className="inline-block bg-accent text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white hover:text-primary transition-all duration-300 relative z-10 shadow-xl"
          >
            Claim Your Itinerary
          </a>
        </div>
      </div>
    </div>
  );
};

export default Process;
