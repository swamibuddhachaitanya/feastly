import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, Wine, Star, Heart, Share2, Utensils } from 'lucide-react';
import StarRating from '../components/UI/StarRating';
import { mockCocktails } from '../data/mockData';

const CocktailDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isSaved, setIsSaved] = useState(false);
  
  const cocktail = mockCocktails.find(c => c.id === id);
  
  if (!cocktail) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Cocktail not found</h2>
          <p className="text-gray-600">The cocktail you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative h-96 bg-gray-900">
        <img
          src={cocktail.image}
          alt={cocktail.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex space-x-3">
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`p-3 rounded-full transition-colors ${
              isSaved ? 'bg-red-500 text-white' : 'bg-white/80 backdrop-blur-sm text-gray-700'
            }`}
          >
            <Heart className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button className="p-3 bg-white/80 backdrop-blur-sm text-gray-700 rounded-full hover:bg-white transition-colors">
            <Share2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        {/* Cocktail Header Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between mb-6">
            <div className="flex-1 mb-4 md:mb-0">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{cocktail.name}</h1>
              
              <div className="flex items-center space-x-6 mb-4">
                <div className="flex items-center space-x-2">
                  <StarRating rating={cocktail.rating} />
                  <span className="text-sm text-gray-600">({cocktail.reviews} reviews)</span>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  cocktail.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                  cocktail.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {cocktail.difficulty}
                </span>
              </div>

              <div className="flex items-center space-x-6 text-gray-600">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>{cocktail.prepTime} minutes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Wine className="h-5 w-5" />
                  <span>{cocktail.alcoholContent}% ABV</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Wine className="h-5 w-5" />
                  <span>{cocktail.glassType}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <img
                src={cocktail.authorAvatar}
                alt={cocktail.author}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-medium text-gray-900">{cocktail.author}</p>
                <p className="text-sm text-gray-500">{cocktail.type} Specialist</p>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {cocktail.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ingredients */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Ingredients</h2>
              <div className="space-y-4">
                {cocktail.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-gray-700">{ingredient.name}</span>
                    <span className="font-medium text-gray-900">
                      {ingredient.amount} {ingredient.unit}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">Garnish</h3>
                <p className="text-gray-700">{cocktail.garnish}</p>
              </div>

              <button className="w-full mt-6 bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition-colors">
                Add to My Bar
              </button>
            </div>
          </div>

          {/* Instructions & Food Pairings */}
          <div className="lg:col-span-2 space-y-8">
            {/* Instructions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Instructions</h2>
              <div className="space-y-6">
                {cocktail.instructions.map((instruction, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 leading-relaxed flex-1">{instruction}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Food Pairings */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Utensils className="h-6 w-6 text-orange-600" />
                <h2 className="text-2xl font-bold text-gray-900">Food Pairings</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {cocktail.foodPairings.map((pairing, index) => (
                  <div
                    key={index}
                    className="p-4 bg-orange-50 rounded-xl border border-orange-200 text-center"
                  >
                    <p className="font-medium text-orange-800">{pairing}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mixology Tips */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Mixology Tips</h2>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Pro Tip</h3>
                  <p className="text-blue-800">Always chill your glass before serving to enhance the cocktail experience.</p>
                </div>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-2">Quality Matters</h3>
                  <p className="text-green-800">Use fresh ingredients and quality spirits for the best flavor profile.</p>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Reviews & Ratings</h2>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">{cocktail.rating}</div>
                  <StarRating rating={cocktail.rating} />
                  <div className="text-sm text-gray-500 mt-1">{cocktail.reviews} reviews</div>
                </div>
                
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 w-3">{stars}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-yellow-400 h-2 rounded-full"
                          style={{ width: `${Math.random() * 80 + 10}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition-colors">
                Write a Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CocktailDetail;