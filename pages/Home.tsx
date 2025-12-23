
import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Compass, Map, Shield, Globe2, Palmtree, Mountain, Ship } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const trendingRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Entrance
      const tl = gsap.timeline();
      tl.from('.hero-title-part', {
        y: 120,
        opacity: 0,
        rotateX: -45,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.5
      })
      .from('.hero-subtext', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.8')
      .from('.hero-image-box', {
        scale: 1.2,
        opacity: 0,
        duration: 2,
        ease: 'power2.out'
      }, '-=1.5')
      .from('.hero-cta', {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8
      }, '-=1');

      // Parallax on scroll for hero image
      gsap.to('.hero-image', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Stats Counting Effect
      gsap.from('.stat-number', {
        textContent: 0,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        stagger: 0.2,
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
        }
      });

      // Reveal Trending Cards
      gsap.from('.trending-card', {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: trendingRef.current,
          start: 'top 75%',
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative w-full overflow-hidden">
      {/* Immersive Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10">
            <h1 className="text-6xl md:text-8xl font-black font-heading text-primary leading-[0.9] mb-8 overflow-hidden">
              <span className="inline-block hero-title-part">UNFOLD</span> <br />
              <span className="inline-block hero-title-part text-accent">YOUR NEXT</span> <br />
              <span className="inline-block hero-title-part">CHAPTER</span>
            </h1>
            <p className="hero-subtext text-xl md:text-2xl text-charcoal/80 font-medium mb-12 max-w-xl leading-relaxed">
              We don't just book trips; we architect memories. Experience the world through our curated lenses of luxury and adventure.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/packages" 
                className="hero-cta group bg-primary text-white px-10 py-5 rounded-2xl font-bold text-lg flex items-center shadow-2xl hover:bg-accent transition-all duration-300"
              >
                Explore Destinations
                <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
              <div className="hero-cta hidden sm:flex items-center space-x-4 px-6 py-4 bg-white/50 backdrop-blur-md rounded-2xl border border-white/20">
                 <div className="flex -space-x-3">
                   {[1, 2, 3].map(i => (
                     <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
                   ))}
                 </div>
                 <span className="text-sm font-bold text-primary">2,400+ Joined this month</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative">
            <div className="hero-image-box relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(11,60,93,0.3)]">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200" 
                className="hero-image w-full h-full object-cover scale-110"
                alt="Tropical Destination"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <span className="block text-sm font-bold uppercase tracking-widest mb-1">Featured Location</span>
                <span className="text-3xl font-black font-heading">Bora Bora, French Polynesia</span>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-highlight p-8 rounded-3xl shadow-2xl rotate-3 hidden md:block">
               <Globe2 className="text-white w-10 h-10 mb-2" />
               <span className="text-white font-bold leading-tight block">100% Sustainable<br/>Travel Options</span>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section ref={statsRef} className="py-24 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-5xl md:text-6xl font-black font-heading text-accent mb-2">
                <span className="stat-number">15</span>+
              </div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-sm">Years Excellence</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-black font-heading text-accent mb-2">
                <span className="stat-number">500</span>+
              </div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-sm">Destinations</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-black font-heading text-accent mb-2">
                <span className="stat-number">25</span>k
              </div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-sm">Happy Travelers</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-black font-heading text-accent mb-2">
                <span className="stat-number">98</span>%
              </div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-sm">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Destinations */}
      <section ref={trendingRef} className="py-32">
        <div className="container mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-2xl">
            <h2 className="text-accent font-bold uppercase tracking-[0.3em] mb-4">The Selection</h2>
            <h3 className="text-5xl md:text-6xl font-black font-heading text-primary leading-tight">Trending Destinations <br/> This Season</h3>
          </div>
          <Link to="/packages" className="group flex items-center space-x-3 text-primary font-bold text-xl hover:text-accent transition-colors">
            <span>View All Packages</span>
            <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all">
              <ArrowRight size={20} />
            </div>
          </Link>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Swiss Alps', category: 'Adventure', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=600', icon: <Mountain /> },
            { title: 'Bali Coast', category: 'Relaxation', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600', icon: <Palmtree /> },
            { title: 'Norwegian Fjords', category: 'Cruise', img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=600', icon: <Ship /> }
          ].map((item, idx) => (
            <div key={idx} className="trending-card group relative aspect-[3/4] rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl">
              <img src={item.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-60"></div>
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="bg-accent/20 backdrop-blur-md w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-4 group-hover:bg-accent transition-colors duration-300">
                  {item.icon}
                </div>
                <span className="text-white/70 font-bold uppercase tracking-widest text-sm mb-1">{item.category}</span>
                <h4 className="text-3xl font-black font-heading text-white">{item.title}</h4>
                <div className="h-0 group-hover:h-12 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center mt-4">
                  <span className="text-white font-bold flex items-center">Book Now <ArrowRight size={16} className="ml-2" /></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Redesigned Features / Value Proposition */}
      <section className="py-32 bg-secondary/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col space-y-32">
             {/* Feature 1 */}
             <div className="flex flex-col lg:flex-row items-center gap-20">
               <div className="lg:w-1/2 relative">
                 <div className="aspect-square bg-white rounded-[4rem] overflow-hidden shadow-2xl rotate-3 relative z-10">
                   <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Service" />
                 </div>
                 <div className="absolute -top-10 -left-10 text-[15rem] font-black text-primary/5 leading-none select-none">01</div>
               </div>
               <div className="lg:w-1/2">
                 <Compass className="text-highlight w-16 h-16 mb-8" />
                 <h3 className="text-4xl md:text-5xl font-black font-heading text-primary mb-6">Expertly Curated <br/> Itineraries</h3>
                 <p className="text-xl text-gray-600 leading-relaxed mb-8">
                   Every journey we design is unique. We don't believe in "one size fits all" travel. Our experts spend hundreds of hours researching paths less traveled.
                 </p>
                 <ul className="space-y-4">
                   <li className="flex items-center font-bold text-primary">
                     <div className="w-6 h-6 rounded-full bg-highlight/20 flex items-center justify-center mr-3 text-highlight">✓</div>
                     Local hidden gems exclusive to Trinetra
                   </li>
                   <li className="flex items-center font-bold text-primary">
                     <div className="w-6 h-6 rounded-full bg-highlight/20 flex items-center justify-center mr-3 text-highlight">✓</div>
                     Flexible scheduling to match your pace
                   </li>
                 </ul>
               </div>
             </div>

             {/* Feature 2 */}
             <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
               <div className="lg:w-1/2 relative">
                 <div className="aspect-square bg-white rounded-[4rem] overflow-hidden shadow-2xl -rotate-3 relative z-10">
                   <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Support" />
                 </div>
                 <div className="absolute -top-10 -right-10 text-[15rem] font-black text-primary/5 leading-none select-none">02</div>
               </div>
               <div className="lg:w-1/2">
                 <Shield className="text-accent w-16 h-16 mb-8" />
                 <h3 className="text-4xl md:text-5xl font-black font-heading text-primary mb-6">Uncompromising <br/> Safety & Support</h3>
                 <p className="text-xl text-gray-600 leading-relaxed mb-8">
                   Travel with peace of mind. Our global concierge team is available 24/7 in every time zone to handle everything from re-bookings to emergency assistance.
                 </p>
                 <Link to="/process" className="inline-block bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-accent transition-colors">
                    Learn Our Process
                 </Link>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
