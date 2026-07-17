import React from 'react';
import { TrendingUp, Clock, MapPin, DollarSign, Calendar, Users } from 'lucide-react';
import { TripPlan } from '../types/trip';

interface TripStatsProps {
  tripPlan: TripPlan;
}

const TripStats: React.FC<TripStatsProps> = ({ tripPlan }) => {
  // const avgCostPerDay = Math.round(tripPlan.estimatedCost / tripPlan.days);
  // const avgPlacesPerDay = Math.round(tripPlan.places.length / tripPlan.days);
  // const avgDistancePerDay = Math.round(tripPlan.totalDistance / tripPlan.days);
  const avgCostPerDay = tripPlan.days ? Math.round(tripPlan.estimatedCost / tripPlan.days) : 0;
const avgPlacesPerDay = (Array.isArray(tripPlan.places) && tripPlan.days)
  ? Math.round(tripPlan.places.length / tripPlan.days)
  : 0;
const avgDistancePerDay = tripPlan.days ? Math.round(tripPlan.totalDistance / tripPlan.days) : 0;


  const stats = [
    {
      label: 'Avg Cost/Day',
      value: `$${avgCostPerDay}`,
      icon: DollarSign,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      trend: '+12%'
    },
    {
      label: 'Places/Day',
      value: avgPlacesPerDay,
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      trend: 'Optimal'
    },
    {
      label: 'Distance/Day',
      value: `${avgDistancePerDay}km`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      trend: 'Efficient'
    }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/20">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-blue-600" />
        Trip Analytics
      </h3>
      
      <div className="space-y-4">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className={`p-4 ${stat.bgColor} rounded-xl`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <IconComponent className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-sm font-medium text-gray-700">{stat.label}</span>
                </div>
                <span className="text-xs text-green-600 font-semibold">{stat.trend}</span>
              </div>
              <div className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Trip Efficiency Score */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Trip Efficiency</span>
          <span className="text-xs text-blue-600 font-semibold">Excellent</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: '92%' }}></div>
          </div>
          <span className="text-sm font-bold text-blue-600">92%</span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          Your itinerary is highly optimized for time and cost efficiency.
        </p>
      </div>
    </div>
  );
};

export default TripStats;
