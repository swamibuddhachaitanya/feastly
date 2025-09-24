import React from 'react';
import { Search } from 'lucide-react';
import { mockRecipes } from '../data/mockData';
import RecipeCard from '../components/UI/RecipeCard';
import SearchBar from '../components/UI/SearchBar';
import { Link } from 'react-router-dom';

const Recipes: React.FC = () => {
  const handleSearch = (query: string) => {
    console.log('Searching recipes for:', query);
  };

  const handleFilter = () => {
    console.log('Opening filters');
  };

  const featuredRecipes = mockRecipes.slice(0, 2);
  const allRecipes = mockRecipes;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Discover Amazing Recipes
            </h1>
            <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
              From quick weeknight dinners to elaborate weekend feasts, find the perfect recipe for every occasion.
            </p>
            
            <div className="max-w-2xl mx-auto">
              <SearchBar
                placeholder="Search recipes by name, ingredient, or cuisine..."
                onSearch={handleSearch}
                onFilter={handleFilter}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Recipes */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Recipes</h2>
            <Link 
              to="/search?type=recipes&featured=true"
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              View All Featured →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} size="large" />
            ))}
          </div>
        </section>

        {/* Recipe Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse by Category</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Breakfast', image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400', count: 25 },
              { name: 'Main Course', image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', count: 45 },
              { name: 'Desserts', image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400', count: 30 },
              { name: 'Appetizers', image: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=400', count: 20 }
            ].map((category) => (
              <Link
                key={category.name}
                to={`/search?category=${category.name.toLowerCase()}`}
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
                  <p className="text-sm text-gray-600">{category.count} recipes</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All Recipes */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">All Recipes</h2>
            <div className="flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                <option>Sort by: Featured</option>
                <option>Sort by: Newest</option>
                <option>Sort by: Rating</option>
                <option>Sort by: Cook Time</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors font-semibold">
              Load More Recipes
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Recipes;