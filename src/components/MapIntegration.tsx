import React, { useState } from 'react';
import { MapPin, Route, Maximize2 } from 'lucide-react';
import { Place } from '../types/trip';

interface MapIntegrationProps {
  places: Place[];
  destination: string;
}

const MapIntegration: React.FC<MapIntegrationProps> = ({ places, destination }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Create a Google Maps embed URL with multiple markers
  const createMapUrl = () => {
    const baseUrl = 'https://www.google.com/maps/embed/v1/place';
    const apiKey = 'AIzaSyDeqiYLWIhd6fEihnmjn_Y6UbT6TtNtRCQ'; // Demo key - replace with your own
    const query = encodeURIComponent(destination);
    
    return `${baseUrl}?key=${apiKey}&q=${query}&zoom=12`;
  };

  // Create Google Maps directions URL
  const createDirectionsUrl = () => {
    if (places.length < 2) return '';
    
    const origin = encodeURIComponent(`${places[0].coordinates.lat},${places[0].coordinates.lng}`);
    const destination = encodeURIComponent(`${places[places.length - 1].coordinates.lat},${places[places.length - 1].coordinates.lng}`);
    
    let waypoints = '';
    if (places.length > 2) {
      const waypointCoords = places.slice(1, -1).map(place => 
        `${place.coordinates.lat},${place.coordinates.lng}`
      ).join('|');
      waypoints = `&waypoints=${encodeURIComponent(waypointCoords)}`;
    }
    
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${waypoints}&travelmode=driving`;
  };

  return (
    <>
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              Interactive Map
            </h3>
            <button
              onClick={() => setIsFullscreen(true)}
              className="p-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              <Maximize2 className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        <div className="relative h-80">
          <iframe
            src={createMapUrl()}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
          />
        </div>
        
        <div className="p-6 space-y-4">
          <a
            href={createDirectionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 w-full p-4 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-blue-700 rounded-2xl transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg"
          >
            <Route className="h-5 w-5" />
            Get Directions in Google Maps
          </a>
          
          <div className="text-sm text-gray-600">
            <p className="font-bold mb-3 text-gray-900">Places on your route:</p>
            <div className="space-y-2">
              {places.slice(0, 5).map((place, index) => (
                <div key={place.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <span className="text-sm font-medium">{place.name}</span>
                </div>
              ))}
              {places.length > 5 && (
                <div className="text-xs text-gray-500 ml-9 font-medium">
                  +{places.length - 5} more places
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Map Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl w-full h-full max-w-7xl max-h-full overflow-hidden shadow-3xl border border-white/20">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">
                {destination} - Interactive Map
              </h3>
              <button
                onClick={() => setIsFullscreen(false)}
                className="text-gray-400 hover:text-gray-600 text-3xl font-bold hover:bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="h-[calc(100%-100px)]">
              <iframe
                src={createMapUrl()}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MapIntegration;
