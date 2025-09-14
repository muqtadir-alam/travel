import React from 'react';
import { useState } from 'react';
import { AuthProvider } from './hooks/useAuth';
import Header from './components/Header';
import Hero from './components/Hero';
import DestinationCard from './components/DestinationCard';
import DestinationDetail from './components/DestinationDetail';
import HotelCard from './components/HotelCard';
import HotelDetail from './components/HotelDetail';
import FlightCard from './components/FlightCard';
import FlightDetail from './components/FlightDetail';
import PackageCard from './components/PackageCard';
import PackageDetail from './components/PackageDetail';
import BookingPage from './components/BookingPage';
import FilterSection from './components/FilterSection';
import Footer from './components/Footer';
import { destinations, hotels, flights, packages } from './data/mockData';
import { Star, TrendingUp, Award, Users } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [bookingType, setBookingType] = useState<'destination' | 'hotel' | 'flight' | 'package'>('destination');

  const handleViewDestination = (destination: any) => {
    setSelectedItem(destination);
    setCurrentView('destination-detail');
  };

  const handleViewHotel = (hotel: any) => {
    setSelectedItem(hotel);
    setCurrentView('hotel-detail');
  };

  const handleViewFlight = (flight: any) => {
    setSelectedItem(flight);
    setCurrentView('flight-detail');
  };

  const handleViewPackage = (pkg: any) => {
    setSelectedItem(pkg);
    setCurrentView('package-detail');
  };

  const handleBookNow = (type: 'destination' | 'hotel' | 'flight' | 'package') => {
    setBookingType(type);
    setCurrentView('booking');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedItem(null);
  };

  const handleBookingComplete = () => {
    alert('Booking completed successfully! You will receive a confirmation email shortly.');
    setCurrentView('home');
    setSelectedItem(null);
  };

  // Render different views based on current state
  if (currentView === 'destination-detail' && selectedItem) {
    return (
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <DestinationDetail
            destination={selectedItem}
            onBack={handleBackToHome}
            onBookNow={() => handleBookNow('destination')}
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentView === 'hotel-detail' && selectedItem) {
    return (
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <HotelDetail
            hotel={selectedItem}
            onBack={handleBackToHome}
            onBookNow={() => handleBookNow('hotel')}
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentView === 'flight-detail' && selectedItem) {
    return (
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <FlightDetail
            flight={selectedItem}
            onBack={handleBackToHome}
            onBookNow={() => handleBookNow('flight')}
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentView === 'package-detail' && selectedItem) {
    return (
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <PackageDetail
            package={selectedItem}
            onBack={handleBackToHome}
            onBookNow={() => handleBookNow('package')}
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentView === 'booking' && selectedItem) {
    return (
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <BookingPage
            type={bookingType}
            item={selectedItem}
            onBack={() => setCurrentView(`${bookingType}-detail`)}
            onComplete={handleBookingComplete}
          />
        </div>
      </AuthProvider>
    );
  }

  // Default home view
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Hero />
        
        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">500K+</h3>
                <p className="text-gray-600">Happy Travelers</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">4.9</h3>
                <p className="text-gray-600">Average Rating</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">200+</h3>
                <p className="text-gray-600">Destinations</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">15+</h3>
                <p className="text-gray-600">Years Experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Destinations */}
        <section id="destinations" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Popular Destinations
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Discover breathtaking places that will create memories to last a lifetime
              </p>
            </div>
            
            <FilterSection onFilterChange={() => {}} type="destinations" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destinations.filter(dest => dest.featured).map((destination) => (
                <DestinationCard 
                  key={destination.id} 
                  destination={destination}
                  onViewDetails={() => handleViewDestination(destination)}
                />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                View All Destinations
              </button>
            </div>
          </div>
        </section>

        {/* Hotels Section */}
        <section id="hotels" className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Luxury Hotels & Resorts
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Stay in comfort and style at our handpicked accommodations
              </p>
            </div>
            
            <FilterSection onFilterChange={() => {}} type="hotels" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {hotels.map((hotel) => (
                <HotelCard 
                  key={hotel.id} 
                  hotel={hotel}
                  onViewDetails={() => handleViewHotel(hotel)}
                />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                View All Hotels
              </button>
            </div>
          </div>
        </section>

        {/* Flights Section */}
        <section id="flights" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Find Your Perfect Flight
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Compare prices from leading airlines and book with confidence
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {flights.map((flight) => (
                <FlightCard 
                  key={flight.id} 
                  flight={flight}
                  onViewDetails={() => handleViewFlight(flight)}
                />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                Search All Flights
              </button>
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <section id="packages" className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                All-Inclusive Travel Packages
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Save time and money with our carefully curated travel packages
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.filter(pkg => pkg.featured).map((pkg) => (
                <PackageCard 
                  key={pkg.id} 
                  package={pkg}
                  onViewDetails={() => handleViewPackage(pkg)}
                />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200">
                View All Packages
              </button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-600">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready for Your Next Adventure?
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              Subscribe to get exclusive deals and travel inspiration delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;