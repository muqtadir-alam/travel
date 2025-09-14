import React from 'react';
import { Plane, Clock, Users } from 'lucide-react';
import { Flight } from '../utils/types';

interface FlightCardProps {
  flight: Flight;
  onViewDetails?: () => void;
}

const FlightCard: React.FC<FlightCardProps> = ({ flight, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <Plane className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{flight.airline}</h3>
            <p className="text-sm text-gray-600">Flight {flight.id}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">${flight.price}</p>
          <p className="text-sm text-gray-600">per person</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="text-center">
          <p className="text-lg font-bold text-gray-900">{flight.departure}</p>
          <p className="text-sm text-gray-600">{flight.from}</p>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="flex items-center space-x-2 text-gray-400">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <div className="w-20 h-px bg-gray-300 relative">
              <Plane className="w-4 h-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-500" />
            </div>
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          </div>
          <div className="flex items-center mt-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-1" />
            <span>{flight.duration}</span>
          </div>
        </div>
        
        <div className="text-center">
          <p className="text-lg font-bold text-gray-900">{flight.arrival}</p>
          <p className="text-sm text-gray-600">{flight.to}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span>{flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}</span>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            <span>Economy</span>
          </div>
        </div>
        
        <button 
          onClick={onViewDetails}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default FlightCard;