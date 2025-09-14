export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  activities: string[];
  featured: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  amenities: string[];
  description: string;
}

export interface Flight {
  id: string;
  airline: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  stops: number;
}

export interface Booking {
  id: string;
  userId: string;
  type: 'hotel' | 'flight' | 'package';
  itemId: string;
  date: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  total: number;
  guests?: number;
  checkIn?: string;
  checkOut?: string;
  flightDate?: string;
  returnDate?: string;
}

export interface Package {
  id: string;
  name: string;
  destination: string;
  duration: string;
  description: string;
  image: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  includes: string[];
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    activities: string[];
  }[];
  featured: boolean;
}