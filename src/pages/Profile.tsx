import React, { useState } from 'react';
import { Settings, Heart, BookOpen, Award, Wine, Edit2, Save, X } from 'lucide-react';
import { mockUser, mockRecipes, mockCocktails } from '../data/mockData';
import RecipeCard from '../components/UI/RecipeCard';
import CocktailCard from '../components/UI/CocktailCard';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'saved' | 'preferences' | 'activity'>('saved');
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(mockUser);

  const savedRecipes = mockRecipes.filter(recipe => mockUser.savedRecipes.includes(recipe.id));
  const savedCocktails = mockCocktails.filter(cocktail => mockUser.savedCocktails.includes(cocktail.id));

  const handleSave = () => {
    // In a real app, this would update the user profile
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(mockUser);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <img
              src={mockUser.avatar}
              alt={mockUser.name}
              className="w-24 h-24 rounded-full"
            />
            
            <div className="flex-1 text-center md:text-left">
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editedUser.name}
                    onChange={(e) => setEditedUser({...editedUser, name: e.target.value})}
                    className="text-2xl font-bold text-gray-900 border-b border-gray-300 focus:border-orange-500 outline-none bg-transparent"
                  />
                  <textarea
                    value={editedUser.bio}
                    onChange={(e) => setEditedUser({...editedUser, bio: e.target.value})}
                    className="text-gray-600 border border-gray-300 rounded-lg p-2 w-full focus:border-orange-500 outline-none resize-none"
                    rows={2}
                  />
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{mockUser.name}</h1>
                  <p className="text-gray-600 mb-4">{mockUser.bio}</p>
                </>
              )}
              
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                {mockUser.badges.map((badge, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full flex items-center space-x-1"
                  >
                    <Award className="h-3 w-3" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
              
              <div className="flex justify-center md:justify-start items-center space-x-6 text-sm text-gray-600">
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{mockUser.points}</div>
                  <div>Points</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{savedRecipes.length}</div>
                  <div>Saved Recipes</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{savedCocktails.length}</div>
                  <div>Saved Cocktails</div>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center space-x-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                    <span>Cancel</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Edit2 className="h-4 w-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'saved' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Heart className="h-4 w-4" />
              <span>Saved</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('preferences')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'preferences' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span>Preferences</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'activity' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Activity</span>
            </div>
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'saved' && (
          <div className="space-y-8">
            {/* Saved Recipes */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Saved Recipes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedRecipes.map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>

            {/* Saved Cocktails */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Saved Cocktails</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedCocktails.map(cocktail => (
                  <CocktailCard key={cocktail.id} cocktail={cocktail} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'preferences' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Taste Preferences</h2>
            
            <div className="space-y-8">
              {/* Favorite Cuisines */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Favorite Cuisines</h3>
                <div className="flex flex-wrap gap-2">
                  {mockUser.preferences.cuisines.map((cuisine, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full"
                    >
                      {cuisine}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dietary Preferences */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Dietary Preferences</h3>
                <div className="flex flex-wrap gap-2">
                  {mockUser.preferences.dietary.map((diet, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-green-100 text-green-700 rounded-full"
                    >
                      {diet}
                    </span>
                  ))}
                </div>
              </div>

              {/* Taste Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Spice Level</h3>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">Mild</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2 relative">
                      <div
                        className="bg-red-500 h-2 rounded-full"
                        style={{ width: `${mockUser.preferences.spiceLevel * 10}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">Spicy</span>
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-lg font-semibold text-gray-900">
                      {mockUser.preferences.spiceLevel}/10
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Sweetness</h3>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">Less Sweet</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2 relative">
                      <div
                        className="bg-pink-500 h-2 rounded-full"
                        style={{ width: `${mockUser.preferences.sweetness * 10}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">Very Sweet</span>
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-lg font-semibold text-gray-900">
                      {mockUser.preferences.sweetness}/10
                    </span>
                  </div>
                </div>
              </div>

              {/* Alcohol Preference */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Alcohol Preference</h3>
                <div className="flex items-center space-x-2">
                  <Wine className="h-5 w-5 text-teal-600" />
                  <span className="text-gray-700">
                    {mockUser.preferences.alcohol ? 'Includes alcoholic beverages' : 'No alcoholic beverages'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <Heart className="h-5 w-5 text-red-500" />
                <div>
                  <p className="font-medium text-gray-900">Saved Truffle Mushroom Risotto</p>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <BookOpen className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-medium text-gray-900">Viewed Korean BBQ Tacos recipe</p>
                  <p className="text-sm text-gray-500">1 day ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <Wine className="h-5 w-5 text-teal-500" />
                <div>
                  <p className="font-medium text-gray-900">Added Smoked Old Fashioned to favorites</p>
                  <p className="text-sm text-gray-500">2 days ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <Award className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-medium text-gray-900">Earned "Recipe Master" badge</p>
                  <p className="text-sm text-gray-500">1 week ago</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;