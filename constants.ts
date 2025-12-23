
import { TourPackage, Testimonial, ProcessStep } from './types';

export const COLORS = {
  PRIMARY: '#0B3C5D',
  SECONDARY: '#F5F9FC',
  ACCENT: '#FF8C42',
  HIGHLIGHT: '#1ABC9C',
  CHARCOAL: '#1E1E1E',
};

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: '1',
    title: 'Santorini Sunset Escape',
    category: 'International',
    price: '$2,499',
    duration: '7 Days',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=800',
    description: 'Experience the magical white buildings and blue domes of Greece.'
  },
  {
    id: '2',
    title: 'Rocky Mountain Adventure',
    category: 'Adventure',
    price: '$1,250',
    duration: '5 Days',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    description: 'Hike through breathtaking peaks and crystal clear alpine lakes.'
  },
  {
    id: '3',
    title: 'Maldives Overwater Bliss',
    category: 'Honeymoon',
    price: '$4,800',
    duration: '10 Days',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800',
    description: 'Luxury retreats in the heart of the Indian Ocean.'
  },
  {
    id: '4',
    title: 'Grand Canyon Explorer',
    category: 'Domestic',
    price: '$899',
    duration: '3 Days',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&q=80&w=800',
    description: 'A deep dive into one of the worlds most iconic natural wonders.'
  },
  {
    id: '5',
    title: 'Bali Spiritual Retreat',
    category: 'Honeymoon',
    price: '$1,950',
    duration: '8 Days',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800',
    description: 'Ancient temples, lush jungles, and serene beaches.'
  },
  {
    id: '6',
    title: 'Swiss Alps Ski Week',
    category: 'Adventure',
    price: '$3,200',
    duration: '7 Days',
    image: 'https://images.unsplash.com/photo-1502901664698-1104403bc883?auto=format&fit=crop&q=80&w=800',
    description: 'World-class slopes and cozy chalets in Zermatt.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Solo Traveler',
    content: 'Trinetra made my dream trip to Greece a reality. The attention to detail and seamless logistics were incredible!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    name: 'The Millers',
    role: 'Honeymooners',
    content: 'Our Maldives honeymoon was literal perfection. We didn\'t have to worry about a single thing from start to finish.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=miller'
  },
  {
    id: '3',
    name: 'Mark Thompson',
    role: 'Adventure Enthusiast',
    content: 'The Rocky Mountain tour was exactly what I needed. Professional guides and spectacular routes!',
    rating: 4,
    avatar: 'https://i.pravatar.cc/150?u=mark'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Choose Destination',
    description: 'Browse through our curated list of global and local tour packages that match your interests.'
  },
  {
    number: '02',
    title: 'Customize Trip',
    description: 'Work with our expert planners to tailor the itinerary to your preferences and budget.'
  },
  {
    number: '03',
    title: 'Book & Travel',
    description: 'Confirm your booking with a secure payment and get ready for the journey of a lifetime.'
  }
];
