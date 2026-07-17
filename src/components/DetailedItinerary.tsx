import React, { useState } from 'react';
// import { Calendar, Clock, DollarSign, MapPin, Star, Utensils, Bed, Activity, Bus, Train, Car, Navigation } from 'lucide-react';
import {
  Calendar,
  Clock,
  DollarSign,
  MapPin,
  Star,
  Utensils,
  Bed,
  Activity,
  Bus,
  Train,
  Car,
  Navigation,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

import { DayItinerary, RouteSegment } from '../types/trip';

interface DetailedItineraryProps {
  dayItinerary: DayItinerary;
  onPlaceClick?: (place: any) => void;
}

const DetailedItinerary: React.FC<DetailedItineraryProps> = ({ dayItinerary, onPlaceClick }) => {
  const [activeTimeSlot, setActiveTimeSlot] = useState<'morning' | 'afternoon' | 'evening'>('morning');
  const [isCompact, setIsCompact] = useState(false);

  const getTransportIcon = (mode: RouteSegment['transportMode']) => {
    switch (mode) {
      case 'bus': return <Bus className="h-4 w-4" />;
      case 'train': case 'metro': return <Train className="h-4 w-4" />;
      case 'car': case 'taxi': return <Car className="h-4 w-4" />;
      default: return <Navigation className="h-4 w-4" />;
    }
  };

  const timeSlots = [
    { key: 'morning', label: 'Morning', icon: '🌅', time: '6:00 AM - 12:00 PM' },
    { key: 'afternoon', label: 'Afternoon', icon: '☀️', time: '12:00 PM - 6:00 PM' },
    { key: 'evening', label: 'Evening', icon: '🌆', time: '6:00 PM - 11:00 PM' }
  ];

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/30 overflow-hidden">
      {/* Day Header */}
      <div className="p-4 bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl flex items-center justify-center font-bold shadow-lg">
              {dayItinerary.day}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Day {dayItinerary.day}</h3>
              {dayItinerary.date && (
                <p className="text-sm text-gray-600 font-medium">{dayItinerary.date}</p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCompact(!isCompact)}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              {isCompact ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
            
            <div className="flex items-center gap-4 text-sm text-gray-600 font-medium">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {dayItinerary.totalDuration}h
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                ${dayItinerary.totalCost}
              </div>
            </div>
          </div>
        </div>

        {/* Time Slot Navigation */}
        <div className={`flex gap-2 ${isCompact ? 'hidden' : ''}`}>
          {timeSlots.map((slot) => (
            <button
              key={slot.key}
              onClick={() => setActiveTimeSlot(slot.key as any)}
              className={`flex-1 p-2 rounded-lg transition-all duration-300 text-xs font-semibold ${
                activeTimeSlot === slot.key
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white/80 text-gray-700 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              <div className="text-sm mb-1">{slot.icon}</div>
              <div>{slot.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Time Slot Content */}
      <div className={`${isCompact ? 'p-3' : 'p-4'}`}>
        <div className="space-y-6">
          {/* Accommodation Info */}
          {dayItinerary.accommodation && (
            <div className={`${isCompact ? 'p-3' : 'p-4'} bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200`}>
              <div className="flex items-center gap-3 mb-2">
                <Bed className="h-5 w-5 text-green-600" />
                <h4 className={`font-bold text-green-800 ${isCompact ? 'text-sm' : ''}`}>Accommodation</h4>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-semibold text-green-900 ${isCompact ? 'text-sm' : ''}`}>{dayItinerary.accommodation.name}</p>
                  <p className={`text-green-700 ${isCompact ? 'text-xs' : 'text-sm'}`}>{dayItinerary.accommodation.type}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Star className={`${isCompact ? 'h-3 w-3' : 'h-4 w-4'} fill-current`} />
                    <span className={`font-semibold ${isCompact ? 'text-xs' : 'text-sm'}`}>{dayItinerary.accommodation.rating}</span>
                  </div>
                  <p className={`text-green-700 ${isCompact ? 'text-xs' : 'text-sm'}`}>${dayItinerary.accommodation.pricePerNight}/night</p>
                </div>
              </div>
            </div>
          )}

          {/* Meals for the day */}
          <div className={`grid ${isCompact ? 'grid-cols-1 gap-2' : 'md:grid-cols-3 gap-4'}`}>
            {dayItinerary.meals.map((meal) => (
              <div key={meal.id} className={`${isCompact ? 'p-2' : 'p-4'} bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl border border-orange-200`}>
                <div className="flex items-center gap-2 mb-2">
                  <Utensils className={`${isCompact ? 'h-3 w-3' : 'h-4 w-4'} text-orange-600`} />
                  <span className={`font-bold text-orange-800 capitalize ${isCompact ? 'text-xs' : 'text-sm'}`}>{meal.type}</span>
                </div>
                <h5 className={`font-bold text-gray-900 mb-1 ${isCompact ? 'text-sm' : ''}`}>{meal.name}</h5>
                <p className={`text-gray-600 mb-2 ${isCompact ? 'text-xs' : 'text-sm'}`}>{meal.cuisine}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Star className={`${isCompact ? 'h-2 w-2' : 'h-3 w-3'} fill-current`} />
                    <span className={`font-semibold ${isCompact ? 'text-xs' : 'text-sm'}`}>{meal.rating}</span>
                  </div>
                  <span className={`font-bold text-orange-700 ${isCompact ? 'text-xs' : 'text-sm'}`}>${meal.estimatedCost}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Activities and Places for Active Time Slot */}
          <div className="space-y-4">
            <h4 className="font-bold text-gray-900 text-lg flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              {timeSlots.find(s => s.key === activeTimeSlot)?.label} Activities
            </h4>
            
            {dayItinerary.schedule[activeTimeSlot]?.length > 0 ? (
              dayItinerary.schedule[activeTimeSlot].map((item, index) => (
              <div 
                key={`${item.id}-${index}`} 
                className="p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => onPlaceClick && onPlaceClick(item)}
              >
                <div className="flex gap-4">
                  <div className="relative">
                    <img
                      src={'images' in item ? item.images[0] : 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800'}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover hover:scale-105 transition-transform"
                    />
                    {'images' in item && item.images.length > 1 && (
                      <div className="absolute top-1 right-1 bg-black/50 text-white text-xs px-1 rounded">
                        +{item.images.length - 1}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h5 className="font-bold text-gray-900">{item.name}</h5>
                        <p className="text-sm text-gray-600">{item.type}</p>
                      </div>
                      <div className="text-right">
                        {'rating' in item && (
                          <div className="flex items-center gap-1 text-yellow-600 mb-1">
                            <Star className="h-3 w-3 fill-current" />
                            <span className="text-sm font-semibold">{item.rating}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="h-3 w-3" />
                          {'duration' in item && <span>{item.duration}h</span>}
                          <DollarSign className="h-3 w-3" />
                          {'estimatedCost' in item ? (
                            <span>${item.estimatedCost}</span>
                          ) : 'cost' in item ? (
                            <span>${item.cost}</span>
                          ) : (
                            <span>Free</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{item.description}</p>
                  </div>
                </div>
              </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">
                <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium">No activities planned for this time slot</p>
                <p className="text-sm">Consider adding some free time or exploring the area</p>
              </div>
            )}
          </div>

          {/* Transportation Details */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Navigation className="h-5 w-5 text-purple-600" />
              Transportation & Route
            </h4>
            
            <div className="space-y-3">
              {dayItinerary.route.segments.map((segment, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl">
                  <div className="flex items-center gap-2 text-purple-700">
                    {getTransportIcon(segment.transportMode)}
                    <span className="text-sm font-semibold capitalize">{segment.transportMode}</span>
                  </div>
                  <div className="flex-1 text-sm text-gray-700">
                    <span className="font-medium">{segment.from}</span> → <span className="font-medium">{segment.to}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span>{Math.round(segment.duration)} min</span>
                    <span>{segment.distance.toFixed(1)} km</span>
                    <span className="font-semibold text-purple-700">${segment.cost}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-blue-700">Total for this day:</span>
                <div className="flex gap-4 text-blue-600">
                  <span>{dayItinerary.route.distance.toFixed(1)} km</span>
                  <span>{(dayItinerary.route.travelTime * 60).toFixed(0)} min travel</span>
                  <span>${dayItinerary.route.totalTransportCost}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedItinerary;
