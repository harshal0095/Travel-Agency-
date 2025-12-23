
export interface TourPackage {
  id: string;
  title: string;
  category: 'Domestic' | 'International' | 'Honeymoon' | 'Adventure';
  price: string;
  duration: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}
