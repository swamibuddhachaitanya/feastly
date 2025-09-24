import React, { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import SearchBar from '../components/UI/SearchBar';
import RecipeCard from '../components/UI/RecipeCard';
import CocktailCard from '../components/UI/CocktailCard';
import Modal from '../components/UI/Modal';
import { mockRecipes, mockCocktails } from '../data/mockData';

const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'recipes' | 'cocktails'>('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    cuisine: [] as string[],
    difficulty: [] as string[],
    prepTime: [] as string[],
    course: [] as string[]
  });

  const cuisines = ['Italian', 'Korean', 'Mediterranean', 'Mexican', 'American', 'French', 'Thai', 'Japanese'];
  const difficulties = ['Easy', 'Medium', 'Hard'];
  const prepTimes = ['Under 15 min', '15-30 min', '30-60 min', 'Over 1 hour'];
  const courses = ['Appetizer', 'Main Course', 'Dessert', 'Side Dish'];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (category: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }));
  };

  const clearFilters = () => {
    setFilters({
      cuisine: [],
      difficulty: [],
      prepTime: [],
      course: []
    });
  };

  const filteredRecipes = mockRecipes.filter(recipe => {
    if (searchQuery && !recipe.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filters.cuisine.length > 0 && !filters.cuisine.includes(recipe.cuisine)) {
      return false;
    }
    if (filters.difficulty.length > 0 && !filters.difficulty.includes(recipe.difficulty)) {
      return false;
    }
    if (filters.course.length > 0 && !filters.course.includes(recipe.course)) {
      return false;
    }
    return true;
  });

  const filteredCocktails = mockCocktails.filter(cocktail => {
    if (searchQuery && !cocktail.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filters.difficulty.length > 0 && !filters.difficulty.includes(cocktail.difficulty)) {
      return false;
    }
    return true;
  });

  const activeFiltersCount = Object.values(filters).flat().length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Search Recipes & Cocktails</h1>
          <SearchBar 
            placeholder="Search for recipes, cocktails, or ingredients..."
            onSearch={handleSearch}
            onFilter={() => setIsFilterOpen(true)}
          />
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'all' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All ({filteredRecipes.length + filteredCocktails.length})
          </button>
          <button
            onClick={() => setActiveTab('recipes')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'recipes' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Recipes ({filteredRecipes.length})
          </button>
          <button
            onClick={() => setActiveTab('cocktails')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'cocktails' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Cocktails ({filteredCocktails.length})
          </button>
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">Active filters:</span>
              <div className="flex flex-wrap gap-2">
                {Object.entries(filters).map(([category, values]) =>
                  values.map(value => (
                    <span
                      key={`${category}-${value}`}
                      className="inline-flex items-center px-3 py-1 text-sm bg-orange-100 text-orange-800 rounded-full"
                    >
                      {value}
                      <button
                        onClick={() => handleFilterChange(category as keyof typeof filters, value)}
                        className="ml-2 hover:bg-orange-200 rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))
                )}
              </div>
              <button
                onClick={clearFilters}
                className="text-sm text-gray-500 hover:text-gray-700 underline"
              >
                Clear all
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {activeTab === 'all' && (
            <>
              {filteredRecipes.map(recipe => (
                <RecipeCard key={`recipe-${recipe.id}`} recipe={recipe} />
              ))}
              {filteredCocktails.map(cocktail => (
                <CocktailCard key={`cocktail-${cocktail.id}`} cocktail={cocktail} />
              ))}
            </>
          )}
          
          {activeTab === 'recipes' && filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
          
          {activeTab === 'cocktails' && filteredCocktails.map(cocktail => (
            <CocktailCard key={cocktail.id} cocktail={cocktail} />
          ))}
        </div>

        {/* No Results */}
        {((activeTab === 'all' && filteredRecipes.length === 0 && filteredCocktails.length === 0) ||
          (activeTab === 'recipes' && filteredRecipes.length === 0) ||
          (activeTab === 'cocktails' && filteredCocktails.length === 0)) && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filters to find what you're looking for.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                clearFilters();
              }}
              className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Clear search and filters
            </button>
          </div>
        )}
      </div>

      {/* Filter Modal */}
      <Modal 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)}
        title={
          <div className="flex items-center justify-between">
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="bg-orange-100 text-orange-800 text-sm px-2 py-1 rounded-full">
                {activeFiltersCount} active
              </span>
            )}
          </div>
        }
      >
        <div className="space-y-6">
          {/* Cuisine */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Cuisine</h3>
            <div className="grid grid-cols-2 gap-2">
              {cuisines.map(cuisine => (
                <label key={cuisine} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={filters.cuisine.includes(cuisine)}
                    onChange={() => handleFilterChange('cuisine', cuisine)}
                    className="rounded text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">{cuisine}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Difficulty</h3>
            <div className="space-y-2">
              {difficulties.map(difficulty => (
                <label key={difficulty} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={filters.difficulty.includes(difficulty)}
                    onChange={() => handleFilterChange('difficulty', difficulty)}
                    className="rounded text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">{difficulty}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Course */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Course</h3>
            <div className="space-y-2">
              {courses.map(course => (
                <label key={course} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={filters.course.includes(course)}
                    onChange={() => handleFilterChange('course', course)}
                    className="rounded text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">{course}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button
              onClick={clearFilters}
              className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Clear All
            </button>
            <button
              onClick={() => setIsFilterOpen(false)}
              className="flex-1 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Search;