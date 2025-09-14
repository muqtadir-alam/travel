import React, { useState } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';

interface FilterSectionProps {
  onFilterChange: (filters: any) => void;
  type: 'destinations' | 'hotels' | 'flights';
}

const FilterSection: React.FC<FilterSectionProps> = ({ onFilterChange, type }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    rating: 0,
    activities: [] as string[],
    amenities: [] as string[]
  });

  const activities = ['Adventure', 'Culture', 'Beach', 'Food', 'Shopping', 'Romance', 'Wellness'];
  const amenities = ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Beach Access'];

  const handleFilterUpdate = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const toggleArrayFilter = (array: string[], item: string, key: string) => {
    const newArray = array.includes(item) 
      ? array.filter(i => i !== item)
      : [...array, item];
    handleFilterUpdate(key, newArray);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 w-full md:w-auto text-gray-700 hover:text-blue-600 transition-colors"
      >
        <SlidersHorizontal className="w-5 h-5" />
        <span className="font-medium">Filters</span>
      </button>

      {isOpen && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price Range
            </label>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={filters.priceRange[1]}
                onChange={(e) => handleFilterUpdate('priceRange', [0, parseInt(e.target.value)])}
                className="w-full accent-blue-600"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>$0</span>
                <span>${filters.priceRange[1]}</span>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Rating
            </label>
            <select
              value={filters.rating}
              onChange={(e) => handleFilterUpdate('rating', parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="0">Any Rating</option>
              <option value="3">3+ Stars</option>
              <option value="4">4+ Stars</option>
              <option value="4.5">4.5+ Stars</option>
            </select>
          </div>

          {/* Activities/Amenities */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {type === 'destinations' ? 'Activities' : 'Amenities'}
            </label>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {(type === 'destinations' ? activities : amenities).map((item) => (
                <label key={item} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={(type === 'destinations' ? filters.activities : filters.amenities).includes(item)}
                    onChange={() => toggleArrayFilter(
                      type === 'destinations' ? filters.activities : filters.amenities,
                      item,
                      type === 'destinations' ? 'activities' : 'amenities'
                    )}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button
              onClick={() => {
                const resetFilters = {
                  priceRange: [0, 5000],
                  rating: 0,
                  activities: [],
                  amenities: []
                };
                setFilters(resetFilters);
                onFilterChange(resetFilters);
              }}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterSection;