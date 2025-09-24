import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Onboarding: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [preferences, setPreferences] = useState({
    cuisines: [] as string[],
    dietary: [] as string[],
    spiceLevel: 5,
    sweetness: 5,
    alcohol: true,
    cookingFrequency: 'weekly',
    experience: 'intermediate'
  });
  const navigate = useNavigate();

  const totalSteps = 4;

  const cuisines = [
    'Italian', 'Mexican', 'Asian', 'American', 'French', 'Indian', 
    'Mediterranean', 'Korean', 'Japanese', 'Thai', 'Chinese', 'Middle Eastern'
  ];

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 
    'Paleo', 'Low-Carb', 'Low-Fat', 'Halal', 'Kosher'
  ];

  const handleCuisineToggle = (cuisine: string) => {
    setPreferences(prev => ({
      ...prev,
      cuisines: prev.cuisines.includes(cuisine)
        ? prev.cuisines.filter(c => c !== cuisine)
        : [...prev.cuisines, cuisine]
    }));
  };

  const handleDietaryToggle = (dietary: string) => {
    setPreferences(prev => ({
      ...prev,
      dietary: prev.dietary.includes(dietary)
        ? prev.dietary.filter(d => d !== dietary)
        : [...prev.dietary, dietary]
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      navigate('/');
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return preferences.cuisines.length > 0;
      case 2:
        return true; // Dietary preferences are optional
      case 3:
        return true; // Taste preferences always have default values
      case 4:
        return true; // Cooking preferences always have default values
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-gray-600">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round((currentStep / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Step 1: Favorite Cuisines */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                What cuisines do you love?
              </h2>
              <p className="text-gray-600 mb-8">
                Select your favorite cuisines to get personalized recipe recommendations.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {cuisines.map((cuisine) => (
                  <button
                    key={cuisine}
                    onClick={() => handleCuisineToggle(cuisine)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      preferences.cuisines.includes(cuisine)
                        ? 'border-orange-500 bg-orange-50 text-orange-700'
                        : 'border-gray-200 hover:border-orange-300 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{cuisine}</span>
                      {preferences.cuisines.includes(cuisine) && (
                        <Check className="h-5 w-5 text-orange-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Dietary Preferences */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Any dietary preferences?
              </h2>
              <p className="text-gray-600 mb-8">
                Let us know about any dietary restrictions or preferences you have.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {dietaryOptions.map((dietary) => (
                  <button
                    key={dietary}
                    onClick={() => handleDietaryToggle(dietary)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      preferences.dietary.includes(dietary)
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-green-300 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{dietary}</span>
                      {preferences.dietary.includes(dietary) && (
                        <Check className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <p className="text-blue-800 text-sm">
                  Don't worry - you can always update these preferences later in your profile.
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Taste Preferences */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Tell us about your taste
              </h2>
              <p className="text-gray-600 mb-8">
                Help us understand your flavor preferences for better recommendations.
              </p>
              
              <div className="space-y-8">
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    How spicy do you like your food?
                  </label>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={preferences.spiceLevel}
                      onChange={(e) => setPreferences(prev => ({ ...prev, spiceLevel: parseInt(e.target.value) }))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Mild</span>
                      <span className="font-semibold text-red-600">Level {preferences.spiceLevel}</span>
                      <span>Spicy</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    How sweet do you like your drinks and desserts?
                  </label>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={preferences.sweetness}
                      onChange={(e) => setPreferences(prev => ({ ...prev, sweetness: parseInt(e.target.value) }))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Less Sweet</span>
                      <span className="font-semibold text-pink-600">Level {preferences.sweetness}</span>
                      <span>Very Sweet</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    Do you enjoy alcoholic beverages?
                  </label>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setPreferences(prev => ({ ...prev, alcohol: true }))}
                      className={`flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${
                        preferences.alcohol
                          ? 'border-teal-500 bg-teal-50 text-teal-700'
                          : 'border-gray-200 text-gray-700'
                      }`}
                    >
                      Yes, show me cocktails
                    </button>
                    <button
                      onClick={() => setPreferences(prev => ({ ...prev, alcohol: false }))}
                      className={`flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${
                        !preferences.alcohol
                          ? 'border-teal-500 bg-teal-50 text-teal-700'
                          : 'border-gray-200 text-gray-700'
                      }`}
                    >
                      No, mocktails only
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Cooking Experience */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                How often do you cook?
              </h2>
              <p className="text-gray-600 mb-8">
                This helps us recommend recipes that match your cooking routine.
              </p>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { value: 'daily', label: 'Daily', description: 'I love cooking every day' },
                    { value: 'weekly', label: 'Few times a week', description: 'I cook regularly' },
                    { value: 'occasionally', label: 'Occasionally', description: 'I cook when I have time' },
                    { value: 'rarely', label: 'Rarely', description: 'I\'m just starting out' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setPreferences(prev => ({ ...prev, cookingFrequency: option.value }))}
                      className={`p-6 rounded-xl border-2 text-left transition-all duration-200 ${
                        preferences.cookingFrequency === option.value
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <h3 className="font-semibold text-gray-900 mb-2">{option.label}</h3>
                      <p className="text-sm text-gray-600">{option.description}</p>
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    What's your cooking experience level?
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { value: 'beginner', label: 'Beginner', description: 'New to cooking' },
                      { value: 'intermediate', label: 'Intermediate', description: 'Comfortable with basics' },
                      { value: 'advanced', label: 'Advanced', description: 'Experienced cook' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setPreferences(prev => ({ ...prev, experience: option.value }))}
                        className={`p-6 rounded-xl border-2 text-center transition-all duration-200 ${
                          preferences.experience === option.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <h3 className="font-semibold text-gray-900 mb-2">{option.label}</h3>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-8 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                currentStep === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="h-5 w-5" />
              <span>Back</span>
            </button>

            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                canProceed()
                  ? 'bg-orange-500 text-white hover:bg-orange-600'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>{currentStep === totalSteps ? 'Get Started' : 'Next'}</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;