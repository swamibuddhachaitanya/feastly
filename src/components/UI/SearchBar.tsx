import React, { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  onFilter?: () => void;
  showFilter?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  placeholder = "Search recipes, cocktails, ingredients...", 
  onSearch,
  onFilter,
  showFilter = true
}) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };

  const clearSearch = () => {
    setQuery('');
    onSearch?.('');
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="flex items-center">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full pl-12 pr-10 py-3 border border-gray-300 rounded-l-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-sm"
            />
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
          
          {showFilter && (
            <button
              type="button"
              onClick={onFilter}
              className="px-4 py-3 bg-gray-100 border border-l-0 border-gray-300 rounded-r-2xl hover:bg-gray-200 transition-colors"
            >
              <Filter className="h-5 w-5 text-gray-600" />
            </button>
          )}
          
          {!showFilter && (
            <button
              type="submit"
              className="px-6 py-3 bg-orange-500 text-white rounded-r-2xl hover:bg-orange-600 transition-colors font-medium"
            >
              Search
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

export default SearchBar;