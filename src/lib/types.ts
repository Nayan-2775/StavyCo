import type { LucideIcon } from 'lucide-react';

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Amenity {
  name: string;
  icon: React.ElementType;
}

export interface Property {
  id: string;
  name:string;
  location: string;
  pricePerNight: number;
  rating: number;
  images: string[];
  description: string;
  longDescription: string;
  amenities: Amenity[];
  reviews: Review[];
  type: 'House' | 'Apartment' | 'Villa' | 'Hotel';
}
