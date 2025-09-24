import React from 'react';
import { Search, TrendingUp, Users, Award } from 'lucide-react';
import SearchBar from '../components/UI/SearchBar';
import Carousel from '../components/UI/Carousel';
import RecipeCard from '../components/UI/RecipeCard';
import CocktailCard from '../components/UI/CocktailCard';
import { mockRecipes, mockCocktails } from '../data/mockData';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const handleSearch = (query: string) => {
    // Handle search logic
    console.log('Searching for:', query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-600 via-red-600 to-orange-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Your Next
              <span className="block text-yellow-300">Culinary Adventure</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100 max-w-3xl mx-auto">
              From delicious recipes to perfectly paired cocktails - explore a world of flavors curated by food enthusiasts like you.
            </p>
            
            <div className="mb-8">
              <SearchBar 
                placeholder="Search for recipes, cocktails, or ingredients..."
                onSearch={handleSearch}
                showFilter={false}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/recipes" 
                className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-50 transition-colors"
              >
                Explore Recipes
              </Link>
              <Link 
                to="/cocktails" 
                className="bg-teal-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-teal-700 transition-colors"
              >
                Discover Cocktails
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">10K+ Recipes</h3>
              <p className="text-gray-600">Curated by professional chefs and home cooks</p>
            </div>
            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">50K+ Members</h3>
              <p className="text-gray-600">Active community of food enthusiasts</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Perfect Pairings</h3>
              <p className="text-gray-600">Expert-recommended food and cocktail combinations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Recipes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Carousel title="Trending Recipes">
            {mockRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </Carousel>
        </div>
      </section>

      {/* Featured Cocktails */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Carousel title="Featured Cocktails">
            {mockCocktails.map((cocktail) => (
              <CocktailCard key={cocktail.id} cocktail={cocktail} />
            ))}
          </Carousel>
        </div>
      </section>

      {/* For You Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Recommended For You</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Based on your taste preferences and cooking history, here are some personalized recommendations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockRecipes.slice(0, 3).map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Cooking?</h2>
          <p className="text-xl mb-8 text-orange-100">
            Join our community and discover amazing recipes and cocktails today.
          </p>
          <Link 
            to="/onboarding" 
            className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-50 transition-colors inline-block"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;