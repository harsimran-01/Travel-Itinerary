import React, { useState } from 'react';
// import { MapPin, DollarSign, Calendar, Heart, Sparkles, Zap, Users, Plane } from 'lucide-react';
import { TripFormData, TripPlan } from '../types/trip';
import { generateTripPlan } from '../services/tripPlannerService';
import { MapPin, DollarSign, Calendar, Heart, Sparkles, Zap, Users, Plane, Navigation } from 'lucide-react';



interface TripPlanningFormProps {
  onTripGenerated: (tripPlan: TripPlan) => void;
}

const TripPlanningForm: React.FC<TripPlanningFormProps> = ({ onTripGenerated }) => {
  const [formData, setFormData] = useState<TripFormData>({
    destination: '',
    budget: 1000,
    days: 3,
    travelers: 1,
    interests: [],
    startDate: '',
    accommodationType: 'mid-range',
    transportPreference: 'mixed',
    dietaryRestrictions: []
  });
  
  const [isGenerating, setIsGenerating] = useState(false);

  const interestOptions = [
    'Nature & Wildlife',
    'Historical Sites',
    'Food & Cuisine',
    'Adventure Sports',
    'Art & Museums',
    'Nightlife',
    'Shopping',
    'Religious Sites',
    'Beach & Coastal',
    'Mountains',
    'Architecture',
    'Local Culture'
  ];

  const popularDestinations = [
    'Paris, France',
    'Tokyo, Japan',
    'New York, USA',
    'Bali, Indonesia',
    'London, UK',
    'Rome, Italy',
    'Bangkok, Thailand',
    'Dubai, UAE'
  ];

  const accommodationTypes = [
    { value: 'budget', label: 'Budget (Hostels, Budget Hotels)', icon: '🏠' },
    { value: 'mid-range', label: 'Mid-Range (3-4 Star Hotels)', icon: '🏨' },
    { value: 'luxury', label: 'Luxury (5 Star Hotels, Resorts)', icon: '🏰' }
  ];

  const transportOptions = [
    { value: 'public', label: 'Public Transport (Bus, Train, Metro)', icon: '🚇' },
    { value: 'private', label: 'Private Transport (Taxi, Car Rental)', icon: '🚗' },
    { value: 'mixed', label: 'Mixed (Best of Both)', icon: '🚌' }
  ];

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Halal', 'Kosher', 'Dairy-Free', 'Nut Allergies'
  ];

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleDietaryToggle = (dietary: string) => {
    setFormData(prev => ({
      ...prev,
      dietaryRestrictions: prev.dietaryRestrictions.includes(dietary)
        ? prev.dietaryRestrictions.filter(d => d !== dietary)
        : [...prev.dietaryRestrictions, dietary]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.destination || formData.interests.length === 0) return;

    setIsGenerating(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const tripPlan = generateTripPlan(formData);
    onTripGenerated(tripPlan);
    
    setIsGenerating(false);
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-emerald-400/10 to-blue-400/10 rounded-full blur-2xl"></div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Destination */}
        <div>
          <label className="flex items-center gap-3 text-xl font-bold text-gray-900 mb-6">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
              <MapPin className="h-5 w-5 text-white" />
            </div>
            Where do you want to go?
          </label>
          <input
            type="text"
            value={formData.destination}
            onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
            placeholder="Enter destination (e.g., Paris, France)"
            className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg font-medium bg-white/80 backdrop-blur-sm"
            required
          />
          
          <div className="mt-3">
            <p className="text-sm text-gray-600 mb-2">Popular destinations:</p>
            <div className="flex flex-wrap gap-2">
              {popularDestinations.map((dest) => (
                <button
                  key={dest}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, destination: dest }))}
                  className="px-4 py-2 text-sm bg-gradient-to-r from-gray-100 to-gray-200 hover:from-blue-100 hover:to-blue-200 text-gray-700 hover:text-blue-700 rounded-full transition-all duration-300 transform hover:scale-105 font-medium shadow-sm"
                >
                  {dest}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Budget, Days, and Travelers */}
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="flex items-center gap-3 text-lg font-bold text-gray-900 mb-4">
              <div className="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
              Budget (USD)
            </label>
            <input
              type="number"
              value={formData.budget}
              onChange={(e) => setFormData(prev => ({ ...prev, budget: Number(e.target.value) }))}
              min="100"
              max="50000"
              step="100"
              className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 text-lg font-medium bg-white/80"
              required
            />
            <div className="mt-2 text-sm text-gray-600">
              Range: $100 - $50,000
            </div>
          </div>

          <div>
            <label className="flex items-center gap-3 text-lg font-bold text-gray-900 mb-4">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              Duration (Days)
            </label>
            <input
              type="number"
              value={formData.days}
              onChange={(e) => setFormData(prev => ({ ...prev, days: Number(e.target.value) }))}
              min="1"
              max="30"
              className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 text-lg font-medium bg-white/80"
              required
            />
            <div className="mt-2 text-sm text-gray-600">
              Range: 1 - 30 days
            </div>
          </div>
          
          <div>
            <label className="flex items-center gap-3 text-lg font-bold text-gray-900 mb-4">
              <div className="p-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl">
                <Users className="h-5 w-5 text-white" />
              </div>
              Travelers
            </label>
            <input
              type="number"
              value={formData.travelers}
              onChange={(e) => setFormData(prev => ({ ...prev, travelers: Number(e.target.value) }))}
              min="1"
              max="20"
              className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 text-lg font-medium bg-white/80"
              required
            />
            <div className="mt-2 text-sm text-gray-600">
              Range: 1 - 20 people
            </div>
          </div>
        </div>

        {/* Start Date */}
        <div>
          <label className="flex items-center gap-3 text-lg font-bold text-gray-900 mb-4">
            <div className="p-2 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-xl">
              <Plane className="h-5 w-5 text-white" />
            </div>
            Start Date (Optional)
          </label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
            className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 text-lg font-medium bg-white/80"
          />
        </div>

        {/* Accommodation Type */}
        <div>
          <label className="flex items-center gap-3 text-lg font-bold text-gray-900 mb-6">
            <div className="p-2 bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl">
              <Heart className="h-5 w-5 text-white" />
            </div>
            Accommodation Preference
          </label>
          <div className="grid md:grid-cols-3 gap-4">
            {accommodationTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, accommodationType: type.value as any }))}
                className={`p-4 rounded-2xl border-2 transition-all duration-300 text-sm font-semibold transform hover:scale-105 shadow-lg ${
                  formData.accommodationType === type.value
                    ? 'border-teal-500 bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 shadow-teal-200'
                    : 'border-gray-200 bg-white/80 text-gray-700 hover:border-teal-300 hover:bg-gradient-to-r hover:from-teal-50 hover:to-teal-100 hover:text-teal-700'
                }`}
              >
                <div className="text-2xl mb-2">{type.icon}</div>
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transport Preference */}
        <div>
          <label className="flex items-center gap-3 text-lg font-bold text-gray-900 mb-6">
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl">
{/*               <Route className="h-5 w-5 text-white" /> */}
              <Navigation className="h-5 w-5 text-white" />

            </div>
            Transport Preference
          </label>
          <div className="grid md:grid-cols-3 gap-4">
            {transportOptions.map((transport) => (
              <button
                key={transport.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, transportPreference: transport.value as any }))}
                className={`p-4 rounded-2xl border-2 transition-all duration-300 text-sm font-semibold transform hover:scale-105 shadow-lg ${
                  formData.transportPreference === transport.value
                    ? 'border-cyan-500 bg-gradient-to-r from-cyan-50 to-cyan-100 text-cyan-700 shadow-cyan-200'
                    : 'border-gray-200 bg-white/80 text-gray-700 hover:border-cyan-300 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-cyan-100 hover:text-cyan-700'
                }`}
              >
                <div className="text-2xl mb-2">{transport.icon}</div>
                {transport.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="flex items-center gap-3 text-lg font-bold text-gray-900 mb-6">
            <div className="p-2 bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl">
              <Heart className="h-5 w-5 text-white" />
            </div>
            What are you interested in?
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {interestOptions.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => handleInterestToggle(interest)}
                className={`p-4 rounded-2xl border-2 transition-all duration-300 text-sm font-semibold transform hover:scale-105 shadow-lg ${
                  formData.interests.includes(interest)
                    ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 shadow-blue-200'
                    : 'border-gray-200 bg-white/80 text-gray-700 hover:border-blue-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-700'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
          <div className="mt-4 text-sm text-gray-600 font-medium">
            Select at least one interest to get personalized recommendations
          </div>
        </div>

        {/* Dietary Restrictions */}
        <div>
          <label className="flex items-center gap-3 text-lg font-bold text-gray-900 mb-6">
            <div className="p-2 bg-gradient-to-r from-red-500 to-red-600 rounded-xl">
              <Heart className="h-5 w-5 text-white" />
            </div>
            Dietary Restrictions (Optional)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {dietaryOptions.map((dietary) => (
              <button
                key={dietary}
                type="button"
                onClick={() => handleDietaryToggle(dietary)}
                className={`p-3 rounded-xl border-2 transition-all duration-300 text-sm font-medium transform hover:scale-105 ${
                  formData.dietaryRestrictions.includes(dietary)
                    ? 'border-red-500 bg-gradient-to-r from-red-50 to-red-100 text-red-700'
                    : 'border-gray-200 bg-white/80 text-gray-700 hover:border-red-300 hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100 hover:text-red-700'
                }`}
              >
                {dietary}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!formData.destination || formData.interests.length === 0 || isGenerating}
          className="w-full py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 text-xl shadow-2xl hover:shadow-3xl"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              <Zap className="h-5 w-5 animate-pulse" />
              Creating Your Perfect Adventure...
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <Sparkles className="h-6 w-6" />
              Generate AI-Powered Trip Plan
              <Zap className="h-5 w-5" />
            </div>
          )}
        </button>
      </form>
    </div>
  );
};

export default TripPlanningForm;
