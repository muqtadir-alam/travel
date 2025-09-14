import React from 'react';
import { Star, MapPin, Clock, Heart, Calendar } from 'lucide-react';
import { Package } from '../utils/types';

interface PackageCardProps {
  package: Package;
  onViewDetails: () => void;
}

const PackageCard: React.FC<PackageCardProps> = ({ package: pkg, onViewDetails }) => {
  const savings = pkg.originalPrice - pkg.price;
  const savingsPercent = Math.round((savings / pkg.originalPrice) * 100);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
      <div className="relative">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
        </button>
        {pkg.featured && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured Package
          </div>
        )}
        <div className="absolute bottom-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Save {savingsPercent}%
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
            {pkg.name}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium text-gray-700">{pkg.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{pkg.destination}</span>
        </div>
        
        <div className="flex items-center text-gray-600 mb-3">
          <Clock className="w-4 h-4 mr-1" />
          <span className="text-sm">{pkg.duration}</span>
        </div>
        
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">
          {pkg.description}
        </p>
        
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Package Includes:</h4>
          <div className="flex flex-wrap gap-1">
            {pkg.includes.slice(0, 3).map((item, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full"
              >
                {item}
              </span>
            ))}
            {pkg.includes.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                +{pkg.includes.length - 3} more
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-gray-900">${pkg.price}</span>
              <span className="text-lg text-gray-500 line-through">${pkg.originalPrice}</span>
            </div>
            <span className="text-gray-600 text-sm">per person</span>
          </div>
          <div className="text-right">
            <p className="text-green-600 font-semibold text-sm">Save ${savings}</p>
          </div>
        </div>
        
        <button
          onClick={onViewDetails}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg"
        >
          View Package Details
        </button>
        
        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <span>{pkg.reviews} reviews</span>
          <div className="flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            <span>Flexible dates</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;