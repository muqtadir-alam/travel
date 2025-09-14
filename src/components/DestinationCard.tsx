import React from 'react';
import { Star, MapPin, Heart } from 'lucide-react';
import { Destination } from '../utils/types';

interface DestinationCardProps {
  destination: Destination;
  onViewDetails?: () => void;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
      <div className="relative">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
        </button>
        {destination.featured && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {destination.name}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium text-gray-700">{destination.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{destination.country}</span>
        </div>
        
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">
          {destination.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {destination.activities.slice(0, 3).map((activity, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
            >
              {activity}
            </span>
          ))}
          {destination.activities.length > 3 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
              +{destination.activities.length - 3} more
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">${destination.price}</span>
            <span className="text-gray-600 text-sm">/person</span>
          </div>
          <button 
            onClick={onViewDetails}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200 hover:shadow-lg"
          >
            View Details
          </button>
        </div>
        
        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <span>{destination.reviews} reviews</span>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;