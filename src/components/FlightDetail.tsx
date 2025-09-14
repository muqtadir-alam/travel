import React, { useState } from 'react';
import { ArrowLeft, Plane, Clock, Users, Calendar, Luggage, Wifi, Coffee, Monitor } from 'lucide-react';
import { Flight } from '../utils/types';

interface FlightDetailProps {
  flight: Flight;
  onBack: () => void;
  onBookNow: () => void;
}

const FlightDetail: React.FC<FlightDetailProps> = ({ flight, onBack, onBookNow }) => {
  const [passengers, setPassengers] = useState(1);
  const [selectedClass, setSelectedClass] = useState('economy');
  const [returnFlight, setReturnFlight] = useState(false);

  const classOptions = [
    { id: 'economy', name: 'Economy', price: flight.price, features: ['Standard seat', 'Meal included', 'Carry-on bag'] },
    { id: 'premium', name: 'Premium Economy', price: flight.price + 200, features: ['Extra legroom', 'Premium meal', 'Priority boarding'] },
    { id: 'business', name: 'Business Class', price: flight.price + 800, features: ['Lie-flat seat', 'Gourmet dining', 'Lounge access'] }
  ];

  const selectedClassData = classOptions.find(c => c.id === selectedClass) || classOptions[0];
  const totalPrice = selectedClassData.price * passengers * (returnFlight ? 2 : 1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Flights</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Flight Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Plane className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{flight.airline}</h1>
                    <p className="text-gray-600">Flight {flight.id} • {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900">
                    ${flight.price}
                    <span className="text-lg font-normal text-gray-600">/person</span>
                  </div>
                </div>
              </div>

              {/* Flight Route */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{flight.departure}</p>
                    <p className="text-gray-600 font-medium">{flight.from}</p>
                    <p className="text-sm text-gray-500">Departure</p>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className="flex items-center space-x-2 text-gray-400 mb-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div className="w-32 h-px bg-gray-300 relative">
                        <Plane className="w-5 h-5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-500" />
                      </div>
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{flight.duration}</span>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{flight.arrival}</p>
                    <p className="text-gray-600 font-medium">{flight.to}</p>
                    <p className="text-sm text-gray-500">Arrival</p>
                  </div>
                </div>
              </div>

              {/* Aircraft Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Wifi className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900">Free WiFi</h4>
                  <p className="text-sm text-gray-600">Stay connected</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Coffee className="w-6 h-6 text-orange-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900">Meals Included</h4>
                  <p className="text-sm text-gray-600">Complimentary dining</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Monitor className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900">Entertainment</h4>
                  <p className="text-sm text-gray-600">Seatback screens</p>
                </div>
              </div>
            </div>

            {/* Class Selection */}
            <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Your Class</h3>
              <div className="space-y-4">
                {classOptions.map((classOption) => (
                  <div
                    key={classOption.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedClass === classOption.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedClass(classOption.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{classOption.name}</h4>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {classOption.features.map((feature, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-900">${classOption.price}</p>
                        <p className="text-sm text-gray-600">per person</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Baggage Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Baggage Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Luggage className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Carry-on Bag</h4>
                    <p className="text-gray-600 text-sm">1 bag up to 10kg included</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Luggage className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Checked Bag</h4>
                    <p className="text-gray-600 text-sm">1 bag up to 23kg included</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  ${selectedClassData.price}
                  <span className="text-lg font-normal text-gray-600">/person</span>
                </div>
                <p className="text-blue-600 font-medium">{selectedClassData.name}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Departure Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="date"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={returnFlight}
                      onChange={(e) => setReturnFlight(e.target.checked)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Return flight</span>
                  </label>
                </div>

                {returnFlight && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="date"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      value={passengers}
                      onChange={(e) => setPassengers(parseInt(e.target.value))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value={1}>1 Passenger</option>
                      <option value={2}>2 Passengers</option>
                      <option value={3}>3 Passengers</option>
                      <option value={4}>4 Passengers</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Flight type:</span>
                  <span>{returnFlight ? 'Round-trip' : 'One-way'}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Passengers:</span>
                  <span>{passengers}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Class:</span>
                  <span>{selectedClassData.name}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total:</span>
                  <span>${totalPrice}</span>
                </div>
              </div>

              <button
                onClick={onBookNow}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg transition-colors duration-200 mb-4"
              >
                Book Flight
              </button>

              <div className="text-center text-sm text-gray-600 mb-4">
                <p>Free cancellation within 24 hours</p>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Seat selection</span>
                  <span className="text-blue-600 font-medium">Available</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-gray-600">Mobile boarding pass</span>
                  <span className="text-green-600 font-medium">✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetail;