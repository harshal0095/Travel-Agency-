
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ThreeBackground from './components/ThreeBackground';
import Home from './pages/Home';
import About from './pages/About';
import Packages from './pages/Packages';
import Process from './pages/Process';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import { gsap } from 'gsap';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Page transition animation
    const tl = gsap.timeline();
    tl.set('.page-transition-overlay', { y: '100%' })
      .to('.page-transition-overlay', { y: '0%', duration: 0.5, ease: 'power2.inOut' })
      .to('.page-transition-overlay', { y: '-100%', duration: 0.5, ease: 'power2.inOut', delay: 0.1 });
  }, [pathname]);
  
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans selection:bg-accent selection:text-white">
        <ScrollToTop />
        <div className="page-transition-overlay" />
        <ThreeBackground />
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/process" element={<Process />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
};

export default App;
