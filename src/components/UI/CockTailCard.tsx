import React from 'react';
import { Clock, Star, Heart, Wine } from 'lucide-react';
import { Cocktail } from '../../types';
import { Link } from 'react-router-dom';

interface CocktailCardProps {
  cocktail: Cocktail;
  size?: 'small' | 'medium' | 'large';
}

const CocktailCard: React.FC<CocktailCardProps> = ({ cocktail, size = 'medium' }) => {
  const cardClasses = {
    small: 'w-full',
    medium: 'w-full',
    large: 'w-full'
  };

  const imageClasses = {
    small: 'h-32',
    medium: 'h-48',
    large: 'h-64'
  };

  return (
    <Link to={`/cocktails/${cocktail.id}`} className={`${cardClasses[size]} group`}>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:scale-105">
        {/* Image */}
        <div className={`${imageClasses[size]} bg-gray-200 overflow-hidden relative`}>
          <img
            src={cocktail.image}
            alt={cocktail.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3">
            <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
              <Heart className="h-4 w-4 text-gray-600 hover:text-red-500 transition-colors" />
            </button>
          </div>
          <div className="absolute bottom-3 left-3">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              cocktail.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
              cocktail.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {cocktail.difficulty}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-teal-600 transition-colors line-clamp-2">
              {cocktail.name}
            </h3>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{cocktail.prepTime}m</span>
            </div>
            <div className="flex items-center space-x-1">
              <Wine className="h-4 w-4" />
              <span>{cocktail.alcoholContent}%</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{cocktail.rating}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src={cocktail.authorAvatar}
                alt={cocktail.author}
                className="w-6 h-6 rounded-full"
              />
              <span className="text-sm text-gray-600">{cocktail.author}</span>
            </div>
            <span className="text-xs text-gray-500">{cocktail.type}</span>
          </div>

          {cocktail.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {cocktail.tags.slice(0, 2).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-teal-100 text-teal-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CocktailCard;