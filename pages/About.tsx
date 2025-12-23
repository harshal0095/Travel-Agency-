
import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Award, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reveal-text', {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reveal-text',
          start: 'top 80%',
        }
      });

      gsap.from('.reveal-image', {
        opacity: 0,
        scale: 0.8,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reveal-image',
          start: 'top 80%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2">
            <h2 className="text-accent font-bold uppercase tracking-widest mb-4 reveal-text">Our Story</h2>
            <h1 className="text-4xl md:text-6xl font-black font-heading text-primary mb-8 leading-tight reveal-text">
              Passionate About <br />
              New Discoveries
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed mb-6 reveal-text">
              Trinetra was born from a simple desire: to make high-end travel accessible to those who seek more than just a destination. We believe that travel is the ultimate form of education and a bridge to understanding different cultures.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed reveal-text">
              For over a decade, we have been crafting bespoke journeys that prioritize comfort without sacrificing the thrill of exploration. Our team of 40+ dedicated travel experts works around the clock to ensure every detail of your trip is flawless.
            </p>
          </div>
          <div className="lg:w-1/2 reveal-image">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800" 
                alt="Travel Team" 
                className="rounded-3xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-accent rounded-3xl -z-0 opacity-20"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
          <div className="text-center p-8 reveal-text">
            <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Users className="text-primary w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold font-heading mb-4 text-primary">15k+ Happy Travelers</h3>
            <p className="text-gray-600">Building lasting relationships and memories with every group and family we serve.</p>
          </div>
          <div className="text-center p-8 reveal-text">
            <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Award className="text-highlight w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold font-heading mb-4 text-primary">Top Industry Awards</h3>
            <p className="text-gray-600">Recognized as the premier luxury travel agency by leading global tourism boards.</p>
          </div>
          <div className="text-center p-8 reveal-text">
            <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Heart className="text-accent w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold font-heading mb-4 text-primary">Sustainable Travel</h3>
            <p className="text-gray-600">Committed to preserving the planet and supporting local communities at every destination.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
