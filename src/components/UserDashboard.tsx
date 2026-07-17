import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Calendar,
  DollarSign,
  Star,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Share2,
  Clock,
  Users,
  Plane,
  Hotel,
  Camera,
  Heart,
  TrendingUp,
  Award,
  Globe,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  MoreVertical,
  BookOpen,
  Navigation,
  X,
  ChevronDown,
  ChevronUp,
  Bookmark,
  MessageCircle,
  Phone,
  Mail
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Trip {
  id: string;
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  duration: number;
  cost: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  rating?: number;
  image: string;
  travelers: number;
  places: number;
  accommodation: string;
  transport: string;
  highlights: string[];
  bookingDate: string;
  notes?: string;
  itinerary?: {
    day: number;
    activities: string[];
    meals: string[];
    accommodation: string;
  }[];
  photos?: string[];
  reviews?: {
    rating: number;
    comment: string;
    date: string;
  }[];
  expenses?: {
    category: string;
    amount: number;
    description: string;
    date: string;
  }[];
}

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [filteredTrips, setFilteredTrips] = useState<Trip[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'cost' | 'rating'>('date');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [showTripModal, setShowTripModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeDetailTab, setActiveDetailTab] = useState<'overview' | 'itinerary' | 'expenses' | 'photos'>('overview');

  // Enhanced mock trip data
  useEffect(() => {
    const loadTrips = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockTrips: Trip[] = [
        {
          id: '1',
          destination: 'Paris',
          country: 'France',
          startDate: '2024-03-15',
          endDate: '2024-03-22',
          duration: 7,
          cost: 2400,
          status: 'completed',
          rating: 4.8,
          image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
          travelers: 2,
          places: 12,
          accommodation: 'Hotel Le Marais',
          transport: 'Flight + Metro',
          highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise', 'Montmartre', 'Arc de Triomphe'],
          bookingDate: '2024-01-10',
          notes: 'Amazing trip! The weather was perfect and we loved every moment. The hotel was in a great location.',
          itinerary: [
            {
              day: 1,
              activities: ['Arrival', 'Hotel Check-in', 'Eiffel Tower Visit', 'Seine River Walk'],
              meals: ['Welcome Dinner at Le Comptoir'],
              accommodation: 'Hotel Le Marais'
            },
            {
              day: 2,
              activities: ['Louvre Museum', 'Tuileries Garden', 'Place Vendôme Shopping'],
              meals: ['Café de Flore Breakfast', 'L\'Ami Jean Dinner'],
              accommodation: 'Hotel Le Marais'
            }
          ],
          photos: [
            'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/161853/eiffel-tower-paris-france-tower-161853.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg?auto=compress&cs=tinysrgb&w=800'
          ],
          expenses: [
            { category: 'Accommodation', amount: 800, description: 'Hotel Le Marais - 7 nights', date: '2024-03-15' },
            { category: 'Food', amount: 450, description: 'Restaurants and cafes', date: '2024-03-16' },
            { category: 'Transport', amount: 320, description: 'Flights and metro passes', date: '2024-03-15' },
            { category: 'Activities', amount: 280, description: 'Museum tickets and tours', date: '2024-03-17' }
          ]
        },
        {
          id: '2',
          destination: 'Tokyo',
          country: 'Japan',
          startDate: '2024-05-10',
          endDate: '2024-05-18',
          duration: 8,
          cost: 3200,
          status: 'upcoming',
          image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
          travelers: 1,
          places: 15,
          accommodation: 'Tokyo Bay Hotel',
          transport: 'Flight + JR Pass',
          highlights: ['Shibuya Crossing', 'Mount Fuji', 'Traditional Temples', 'Tsukiji Market', 'Robot Restaurant'],
          bookingDate: '2024-02-20',
          notes: 'Excited for this solo adventure! Planning to experience traditional and modern Japan.',
          itinerary: [
            {
              day: 1,
              activities: ['Arrival at Narita', 'Hotel Check-in', 'Shibuya Exploration'],
              meals: ['Ramen at Ichiran'],
              accommodation: 'Tokyo Bay Hotel'
            }
          ],
          expenses: [
            { category: 'Accommodation', amount: 1200, description: 'Tokyo Bay Hotel - 8 nights', date: '2024-05-10' },
            { category: 'Transport', amount: 800, description: 'Flight and JR Pass', date: '2024-05-10' }
          ]
        },
        {
          id: '3',
          destination: 'Bali',
          country: 'Indonesia',
          startDate: '2024-01-05',
          endDate: '2024-01-12',
          duration: 7,
          cost: 1800,
          status: 'completed',
          rating: 5.0,
          image: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800',
          travelers: 2,
          places: 8,
          accommodation: 'Ubud Resort',
          transport: 'Flight + Scooter',
          highlights: ['Rice Terraces', 'Beach Sunset', 'Temple Visits', 'Monkey Forest', 'Volcano Hike'],
          bookingDate: '2023-11-15',
          notes: 'Perfect honeymoon destination. The sunsets were breathtaking and the people were so welcoming!',
          photos: [
            'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=800'
          ],
          expenses: [
            { category: 'Accommodation', amount: 600, description: 'Ubud Resort - 7 nights', date: '2024-01-05' },
            { category: 'Food', amount: 280, description: 'Local restaurants', date: '2024-01-06' },
            { category: 'Activities', amount: 320, description: 'Tours and excursions', date: '2024-01-07' }
          ]
        }
      ];
      
      setTrips(mockTrips);
      setFilteredTrips(mockTrips);
      setIsLoading(false);
    };

    loadTrips();
  }, []);

  // Filter and search functionality
  useEffect(() => {
    let filtered = trips;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(trip => trip.status === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(trip =>
        trip.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.highlights.some(highlight => 
          highlight.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
        case 'cost':
          return b.cost - a.cost;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        default:
          return 0;
      }
    });

    setFilteredTrips(filtered);
  }, [trips, searchTerm, statusFilter, sortBy]);

  const getStatusColor = (status: Trip['status']) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: Trip['status']) => {
    switch (status) {
      case 'upcoming':
        return <Clock className="h-3 w-3" />;
      case 'completed':
        return <CheckCircle className="h-3 w-3" />;
      case 'cancelled':
        return <AlertCircle className="h-3 w-3" />;
      default:
        return <Clock className="h-3 w-3" />;
    }
  };

  const handleTripAction = (action: string, trip: Trip) => {
    switch (action) {
      case 'view':
        setSelectedTrip(trip);
        setShowTripModal(true);
        break;
      case 'edit':
        console.log('Edit trip:', trip.id);
        break;
      case 'delete':
        if (window.confirm('Are you sure you want to delete this trip?')) {
          setTrips(prev => prev.filter(t => t.id !== trip.id));
        }
        break;
      case 'download':
        console.log('Download trip:', trip.id);
        break;
      case 'share':
        if (navigator.share) {
          navigator.share({
            title: `My trip to ${trip.destination}`,
            text: `Check out my amazing trip to ${trip.destination}!`,
            url: window.location.href
          });
        }
        break;
    }
  };

  const renderTripCard = (trip: Trip) => (
    <div key={trip.id} className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-200 overflow-hidden">
      <div className="relative">
        <img
          src={trip.image}
          alt={trip.destination}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1 ${getStatusColor(trip.status)}`}>
            {getStatusIcon(trip.status)}
            {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <div className="flex gap-2">
            <button 
              onClick={() => handleTripAction('share', trip)}
              className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
            >
              <Share2 className="h-4 w-4 text-gray-600" />
            </button>
            <button 
              onClick={() => handleTripAction('download', trip)}
              className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
            >
              <Download className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>
        {trip.rating && (
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
            <Star className="h-3 w-3 text-yellow-500 fill-current" />
            <span className="text-xs font-semibold">{trip.rating}</span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{trip.destination}</h3>
            <p className="text-gray-600 flex items-center gap-1">
              <Globe className="h-3 w-3" />
              {trip.country}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">${trip.cost}</div>
            <div className="text-xs text-gray-500">Total Cost</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <Calendar className="h-4 w-4 text-gray-600 mx-auto mb-1" />
            <div className="font-semibold text-gray-900">{trip.duration}</div>
            <div className="text-gray-600 text-xs">Days</div>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <Users className="h-4 w-4 text-gray-600 mx-auto mb-1" />
            <div className="font-semibold text-gray-900">{trip.travelers}</div>
            <div className="text-gray-600 text-xs">Travelers</div>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <MapPin className="h-4 w-4 text-gray-600 mx-auto mb-1" />
            <div className="font-semibold text-gray-900">{trip.places}</div>
            <div className="text-gray-600 text-xs">Places</div>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">Highlights:</div>
          <div className="flex flex-wrap gap-1">
            {trip.highlights.slice(0, 3).map((highlight, index) => (
              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                {highlight}
              </span>
            ))}
            {trip.highlights.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{trip.highlights.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleTripAction('view', trip)}
            className="flex-1 py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-2"
          >
            <Eye className="h-3 w-3" />
            View Details
          </button>
          <button
            onClick={() => handleTripAction('edit', trip)}
            className="py-2 px-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Edit className="h-3 w-3" />
          </button>
          <button
            onClick={() => handleTripAction('delete', trip)}
            className="py-2 px-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderTripModal = () => {
    if (!selectedTrip) return null;

    const detailTabs = [
      { key: 'overview', label: 'Overview', icon: Eye },
      { key: 'itinerary', label: 'Itinerary', icon: Calendar },
      { key: 'expenses', label: 'Expenses', icon: DollarSign },
      { key: 'photos', label: 'Photos', icon: Camera }
    ];

    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-3xl">
          <div className="relative">
            <img
              src={selectedTrip.image}
              alt={selectedTrip.destination}
              className="w-full h-64 object-cover"
            />
            <button
              onClick={() => setShowTripModal(false)}
              className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="absolute bottom-4 left-4">
              <h2 className="text-3xl font-bold text-white mb-2">{selectedTrip.destination}</h2>
              <p className="text-white/90">{selectedTrip.country}</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-gray-200 bg-gray-50">
            {detailTabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveDetailTab(tab.key as any)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 px-4 transition-all duration-300 font-semibold ${
                    activeDetailTab === tab.key
                      ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  <span className="text-sm">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-8">
            {activeDetailTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Trip Details</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        <div>
                          <div className="font-semibold">Duration</div>
                          <div className="text-gray-600">{selectedTrip.duration} days</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <DollarSign className="h-5 w-5 text-green-600" />
                        <div>
                          <div className="font-semibold">Total Cost</div>
                          <div className="text-gray-600">${selectedTrip.cost}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Users className="h-5 w-5 text-purple-600" />
                        <div>
                          <div className="font-semibold">Travelers</div>
                          <div className="text-gray-600">{selectedTrip.travelers} people</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Hotel className="h-5 w-5 text-orange-600" />
                        <div>
                          <div className="font-semibold">Accommodation</div>
                          <div className="text-gray-600">{selectedTrip.accommodation}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Highlights</h3>
                    <div className="space-y-2">
                      {selectedTrip.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                          <MapPin className="h-4 w-4 text-blue-600" />
                          <span className="font-medium">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {selectedTrip.notes && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Notes</h3>
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-gray-700">{selectedTrip.notes}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeDetailTab === 'itinerary' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Day-by-Day Itinerary</h3>
                {selectedTrip.itinerary?.map((day, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">Day {day.day}</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Activities</h5>
                        <ul className="space-y-1">
                          {day.activities.map((activity, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Meals</h5>
                        <ul className="space-y-1">
                          {day.meals.map((meal, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                              {meal}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Accommodation</h5>
                        <p className="text-sm text-gray-600">{day.accommodation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeDetailTab === 'expenses' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Expense Breakdown</h3>
                <div className="space-y-4">
                  {selectedTrip.expenses?.map((expense, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">{expense.category}</div>
                        <div className="text-sm text-gray-600">{expense.description}</div>
                        <div className="text-xs text-gray-500">{new Date(expense.date).toLocaleDateString()}</div>
                      </div>
                      <div className="text-lg font-bold text-green-600">${expense.amount}</div>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total Expenses:</span>
                    <span className="text-green-600">${selectedTrip.cost}</span>
                  </div>
                </div>
              </div>
            )}

            {activeDetailTab === 'photos' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Trip Photos</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {selectedTrip.photos?.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={photo}
                        alt={`${selectedTrip.destination} photo ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors rounded-lg"></div>
                    </div>
                  ))}
                  {(!selectedTrip.photos || selectedTrip.photos.length === 0) && (
                    <div className="col-span-3 text-center py-12 text-gray-500">
                      <Camera className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No photos uploaded for this trip yet.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-8 pt-6 border-t">
              <button
                onClick={() => handleTripAction('edit', selectedTrip)}
                className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
              >
                <Edit className="h-4 w-4" />
                Edit Trip
              </button>
              <button
                onClick={() => handleTripAction('download', selectedTrip)}
                className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </button>
              <button
                onClick={() => handleTripAction('share', selectedTrip)}
                className="flex items-center gap-2 px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors font-semibold"
              >
                <Share2 className="h-4 w-4" />
                Share Trip
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!user) {
    return (
      <div className="text-center py-20">
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-12 shadow-xl max-w-2xl mx-auto">
          <AlertCircle className="h-16 w-16 text-orange-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Please Sign In</h2>
          <p className="text-gray-600">
            You need to be signed in to view your trips.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          My Trips
        </h1>
        <p className="text-xl text-gray-600">
          Manage and explore your travel adventures
        </p>
      </div>

      {/* Enhanced Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
          <Plane className="h-8 w-8 text-blue-600 mb-4" />
          <div className="text-2xl font-bold text-blue-900 mb-1">{trips.length}</div>
          <div className="text-sm text-blue-700">Total Trips</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-6 border border-emerald-200">
          <DollarSign className="h-8 w-8 text-emerald-600 mb-4" />
          <div className="text-2xl font-bold text-emerald-900 mb-1">
            ${trips.reduce((sum, trip) => sum + trip.cost, 0).toLocaleString()}
          </div>
          <div className="text-sm text-emerald-700">Total Spent</div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
          <Globe className="h-8 w-8 text-purple-600 mb-4" />
          <div className="text-2xl font-bold text-purple-900 mb-1">
            {new Set(trips.map(trip => trip.country)).size}
          </div>
          <div className="text-sm text-purple-700">Countries</div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200">
          <Star className="h-8 w-8 text-orange-600 mb-4" />
          <div className="text-2xl font-bold text-orange-900 mb-1">
            {(trips.filter(t => t.rating).reduce((sum, trip) => sum + (trip.rating || 0), 0) / trips.filter(t => t.rating).length || 0).toFixed(1)}
          </div>
          <div className="text-sm text-orange-700">Avg Rating</div>
        </div>
      </div>

      {/* Enhanced Filters and Search */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search trips by destination, country, or highlights..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
            />
          </div>
          
          <div className="flex gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
            >
              <option value="all">All Status</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
            >
              <option value="date">Sort by Date</option>
              <option value="cost">Sort by Cost</option>
              <option value="rating">Sort by Rating</option>
            </select>
            
            <button
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors"
            >
              <Filter className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Trips Grid */}
      {isLoading ? (
        <div className="text-center py-20">
          <RefreshCw className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-gray-600">Loading your trips...</p>
        </div>
      ) : filteredTrips.length === 0 ? (
        <div className="text-center py-20">
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-12 shadow-xl max-w-2xl mx-auto">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No Trips Found</h3>
            <p className="text-gray-600 mb-8">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filters to find trips.'
                : 'Start planning your first adventure!'
              }
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
              <Plus className="h-4 w-4 inline mr-2" />
              Plan New Trip
            </button>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTrips.map(renderTripCard)}
        </div>
      )}

      {/* Enhanced Trip Detail Modal */}
      {showTripModal && renderTripModal()}
    </div>
  );
};

export default UserDashboard;