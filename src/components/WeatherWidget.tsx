import React from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Thermometer, Droplets } from 'lucide-react';

interface WeatherWidgetProps {
  destination: string;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ destination }) => {
  // Mock weather data - in a real app, this would come from a weather API
  const weatherData = {
    current: {
      temperature: 24,
      condition: 'partly-cloudy',
      humidity: 65,
      windSpeed: 12,
      description: 'Partly cloudy with light breeze'
    },
    forecast: [
      { day: 'Today', high: 24, low: 18, condition: 'partly-cloudy', icon: Cloud },
      { day: 'Tomorrow', high: 26, low: 19, condition: 'sunny', icon: Sun },
      { day: 'Day 3', high: 22, low: 16, condition: 'rainy', icon: CloudRain },
      { day: 'Day 4', high: 25, low: 20, condition: 'sunny', icon: Sun },
      { day: 'Day 5', high: 23, low: 17, condition: 'partly-cloudy', icon: Cloud }
    ]
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="h-8 w-8 text-yellow-500" />;
      case 'partly-cloudy':
        return <Cloud className="h-8 w-8 text-gray-500" />;
      case 'rainy':
        return <CloudRain className="h-8 w-8 text-blue-500" />;
      case 'snowy':
        return <CloudSnow className="h-8 w-8 text-blue-300" />;
      default:
        return <Sun className="h-8 w-8 text-yellow-500" />;
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/30">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
          <Cloud className="h-5 w-5 text-white" />
        </div>
        Weather Forecast
      </h3>
      
      {/* Current Weather */}
      <div className="mb-6 p-6 bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 rounded-2xl border border-blue-200">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-sm text-gray-600 font-medium">Current in {destination}</p>
            <div className="flex items-center gap-2">
              {getWeatherIcon(weatherData.current.condition)}
              <span className="text-3xl font-bold text-gray-900">
                {weatherData.current.temperature}°C
              </span>
            </div>
          </div>
        </div>
        
        <p className="text-sm text-gray-700 mb-4 font-medium">{weatherData.current.description}</p>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600 bg-white/50 p-3 rounded-xl">
            <Droplets className="h-4 w-4" />
            <span className="font-semibold">Humidity: {weatherData.current.humidity}%</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 bg-white/50 p-3 rounded-xl">
            <Wind className="h-4 w-4" />
            <span className="font-semibold">Wind: {weatherData.current.windSpeed} km/h</span>
          </div>
        </div>
      </div>
      
      {/* 5-Day Forecast */}
      <div>
        <h4 className="font-bold text-gray-900 mb-4">5-Day Forecast</h4>
        <div className="space-y-3">
          {weatherData.forecast.map((day, index) => {
            const IconComponent = day.icon;
            return (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center gap-4">
                  <IconComponent className="h-6 w-6 text-gray-600" />
                  <span className="text-sm font-bold text-gray-900 w-20">
                    {day.day}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 font-semibold">
                  <span className="font-bold">{day.high}°</span>
                  <span className="text-gray-400">/</span>
                  <span>{day.low}°</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Weather Tips */}
      <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl border border-orange-200">
        <p className="text-sm text-orange-800 font-medium">
          <strong>Weather Tip:</strong> Pack layers for varying temperatures and bring a light rain jacket for day 3.
        </p>
      </div>
    </div>
  );
};

export default WeatherWidget;