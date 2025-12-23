
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-secondary pt-20 pb-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center space-x-2 mb-6">
            <Globe className="text-highlight w-8 h-8" />
            <span className="text-2xl font-bold font-heading text-white">Trinetra</span>
          </div>
          <p className="text-gray-300 mb-8 leading-relaxed">
            Crafting unforgettable experiences since 2010. We turn your travel dreams into reality with personalized itineraries and world-class service.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-accent transition-colors"><Instagram /></a>
            <a href="#" className="hover:text-accent transition-colors"><Twitter /></a>
            <a href="#" className="hover:text-accent transition-colors"><Facebook /></a>
          </div>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6 text-white font-heading">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors">About Us</Link></li>
            <li><Link to="/packages" className="text-gray-300 hover:text-accent transition-colors">Tour Packages</Link></li>
            <li><Link to="/process" className="text-gray-300 hover:text-accent transition-colors">Our Process</Link></li>
            <li><Link to="/testimonials" className="text-gray-300 hover:text-accent transition-colors">Success Stories</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6 text-white font-heading">Legal</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Terms of Service</a></li>
            <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Booking Policy</a></li>
            <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Disclaimer</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6 text-white font-heading">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3 text-gray-300">
              <Phone size={18} className="text-accent" />
              <span>+1 (800) AZURE-TRIP</span>
            </li>
            <li className="flex items-center space-x-3 text-gray-300">
              <Mail size={18} className="text-accent" />
              <span>hello@trinetra.com</span>
            </li>
            <li className="flex items-start space-x-3 text-gray-300">
              <MapPin size={18} className="text-accent mt-1" />
              <span>123 Adventure Way,<br />San Francisco, CA 94103</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Trinetra Travel Agency. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
