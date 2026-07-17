import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  DollarSign,
  MapPin,
  Star,
  Camera,
  X
} from 'lucide-react';
import { TripPlan, Place } from '../types/trip';
import DetailedItinerary from './DetailedItinerary';

interface ItineraryDisplayProps {
  tripPlan: TripPlan;
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ tripPlan }) => {
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handlePlaceClick = (place: Place) => {
    setSelectedPlace(place);
  };

  const handleImageClick = (imageUrl: string) => {
    setSelectedImage(imageUrl);
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Complete Itinerary</h3>
              <p className="text-sm text-gray-600 mt-1">
                {tripPlan.days} days • {tripPlan.places?.length || 0} places • Optimized route
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('overview')}
              className={`px-4 py-2 rounded-xl transition-all duration-300 font-medium ${
                viewMode === 'overview'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white/80 text-gray-700 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setViewMode('detailed')}
              className={`px-4 py-2 rounded-xl transition-all duration-300 font-medium ${
                viewMode === 'detailed'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white/80 text-gray-700 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              Detailed
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-h-[75vh] overflow-y-auto custom-scrollbar">
        {viewMode === 'overview' ? (
          <div className="p-4">
            <div className="space-y-4">
              {(tripPlan.itinerary || []).map((day) => (
                <div key={day.day} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-5 hover:shadow-xl hover:bg-white/90 transition-all duration-300 transform hover:scale-[1.02]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl flex items-center justify-center font-bold text-sm shadow-lg">
                        {day.day}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">Day {day.day}</h4>
                        <p className="text-sm text-gray-600 font-medium">{day.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 font-medium">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {day.places?.length || 0} places
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {day.totalDuration}h
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-emerald-600">
                        <DollarSign className="h-3 w-3" />
                        ${day.totalCost}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-sm mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"></div>
                        <span className="font-bold text-orange-700">Morning</span>
                      </div>
                      <div className="text-gray-700 text-xs leading-relaxed">
                        {day.schedule.morning.map(item => item.name).join(', ') || 'Free time'}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full"></div>
                        <span className="font-bold text-blue-700">Afternoon</span>
                      </div>
                      <div className="text-gray-700 text-xs leading-relaxed">
                        {day.schedule.afternoon.map(item => item.name).join(', ') || 'Free time'}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full"></div>
                        <span className="font-bold text-purple-700">Evening</span>
                      </div>
                      <div className="text-gray-700 text-xs leading-relaxed">
                        {day.schedule.evening.map(item => item.name).join(', ') || 'Free time'}
                      </div>
                    </div>
                  </div>

                  {/* Places Images Preview */}
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {day.places?.map((place) => (
                      <div key={place.id} className="flex-shrink-0">
                        <div 
                          className="relative w-24 h-18 rounded-xl overflow-hidden cursor-pointer hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                          onClick={() => handlePlaceClick(place)}
                        >
                          <img
                            src={place.images[0]}
                            alt={place.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent hover:from-black/40 transition-colors"></div>
                          <div className="absolute bottom-0 left-0 right-0 p-2">
                            <p className="text-white text-xs font-bold truncate drop-shadow-lg">{place.name}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 p-4">
            {(tripPlan.itinerary || []).map((day) => (
              <DetailedItinerary key={day.day} dayItinerary={day} onPlaceClick={handlePlaceClick} />
            ))}
          </div>
        )}
      </div>

      {/* Place Detail Modal */}
      {selectedPlace && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-3xl">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedPlace.name}</h3>
                  <p className="text-gray-600 font-medium">{selectedPlace.type}</p>
                </div>
                <button
                  onClick={() => setSelectedPlace(null)}
                  className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Image Gallery */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {selectedPlace.images.map((image, index) => (
                  <div
                    key={index}
                    className="relative cursor-pointer group"
                    onClick={() => handleImageClick(image)}
                  >
                    <img
                      src={image}
                      alt={`${selectedPlace.name} ${index + 1}`}
                      className="w-full h-48 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-xl flex items-center justify-center">
                      <Camera className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1 text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="font-bold text-lg">{selectedPlace.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600 bg-gray-50 px-4 py-2 rounded-full">
                    <Clock className="h-4 w-4" />
                    <span className="font-semibold">{selectedPlace.duration} hours</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600 bg-emerald-50 px-4 py-2 rounded-full">
                    <DollarSign className="h-4 w-4" />
                    <span className="font-semibold">${selectedPlace.estimatedCost}</span>
                  </div>
                </div>

                <p className="text-gray-700 text-lg leading-relaxed">{selectedPlace.description}</p>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">Details</h4>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <strong>Opening Hours:</strong> <span className="font-medium">{selectedPlace.openingHours}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <strong>Best Time to Visit:</strong> <span className="font-medium">{selectedPlace.bestTimeToVisit}</span>
                    </div>
                    {selectedPlace.accessibility && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <strong>Accessibility:</strong> <span className="font-medium">{selectedPlace.accessibility}</span>
                      </div>
                    )}
                    {selectedPlace.bookingRequired && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <strong>Booking:</strong> <span className="font-medium text-orange-600">Advance booking required</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Nearby Transport */}
                {selectedPlace.nearbyTransport && selectedPlace.nearbyTransport.length > 0 && (
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 text-lg">Nearby Transportation</h4>
                    <div className="space-y-2">
                      {selectedPlace.nearbyTransport.map((transport) => (
                        <div key={transport.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                              {transport.type === 'metro' ? '🚇' : transport.type === 'bus' ? '🚌' : '🚂'}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{transport.name}</p>
                              <p className="text-sm text-gray-600">
                                {Array.isArray(transport.lines) ? transport.lines.join(', ') : ''}
                              </p>
                            </div>
                          </div>
                          <div className="text-right text-sm">
                            <p className="font-semibold text-blue-600">${transport.cost}</p>
                            <p className="text-gray-600">{transport.walkingTime} min walk</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {Array.isArray(selectedPlace.tags) &&
                    selectedPlace.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 text-sm rounded-full font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Fullscreen Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="relative max-w-6xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 p-2 hover:bg-white/10 rounded-full transition-colors z-10"
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={selectedImage}
              alt="Full size view"
              className="max-w-full max-h-full object-contain rounded-xl shadow-3xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ItineraryDisplay;