import React, { useState } from 'react';
import { MapPin, Calendar, DollarSign, Heart, Route, Cloud, Phone, Share2, Download, Sparkles, Users, Clock, Settings, Menu, X, Home, BookOpen, CreditCard, User, Globe, Star, TrendingUp } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthModal from './components/AuthModal';
import ProtectedRoute from './components/ProtectedRoute';
import TripPlanningForm from './components/TripPlanningForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import MapIntegration from './components/MapIntegration';
import WeatherWidget from './components/WeatherWidget';
import EmergencyContacts from './components/EmergencyContacts';
import TripStats from './components/TripStats';
import ReviewsSection from './components/ReviewsSection';
import AdditionalFeatures from './components/AdditionalFeatures';
import IntroPage from './components/IntroPage';
import BookingSection from './components/BookingSection';
import UserDashboard from './components/UserDashboard';
import AIFeatures from './components/AIFeatures';
import AdvancedAnalytics from './components/AdvancedAnalytics';
import ProfileSection from './components/ProfileSection';

import { TripPlan } from './types/trip';

type AppSection = 'intro' | 'planning' | 'booking' | 'results' | 'dashboard' | 'ai-features' | 'analytics' | 'profile';

function AppContent() {
  const [currentSection, setCurrentSection] = useState<AppSection>('intro');
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);
  const [showAdvancedFeatures, setShowAdvancedFeatures] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  const { user, logout } = useAuth();

  const handleTripGenerated = (plan: TripPlan) => {
    setTripPlan(plan);
    setCurrentSection('results');
    setShowAdvancedFeatures(false);
  };

  const handleBookingComplete = () => {
    setCurrentSection('dashboard');
  };

  const handleAuthClick = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const handleProtectedNavigation = (section: AppSection) => {
    if (!user && (section === 'dashboard' || section === 'booking' || section === 'profile')) {
      handleAuthClick('login');
      return;
    }
    setCurrentSection(section);
  };

  const navigationItems = [
    { id: 'intro', label: 'Home', icon: Home },
    { id: 'planning', label: 'Plan Trip', icon: MapPin },
    { id: 'booking', label: 'Bookings', icon: CreditCard },
    { id: 'dashboard', label: 'My Trips', icon: User },
    { id: 'profile', label: 'Profile', icon: Settings },
    { id: 'ai-features', label: 'AI Features', icon: Sparkles },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  ];

  const renderNavigation = () => (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8">
        {navigationItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleProtectedNavigation(item.id as AppSection)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 font-semibold ${
                currentSection === item.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <IconComponent className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
      >
        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-xl md:hidden z-40">
          <div className="container mx-auto px-4 py-4">
            <div className="space-y-2">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      handleProtectedNavigation(item.id as AppSection);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-semibold ${
                      currentSection === item.id
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );

  const renderAuthButtons = () => {
    if (user) {
      return (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img
              src={user.avatar || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100'}
              alt={user.firstName}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm font-medium text-gray-700 hidden md:block">
              {user.firstName} {user.lastName}
            </span>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
          >
            Sign Out
          </button>
        </div>
      );
    }

    return (
      <div className="flex items-center gap-3">
        <button
          onClick={() => handleAuthClick('login')}
          className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium"
        >
          Sign In
        </button>
        <button
          onClick={() => handleAuthClick('signup')}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
        >
          Sign Up
        </button>
      </div>
    );
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'intro':
        return <IntroPage onGetStarted={() => handleProtectedNavigation('planning')} />;
      
      case 'planning':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-sm font-semibold text-blue-700 mb-6">
                <Sparkles className="h-4 w-4" />
                Powered by Advanced AI & Route Optimization
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Plan Your Perfect Trip with
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent"> AI Magic</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Simply enter your destination and preferences, and our AI will create a perfectly optimized itinerary with the best places to visit, shortest routes, real-time weather, and budget-friendly recommendations.
              </p>
              <div className="flex items-center justify-center gap-8 mt-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>50K+ Happy Travelers</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>200+ Destinations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Plans in 30 Seconds</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-8 mb-16">
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Route className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Smart Routing</h3>
                <p className="text-sm text-gray-600 leading-relaxed">TSP & Dijkstra algorithms for optimal route planning</p>
              </div>
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <DollarSign className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Budget Optimization</h3>
                <p className="text-sm text-gray-600 leading-relaxed">AI-powered cost analysis and budget-friendly suggestions</p>
              </div>
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Heart className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Personalized AI</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Machine learning adapts to your unique preferences</p>
              </div>
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Cloud className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Real-time Data</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Live weather, traffic, and safety updates</p>
              </div>
            </div>

            <TripPlanningForm onTripGenerated={handleTripGenerated} />
          </div>
        );

      case 'booking':
        return (
          <ProtectedRoute>
            <BookingSection tripPlan={tripPlan} onBookingComplete={handleBookingComplete} />
          </ProtectedRoute>
        );

      case 'dashboard':
        return (
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        );

      case 'profile':
        return (
          <ProtectedRoute>
            <ProfileSection />
          </ProtectedRoute>
        );

      case 'ai-features':
        return (
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                AI-Powered Features
              </h1>
              <p className="text-xl text-gray-600">
                Experience the future of travel planning with cutting-edge artificial intelligence
              </p>
            </div>
            <AIFeatures />
          </div>
        );

      case 'analytics':
        return (
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Advanced Analytics
              </h1>
              <p className="text-xl text-gray-600">
                Deep insights powered by machine learning and predictive analytics
              </p>
            </div>
            <AdvancedAnalytics />
          </div>
        );

      case 'results':
        return tripPlan && (
          <div className="space-y-8">
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-green-600 uppercase tracking-wide">Trip Generated</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">
                    Your {tripPlan.destination} Adventure
                  </h2>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {tripPlan.days ?? 0} Days
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      ${tripPlan.budget ?? 'N/A'}
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {tripPlan.interests?.join(', ') || 'No interests specified'}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 md:mt-0">
                  <button
                    onClick={() => setShowAdvancedFeatures(!showAdvancedFeatures)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg ${
                      showAdvancedFeatures
                        ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white'
                        : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-purple-100 hover:to-indigo-100 hover:text-purple-700'
                    }`}
                  >
                    <Settings className="h-4 w-4" />
                    {showAdvancedFeatures ? 'Hide Advanced' : 'Advanced Features'}
                  </button>
                  <button 
                    onClick={() => setCurrentSection('booking')}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-xl hover:from-emerald-600 hover:to-green-600 transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg"
                  >
                    <CreditCard className="h-4 w-4" />
                    Book This Trip
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 rounded-xl hover:from-blue-200 hover:to-blue-300 transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg">
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 rounded-xl hover:from-emerald-200 hover:to-emerald-300 transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg">
                    <Download className="h-4 w-4" />
                    Export
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-1">
                    {tripPlan.places?.length ?? 0}
                  </div>
                  <div className="text-sm text-blue-700 font-medium">Places to Visit</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl shadow-lg">
                  <div className="text-3xl font-bold text-emerald-600 mb-1">
                    ${tripPlan.estimatedCost ?? 'N/A'}
                  </div>
                  <div className="text-sm text-emerald-700 font-medium">Estimated Cost</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-1">
                    {tripPlan.totalDistance ? Math.round(tripPlan.totalDistance) : 0}km
                  </div>
                  <div className="text-sm text-purple-700 font-medium">Total Distance</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl shadow-lg">
                  <div className="text-3xl font-bold text-orange-600 mb-1">
                    {tripPlan.totalTime ? Math.round(tripPlan.totalTime) : 0}h
                  </div>
                  <div className="text-sm text-orange-700 font-medium">Travel Time</div>
                </div>
              </div>
            </div>

            <div className={`grid gap-8 ${showAdvancedFeatures ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
              <div className={`space-y-6 ${showAdvancedFeatures ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
                <ItineraryDisplay tripPlan={tripPlan} />
                {showAdvancedFeatures && <AdditionalFeatures tripPlan={tripPlan} />}
              </div>
              <div className="lg:col-span-1 space-y-6">
                {showAdvancedFeatures ? (
                  <>
                    <TripStats tripPlan={tripPlan} />
                    <MapIntegration places={tripPlan.places ?? []} destination={tripPlan.destination} />
                    <WeatherWidget destination={tripPlan.destination} />
                    <EmergencyContacts destination={tripPlan.destination} />
                    <ReviewsSection destination={tripPlan.destination} />
                  </>
                ) : (
                  <>
                    <MapIntegration places={tripPlan.places ?? []} destination={tripPlan.destination} />
                    <TripStats tripPlan={tripPlan} />
                  </>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <header className="bg-white/90 backdrop-blur-xl shadow-lg border-b border-white/20 sticky top-0 z-50 relative">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                <MapPin className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700 bg-clip-text text-transparent">
                  Smart Tour Planner
                </h1>
                <p className="text-sm text-gray-600 font-medium">AI-Powered Trip Planning & Route Optimization</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {renderNavigation()}
              {renderAuthButtons()}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 relative z-10">
        {renderContent()}
      </main>

      <footer className="bg-white/90 backdrop-blur-xl border-t border-white/20 mt-20 relative z-10">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent">
                  Smart Tour Planner
                </h3>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                The world's most advanced AI-powered trip planning platform. Create perfect itineraries with optimized routes, real-time data, and personalized recommendations.
              </p>
              <div className="flex gap-4">
                <div className="text-sm text-gray-500">
                  <span className="font-semibold text-blue-600">50K+</span> trips planned
                </div>
                <div className="text-sm text-gray-500">
                  <span className="font-semibold text-emerald-600">200+</span> destinations
                </div>
                <div className="text-sm text-gray-500">
                  <span className="font-semibold text-purple-600">4.9★</span> rating
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>AI Route Optimization</li>
                <li>Real-time Weather</li>
                <li>Budget Planning</li>
                <li>Emergency Contacts</li>
                <li>Google Maps Integration</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Popular Destinations</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Paris, France</li>
                <li>Tokyo, Japan</li>
                <li>New York, USA</li>
                <li>Bali, Indonesia</li>
                <li>London, UK</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center">
            <p className="text-gray-600 mb-2">
              © 2025 Smart Tour Planner. Powered by Advanced AI & Machine Learning.
            </p>
            <p className="text-sm text-gray-500">
              Plan smarter • Travel better • Create memories that last forever
            </p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;