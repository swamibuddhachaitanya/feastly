import React, { useState } from 'react';
import { Search, Menu, User, Heart, BookOpen, Wine } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <Wine className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Feastly
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/recipes" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/recipes') ? 'text-orange-600 bg-orange-50' : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Recipes</span>
            </Link>
            <Link 
              to="/cocktails" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/cocktails') ? 'text-orange-600 bg-orange-50' : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              <Wine className="h-4 w-4" />
              <span>Cocktails</span>
            </Link>
            <Link 
              to="/community" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/community') ? 'text-orange-600 bg-orange-50' : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              <Heart className="h-4 w-4" />
              <span>Community</span>
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center max-w-md w-full mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search recipes, cocktails, ingredients..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Link to="/search" className="lg:hidden">
              <Search className="h-6 w-6 text-gray-600 hover:text-orange-600 transition-colors" />
            </Link>
            <Link to="/profile" className="flex items-center space-x-2 hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <User className="h-6 w-6 text-gray-600" />
              <span className="hidden sm:block text-sm font-medium text-gray-700">Profile</span>
            </Link>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-orange-600 transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              <Link 
                to="/recipes" 
                className="flex items-center space-x-2 px-3 py-2 rounded-md text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <BookOpen className="h-5 w-5" />
                <span>Recipes</span>
              </Link>
              <Link 
                to="/cocktails" 
                className="flex items-center space-x-2 px-3 py-2 rounded-md text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Wine className="h-5 w-5" />
                <span>Cocktails</span>
              </Link>
              <Link 
                to="/community" 
                className="flex items-center space-x-2 px-3 py-2 rounded-md text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Heart className="h-5 w-5" />
                <span>Community</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;