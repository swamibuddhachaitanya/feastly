import React from 'react';
import { mockCocktails } from '../data/mockData';
import CocktailCard from '../components/UI/CocktailCard';
import SearchBar from '../components/UI/SearchBar';
import { Link } from 'react-router-dom';

const Cocktails: React.FC = () => {
  const handleSearch = (query: string) => {
    console.log('Searching cocktails for:', query);
  };

  const handleFilter = () => {
    console.log('Opening filters');
  };

  const featuredCocktails = mockCocktails;
  const allCocktails = [...mockCocktails, ...mockCocktails]; // Duplicate for demo

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-500 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Master the Art of Mixology
            </h1>
            <p className="text-xl mb-8 text-teal-100 max-w-2xl mx-auto">
              From classic cocktails to innovative creations, explore expertly crafted recipes for every taste and occasion.
            </p>
            
            <div className="max-w-2xl mx-auto">
              <SearchBar
                placeholder="Search cocktails by name, spirit, or flavor..."
                onSearch={handleSearch}
                onFilter={handleFilter}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Cocktails */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Cocktails</h2>
            <Link 
              to="/search?type=cocktails&featured=true"
              className="text-teal-600 hover:text-teal-700 font-medium"
            >
              View All Featured →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredCocktails.map((cocktail) => (
              <CocktailCard key={cocktail.id} cocktail={cocktail} size="large" />
            ))}
          </div>
        </section>

        {/* Cocktail Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse by Spirit</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Whiskey', image: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=400', count: 15 },
              { name: 'Gin', image: 'https://images.pexels.com/photos/1304540/pexels-photo-1304540.jpeg?auto=compress&cs=tinysrgb&w=400', count: 12 },
              { name: 'Vodka', image: 'https://images.pexels.com/photos/5947036/pexels-photo-5947036.jpeg?auto=compress&cs=tinysrgb&w=400', count: 10 },
              { name: 'Rum', image: 'https://images.pexels.com/photos/2796025/pexels-photo-2796025.jpeg?auto=compress&cs=tinysrgb&w=400', count: 8 }
            ].map((category) => (
              <Link
                key={category.name}
                to={`/search?category=${category.name.toLowerCase()}&type=cocktails`}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="aspect-square bg-gray-200 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.count} cocktails</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Mixology Tips */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Master Mixologist Tips</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">🧊</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Perfect Ice</h3>
              <p className="text-gray-600">Quality ice is crucial. Use large, clear cubes for stirred drinks and crushed ice for shaken cocktails.</p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">🍋</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Fresh Ingredients</h3>
              <p className="text-gray-600">Always use fresh citrus juices and quality spirits. The difference in taste is remarkable.</p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">🥄</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Proper Technique</h3>
              <p className="text-gray-600">Master the basics: shake with ice for 10-15 seconds, stir for 30 seconds, and measure precisely.</p>
            </div>
          </div>
        </section>

        {/* All Cocktails */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">All Cocktails</h2>
            <div className="flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                <option>Sort by: Featured</option>
                <option>Sort by: Newest</option>
                <option>Sort by: Rating</option>
                <option>Sort by: Difficulty</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allCocktails.map((cocktail, index) => (
              <CocktailCard key={`${cocktail.id}-${index}`} cocktail={cocktail} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-teal-500 text-white px-8 py-3 rounded-lg hover:bg-teal-600 transition-colors font-semibold">
              Load More Cocktails
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Cocktails;