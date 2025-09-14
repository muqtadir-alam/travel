import React from 'react';
import { Star, Wifi, Car, Coffee, Waves, MapPin } from 'lucide-react';
import { Hotel } from '../utils/types';

interface HotelCardProps {
  hotel: Hotel;
  onViewDetails?: () => void;
}

const amenityIcons: Record<string, React.ComponentType<any>> = {
  WiFi: Wifi,
  Pool: Waves,
  Restaurant: Coffee,
  Gym: Car,
  Spa: Waves,
  'Beach Access': Waves,
  'Business Center': Car,
  'City View': MapPin,
  Garden: Waves,
  Balcony: MapPin,
  'Historic Building': MapPin,
  Concierge: MapPin
};

const HotelCard: React.FC<HotelCardProps> = ({ hotel, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-56 object-cover"
        />
        <div className="absolute top-4 left-4 bg-gradient-to-r from-green-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Best Value
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors cursor-pointer">
            {hotel.name}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium text-gray-700">{hotel.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{hotel.location}</span>
        </div>
        
        <p className="text-gray-700 text-sm mb-4">
          {hotel.description}
        </p>
        
        <div className="flex flex-wrap gap-3 mb-4">
          {hotel.amenities.slice(0, 4).map((amenity, index) => {
            const IconComponent = amenityIcons[amenity] || Wifi;
            return (
              <div key={index} className="flex items-center space-x-1 text-gray-600">
                <IconComponent className="w-4 h-4" />
                <span className="text-xs">{amenity}</span>
              </div>
            );
          })}
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">${hotel.price}</span>
            <span className="text-gray-600 text-sm">/night</span>
          </div>
          <button 
            onClick={onViewDetails}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200 hover:shadow-lg"
          >
            View Details
          </button>
        </div>
        
        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <span>{hotel.reviews} reviews</span>
          <span>Free cancellation</span>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;