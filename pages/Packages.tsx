
import React, { useState, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TOUR_PACKAGES } from '../constants';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Packages: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const categories = ['All', 'Domestic', 'International', 'Honeymoon', 'Adventure'];
  
  const filteredPackages = filter === 'All' 
    ? TOUR_PACKAGES 
    : TOUR_PACKAGES.filter(p => p.category === filter);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.package-card', {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, [filter]);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-black font-heading text-primary mb-6">Our Tour Packages</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
          From budget-friendly local trips to ultra-luxurious international escapes, find your next adventure here.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
                filter === cat 
                ? 'bg-accent text-white shadow-lg scale-105' 
                : 'bg-white text-primary border border-gray-200 hover:border-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div ref={containerRef} className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredPackages.map((pkg) => (
          <div 
            key={pkg.id} 
            className="package-card group bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
          >
            <div className="relative h-72 overflow-hidden">
              <img 
                src={pkg.image} 
                alt={pkg.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-6 left-6 bg-accent text-white px-5 py-1.5 rounded-full text-sm font-bold shadow-lg">
                {pkg.category}
              </div>
            </div>
            
            <div className="p-8">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center text-highlight font-semibold">
                  <Clock size={16} className="mr-2" />
                  {pkg.duration}
                </div>
                <div className="text-2xl font-black text-primary">
                  {pkg.price}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold font-heading text-primary mb-4 group-hover:text-accent transition-colors">
                {pkg.title}
              </h3>
              
              <p className="text-gray-600 mb-8 line-clamp-2">
                {pkg.description}
              </p>
              
              <Link 
                to="/contact" 
                className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex justify-center items-center group-hover:bg-accent transition-colors duration-300"
              >
                Book Package
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
