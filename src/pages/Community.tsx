import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Award, TrendingUp, Users } from 'lucide-react';
import { mockUser } from '../data/mockData';

const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'feed' | 'trending' | 'achievements'>('feed');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (postId: string) => {
    const newLiked = new Set(likedPosts);
    if (newLiked.has(postId)) {
      newLiked.delete(postId);
    } else {
      newLiked.add(postId);
    }
    setLikedPosts(newLiked);
  };

  const feedPosts = [
    {
      id: '1',
      author: {
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
        badge: 'Recipe Master'
      },
      content: 'Just tried the Truffle Mushroom Risotto recipe and it was absolutely amazing! The key is really in the timing and quality of the stock.',
      image: 'https://images.pexels.com/photos/4518655/pexels-photo-4518655.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 42,
      comments: 8,
      timeAgo: '2 hours ago'
    },
    {
      id: '2',
      author: {
        name: 'Mike Rodriguez',
        avatar: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400',
        badge: 'Cocktail Expert'
      },
      content: 'Smoky Old Fashioned experiment - added a hint of maple syrup instead of regular sugar. Game changer! 🥃',
      image: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 67,
      comments: 12,
      timeAgo: '4 hours ago'
    },
    {
      id: '3',
      author: {
        name: 'Emily Watson',
        avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
        badge: 'Community Star'
      },
      content: 'Hosting a dinner party tomorrow - paired the Korean BBQ Tacos with elderflower gin fizz. Perfect combination for summer!',
      likes: 29,
      comments: 5,
      timeAgo: '6 hours ago'
    }
  ];

  const achievements = [
    { name: 'Recipe Master', description: 'Saved 50+ recipes', icon: '🍳', unlocked: true },
    { name: 'Cocktail Connoisseur', description: 'Tried 25+ cocktails', icon: '🍸', unlocked: true },
    { name: 'Community Star', description: 'Got 100+ likes on posts', icon: '⭐', unlocked: true },
    { name: 'Chef Explorer', description: 'Tried 10+ cuisines', icon: '🌍', unlocked: false },
    { name: 'Master Mixologist', description: 'Created 5+ original cocktails', icon: '🥃', unlocked: false }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Community</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Connect with fellow food enthusiasts, share your culinary creations, and discover new favorites.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit mx-auto">
          <button
            onClick={() => setActiveTab('feed')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'feed' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Feed
          </button>
          <button
            onClick={() => setActiveTab('trending')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'trending' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Trending
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'achievements' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Achievements
          </button>
        </div>

        {/* Feed Tab */}
        {activeTab === 'feed' && (
          <div className="space-y-6">
            {feedPosts.map(post => (
              <div key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {/* Post Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                        <span className="px-2 py-1 text-xs bg-orange-100 text-orange-700 rounded-full">
                          {post.author.badge}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">{post.timeAgo}</p>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{post.content}</p>
                </div>

                {/* Post Image */}
                {post.image && (
                  <div className="px-6 pb-4">
                    <img
                      src={post.image}
                      alt="Post content"
                      className="w-full h-64 object-cover rounded-xl"
                    />
                  </div>
                )}

                {/* Post Actions */}
                <div className="px-6 py-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center space-x-2 transition-colors ${
                          likedPosts.has(post.id) ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                        }`}
                      >
                        <Heart className={`h-5 w-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                        <span className="text-sm font-medium">
                          {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                        </span>
                      </button>
                      
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors">
                        <MessageCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">{post.comments}</span>
                      </button>
                      
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors">
                        <Share2 className="h-5 w-5" />
                        <span className="text-sm font-medium">Share</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Trending Tab */}
        {activeTab === 'trending' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6 text-orange-600" />
                <h3 className="text-lg font-semibold text-gray-900">Top Recipes</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-orange-600">1</span>
                  <div>
                    <p className="font-medium text-gray-900">Truffle Mushroom Risotto</p>
                    <p className="text-sm text-gray-500">234 likes this week</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-orange-600">2</span>
                  <div>
                    <p className="font-medium text-gray-900">Korean BBQ Tacos</p>
                    <p className="text-sm text-gray-500">189 likes this week</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-orange-600">3</span>
                  <div>
                    <p className="font-medium text-gray-900">Mediterranean Bowl</p>
                    <p className="text-sm text-gray-500">156 likes this week</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6 text-teal-600" />
                <h3 className="text-lg font-semibold text-gray-900">Top Cocktails</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-teal-600">1</span>
                  <div>
                    <p className="font-medium text-gray-900">Smoked Old Fashioned</p>
                    <p className="text-sm text-gray-500">342 likes this week</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-teal-600">2</span>
                  <div>
                    <p className="font-medium text-gray-900">Elderflower Gin Fizz</p>
                    <p className="text-sm text-gray-500">198 likes this week</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Users className="h-6 w-6 text-purple-600" />
                <h3 className="text-lg font-semibold text-gray-900">Active Members</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <img
                    src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Sarah Chen"
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Sarah Chen</p>
                    <p className="text-sm text-gray-500">52 posts this month</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <img
                    src="https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Mike Rodriguez"
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Mike Rodriguez</p>
                    <p className="text-sm text-gray-500">38 posts this month</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="text-center mb-6">
                <img
                  src={mockUser.avatar}
                  alt={mockUser.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4"
                />
                <h2 className="text-2xl font-bold text-gray-900">{mockUser.name}</h2>
                <p className="text-gray-600">{mockUser.bio}</p>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-orange-600">{mockUser.points}</span>
                  <span className="text-gray-600 ml-2">points earned</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl shadow-lg p-6 transition-all ${
                    achievement.unlocked ? 'ring-2 ring-orange-200' : 'grayscale'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-semibold ${
                        achievement.unlocked ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {achievement.name}
                      </h3>
                      <p className={`text-sm ${
                        achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {achievement.description}
                      </p>
                    </div>
                    {achievement.unlocked && (
                      <Award className="h-6 w-6 text-orange-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Community;