import { Destination, Hotel, Flight } from '../utils/types';
import { Package } from '../utils/types';

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    country: 'Greece',
    description: 'Experience the stunning sunsets and white-washed buildings of this Greek paradise.',
    image:'https://static.vecteezy.com/system/resources/previews/049/855/259/non_2x/nature-background-high-resolution-wallpaper-for-a-serene-and-stunning-view-photo.jpg',
    price: 1200,
    rating: 4.8,
    reviews: 342,
    activities: ['Sightseeing', 'Photography', 'Wine Tasting', 'Beach'],
    featured: true
  },
  {
    id: '2',
    name: 'Bali',
    country: 'Indonesia',
    description: 'Tropical paradise with ancient temples, lush rice terraces, and pristine beaches.',
    image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 800,
    rating: 4.7,
    reviews: 567,
    activities: ['Adventure', 'Culture', 'Beach', 'Wellness'],
    featured: true
  },
  {
    id: '3',
    name: 'Tokyo',
    country: 'Japan',
    description: 'Modern metropolis blending cutting-edge technology with traditional culture.',
    image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 1500,
    rating: 4.9,
    reviews: 423,
    activities: ['Culture', 'Food', 'Shopping', 'Technology'],
    featured: true
  },
  {
    id: '4',
    name: 'Paris',
    country: 'France',
    description: 'The City of Light offers romance, art, and world-class cuisine.',
    image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 1100,
    rating: 4.6,
    reviews: 789,
    activities: ['Culture', 'Art', 'Food', 'Romance'],
    featured: false
  },
  {
    id: '5',
    name: 'Dubai',
    country: 'UAE',
    description: 'Luxury destination with stunning architecture and desert adventures.',
    image: 'https://images.pexels.com/photos/618833/pexels-photo-618833.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 1300,
    rating: 4.5,
    reviews: 234,
    activities: ['Luxury', 'Adventure', 'Shopping', 'Architecture'],
    featured: false
  },
  {
    id: '6',
    name: 'Maldives',
    country: 'Maldives',
    description: 'Crystal clear waters and overwater bungalows in tropical paradise.',
    image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 2000,
    rating: 4.9,
    reviews: 156,
    activities: ['Beach', 'Diving', 'Romance', 'Luxury'],
    featured: true
  }
];

export const hotels: Hotel[] = [
  {
    id: '1',
    name: 'Ocean View Resort',
    location: 'Santorini, Greece',
    image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 280,
    rating: 4.8,
    reviews: 245,
    amenities: ['Pool', 'Spa', 'Restaurant', 'WiFi', 'Balcony'],
    description: 'Luxury resort with breathtaking ocean views and world-class amenities.'
  },
  {
    id: '2',
    name: 'Tropical Paradise Hotel',
    location: 'Bali, Indonesia',
    image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 120,
    rating: 4.6,
    reviews: 189,
    amenities: ['Pool', 'Beach Access', 'Restaurant', 'WiFi', 'Garden'],
    description: 'Serene beachfront hotel surrounded by lush tropical gardens.'
  },
  {
    id: '3',
    name: 'Metropolitan Tokyo',
    location: 'Tokyo, Japan',
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 200,
    rating: 4.7,
    reviews: 334,
    amenities: ['Gym', 'Restaurant', 'WiFi', 'Business Center', 'City View'],
    description: 'Modern hotel in the heart of Tokyo with stunning city views.'
  },
  {
    id: '4',
    name: 'Parisian Elegance',
    location: 'Paris, France',
    image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 250,
    rating: 4.5,
    reviews: 267,
    amenities: ['Restaurant', 'WiFi', 'Concierge', 'Historic Building'],
    description: 'Elegant boutique hotel near the Champs-Élysées.'
  }
];

export const flights: Flight[] = [
  {
    id: '1',
    airline: 'SkyLine Airways',
    from: 'New York',
    to: 'Paris',
    departure: '10:30 AM',
    arrival: '11:45 PM',
    duration: '8h 15m',
    price: 650,
    stops: 0
  },
  {
    id: '2',
    airline: 'Global Express',
    from: 'Los Angeles',
    to: 'Tokyo',
    departure: '2:15 PM',
    arrival: '6:30 PM +1',
    duration: '11h 15m',
    price: 780,
    stops: 0
  },
  {
    id: '3',
    airline: 'Euro Wings',
    from: 'London',
    to: 'Santorini',
    departure: '7:45 AM',
    arrival: '1:20 PM',
    duration: '4h 35m',
    price: 320,
    stops: 1
  },
  {
    id: '4',
    airline: 'Pacific Air',
    from: 'Sydney',
    to: 'Bali',
    departure: '9:00 AM',
    arrival: '1:45 PM',
    duration: '6h 45m',
    price: 450,
    stops: 0
  }
];

export const packages: Package[] = [
  {
    id: '1',
    name: 'Greek Island Hopping Adventure',
    destination: 'Greece',
    duration: '7 Days, 6 Nights',
    description: 'Experience the magic of the Greek islands with this comprehensive package including Santorini, Mykonos, and Athens.',
    image: 'https://images.pexels.com/photos/161901/santorini-travel-greece-island-161901.jpeg?auto=compress&cs=tinysrgb&w=1200',
    price: 1899,
    originalPrice: 2299,
    rating: 4.8,
    reviews: 234,
    includes: ['Round-trip flights', '6 nights accommodation', 'Daily breakfast', 'Island transfers', 'Guided tours', 'Travel insurance'],
    highlights: ['Sunset viewing in Santorini', 'Mykonos nightlife experience', 'Acropolis guided tour', 'Traditional Greek cooking class'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Athens',
        description: 'Arrive in Athens and explore the historic Plaka district',
        activities: ['Airport transfer', 'Hotel check-in', 'Welcome dinner', 'Evening stroll in Plaka']
      },
      {
        day: 2,
        title: 'Athens Sightseeing',
        description: 'Full day exploring ancient Athens',
        activities: ['Acropolis tour', 'Parthenon visit', 'Ancient Agora', 'National Archaeological Museum']
      },
      {
        day: 3,
        title: 'Ferry to Santorini',
        description: 'Travel to the beautiful island of Santorini',
        activities: ['Morning ferry', 'Hotel check-in', 'Oia village tour', 'Sunset viewing']
      }
    ],
    featured: true
  },
  {
    id: '2',
    name: 'Bali Cultural & Beach Escape',
    destination: 'Indonesia',
    duration: '10 Days, 9 Nights',
    description: 'Immerse yourself in Balinese culture while enjoying pristine beaches and luxury accommodations.',
    image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=1200',
    price: 1599,
    originalPrice: 1899,
    rating: 4.7,
    reviews: 189,
    includes: ['Round-trip flights', '9 nights luxury resort', 'All meals included', 'Spa treatments', 'Cultural tours', 'Airport transfers'],
    highlights: ['Temple hopping tour', 'Rice terrace trekking', 'Traditional Balinese massage', 'Cooking class with local family'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Denpasar',
        description: 'Welcome to the Island of Gods',
        activities: ['Airport pickup', 'Resort check-in', 'Welcome cocktail', 'Beach relaxation']
      }
    ],
    featured: true
  },
  {
    id: '3',
    name: 'Tokyo Modern & Traditional',
    destination: 'Japan',
    duration: '8 Days, 7 Nights',
    description: 'Experience the perfect blend of ultra-modern Tokyo and traditional Japanese culture.',
    image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=1200',
    price: 2299,
    originalPrice: 2699,
    rating: 4.9,
    reviews: 156,
    includes: ['Round-trip flights', '7 nights hotel', 'JR Pass included', 'Daily breakfast', 'Guided tours', 'Cultural experiences'],
    highlights: ['Sushi making class', 'Mount Fuji day trip', 'Traditional tea ceremony', 'Robot restaurant show'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Tokyo',
        description: 'Welcome to the bustling capital of Japan',
        activities: ['Airport transfer', 'Hotel check-in', 'Shibuya crossing visit', 'Welcome dinner']
      }
    ],
    featured: true
  }
];