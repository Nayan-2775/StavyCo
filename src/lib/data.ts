import type { Property, AmenityData } from '@/lib/types';
import { Wifi, Utensils, Tv, Waves, ParkingSquare, Snowflake, PawPrint, Dumbbell } from 'lucide-react';

const allProperties: Property[] = [
  {
    id: '1',
    name: 'Modern Beachfront Villa',
    location: 'Malibu, California',
    pricePerNight: 750,
    rating: 4.9,
    images: ['https://placehold.co/800x600.png', 'https://placehold.co/800x600.png', 'https://placehold.co/800x600.png', 'https://placehold.co/800x600.png'],
    description: 'Stunning villa with direct beach access and panoramic ocean views.',
    longDescription: 'Experience luxury living in this modern beachfront villa in the heart of Malibu. With floor-to-ceiling windows, an open-plan living space, and a private path to the beach, this property is the perfect coastal retreat. Enjoy spectacular sunsets from the expansive deck or relax in the infinity pool overlooking the Pacific.',
    amenities: [
      { name: 'WiFi', icon: 'Wifi' },
      { name: 'Kitchen', icon: 'Utensils' },
      { name: 'TV', icon: 'Tv' },
      { name: 'Pool', icon: 'Waves' },
      { name: 'Free Parking', icon: 'ParkingSquare' },
      { name: 'Air Conditioning', icon: 'Snowflake' },
    ],
    reviews: [
      { id: 'r1', author: 'Alice', avatar: 'https://placehold.co/40x40.png', rating: 5, comment: 'Absolutely breathtaking. The views are even better in person!', date: '2023-08-15' },
      { id: 'r2', author: 'Bob', avatar: 'https://placehold.co/40x40.png', rating: 4.8, comment: 'A perfect getaway. The house was clean, modern, and well-equipped.', date: '2023-07-20' },
    ],
    type: 'Villa',
  },
  {
    id: '2',
    name: 'Cozy Mountain Cabin',
    location: 'Aspen, Colorado',
    pricePerNight: 320,
    rating: 4.8,
    images: ['https://placehold.co/800x600.png', 'https://placehold.co/800x600.png', 'https://placehold.co/800x600.png'],
    description: 'Charming and rustic cabin, perfect for a mountain getaway.',
    longDescription: 'Escape to this cozy mountain cabin nestled in the woods of Aspen. With a stone fireplace, warm wood interiors, and stunning mountain views, it\'s the ideal spot for relaxation and adventure. Close to hiking trails and ski resorts, this cabin offers a perfect blend of rustic charm and modern comfort.',
    amenities: [
      { name: 'WiFi', icon: 'Wifi' },
      { name: 'Kitchen', icon: 'Utensils' },
      { name: 'TV', icon: 'Tv' },
      { name: 'Free Parking', icon: 'ParkingSquare' },
      { name: 'Pet Friendly', icon: 'PawPrint' },
    ],
    reviews: [
      { id: 'r3', author: 'Charlie', avatar: 'https://placehold.co/40x40.png', rating: 5, comment: 'The perfect cabin experience. So peaceful and beautiful.', date: '2023-09-05' },
      { id: 'r4', author: 'Diana', avatar: 'https://placehold.co/40x40.png', rating: 4.7, comment: 'We loved our stay. The cabin was warm and inviting.', date: '2023-08-10' },
    ],
    type: 'House',
  },
  {
    id: '3',
    name: 'Chic Downtown Loft',
    location: 'SoHo, New York',
    pricePerNight: 450,
    rating: 4.7,
    images: ['https://placehold.co/800x600.png', 'https://placehold.co/800x600.png'],
    description: 'Stylish and spacious loft in the heart of a vibrant neighborhood.',
    longDescription: 'Immerse yourself in the energy of New York City with a stay in this chic SoHo loft. Featuring high ceilings, large windows, and an open-concept design, this apartment is a stylish urban oasis. You\'ll be steps away from world-class shopping, art galleries, and restaurants.',
    amenities: [
      { name: 'WiFi', icon: 'Wifi' },
      { name: 'Kitchen', icon: 'Utensils' },
      { name: 'TV', icon: 'Tv' },
      { name: 'Air Conditioning', icon: 'Snowflake' },
      { name: 'Gym Access', icon: 'Dumbbell' },
    ],
    reviews: [
      { id: 'r5', author: 'Eve', avatar: 'https://placehold.co/40x40.png', rating: 4.6, comment: 'Incredible location and a beautiful apartment.', date: '2023-10-01' },
      { id: 'r6', author: 'Frank', avatar: 'https://placehold.co/40x40.png', rating: 4.8, comment: 'Spacious, clean, and right in the middle of everything.', date: '2023-09-12' },
    ],
    type: 'Apartment',
  },
  {
    id: '4',
    name: 'Secluded Lakeside Retreat',
    location: 'Lake Tahoe, California',
    pricePerNight: 400,
    rating: 4.9,
    images: ['https://placehold.co/800x600.png', 'https://placehold.co/800x600.png', 'https://placehold.co/800x600.png'],
    description: 'Peaceful house with private dock on the beautiful Lake Tahoe.',
    longDescription: 'Discover serenity at this secluded lakeside retreat. This charming house offers a private dock, expansive deck, and breathtaking views of Lake Tahoe. Whether you\'re swimming, kayaking, or simply relaxing by the water, this property provides an unforgettable escape from the everyday.',
    amenities: [
      { name: 'WiFi', icon: 'Wifi' },
      { name: 'Kitchen', icon: 'Utensils' },
      { name: 'TV', icon: 'Tv' },
      { name: 'Free Parking', icon: 'ParkingSquare' },
      { name: 'Pet Friendly', icon: 'PawPrint' },
    ],
    reviews: [
      { id: 'r7', author: 'Grace', avatar: 'https://placehold.co/40x40.png', rating: 5, comment: 'A hidden gem. The private dock was amazing.', date: '2023-07-30' },
      { id: 'r8', author: 'Heidi', avatar: 'https://placehold.co/40x40.png', rating: 4.9, comment: 'So peaceful and relaxing. We can\'t wait to come back.', date: '2023-06-25' },
    ],
    type: 'House',
  },
    {
    id: '5',
    name: 'Luxury Penthouse Suite',
    location: 'Downtown, Chicago',
    pricePerNight: 600,
    rating: 4.9,
    images: ['https://placehold.co/800x600.png', 'https://placehold.co/800x600.png', 'https://placehold.co/800x600.png'],
    description: 'Opulent penthouse with stunning city skyline views.',
    longDescription: 'Live the high life in this luxury penthouse suite in downtown Chicago. Offering panoramic views of the city skyline and Lake Michigan, this opulent apartment features designer furnishings, a gourmet kitchen, and access to five-star building amenities, including a rooftop pool and fitness center.',
    amenities: [
      { name: 'WiFi', icon: 'Wifi' },
      { name: 'Kitchen', icon: 'Utensils' },
      { name: 'TV', icon: 'Tv' },
      { name: 'Pool', icon: 'Waves' },
      { name: 'Gym Access', icon: 'Dumbbell' },
      { name: 'Air Conditioning', icon: 'Snowflake' },
    ],
    reviews: [
      { id: 'r9', author: 'Ivan', avatar: 'https://placehold.co/40x40.png', rating: 5, comment: 'The view from this penthouse is unreal. Absolutely spectacular.', date: '2023-11-01' },
      { id: 'r10', author: 'Judy', avatar: 'https://placehold.co/40x40.png', rating: 4.9, comment: 'Pure luxury. The amenities were top-notch.', date: '2023-10-15' },
    ],
    type: 'Apartment',
  },
  {
    id: '6',
    name: 'Historic Townhouse',
    location: 'Savannah, Georgia',
    pricePerNight: 280,
    rating: 4.8,
    images: ['https://placehold.co/800x600.png', 'https://placehold.co/800x600.png'],
    description: 'Charming townhouse in the heart of the historic district.',
    longDescription: 'Step back in time with a stay in this beautifully restored historic townhouse in Savannah. Located in the heart of the historic district, this property features classic architecture, elegant decor, and a private courtyard. Explore the city\'s charming squares, cobblestone streets, and rich history right from your doorstep.',
    amenities: [
      { name: 'WiFi', icon: 'Wifi' },
      { name: 'Kitchen', icon: 'Utensils' },
      { name: 'TV', icon: 'Tv' },
      { name: 'Air Conditioning', icon: 'Snowflake' },
    ],
    reviews: [
      { id: 'r11', author: 'Mallory', avatar: 'https://placehold.co/40x40.png', rating: 4.9, comment: 'Felt like we were living in a storybook. Beautifully decorated.', date: '2023-09-20' },
      { id: 'r12', author: 'Niaj', avatar: 'https://placehold.co/40x40.png', rating: 4.7, comment: 'Perfect location for exploring Savannah on foot.', date: '2023-08-22' },
    ],
    type: 'House',
  }
];

export function getProperties(): Property[] {
  return allProperties.map(p => ({...p, amenities: p.amenities.map(a => ({...a, icon: a.icon as string}))}));
}

export function getPropertyById(id: string): Property | undefined {
  const property = allProperties.find((p) => p.id === id);
  if (!property) return undefined;

  const iconMap: Record<string, React.ElementType> = {
    Wifi,
    Utensils,
    Tv,
    Waves,
    ParkingSquare,
    Snowflake,
    PawPrint,
    Dumbbell,
  };

  return {
    ...property,
    amenities: property.amenities.map(a => ({...a, icon: iconMap[a.icon as string]}))
  };
}

export function getFeaturedProperties(): Property[] {
  return allProperties.slice(0, 3).map(p => ({
    ...p,
    amenities: p.amenities.map(a => {
        const iconName = a.icon as string;
        const iconMap: Record<string, React.ElementType> = {
            Wifi, Utensils, Tv, Waves, ParkingSquare, Snowflake, PawPrint, Dumbbell
        };
        return {...a, icon: iconMap[iconName]};
    })
  }));
}

export const allAmenities: Omit<AmenityData, 'icon'>[] = [
    { id: 'wifi', name: 'WiFi' },
    { id: 'kitchen', name: 'Kitchen' },
    { id: 'tv', name: 'TV' },
    { id: 'pool', name: 'Pool' },
    { id: 'parking', name: 'Free Parking' },
    { id: 'ac', name: 'Air Conditioning' },
    { id: 'pets', name: 'Pet Friendly' },
    { id: 'gym', name: 'Gym' }
];
