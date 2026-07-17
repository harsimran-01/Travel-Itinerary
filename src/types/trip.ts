export interface Place {
  id: string;
  name: string;
  type: string;
  description: string;
  rating: number;
  estimatedCost: number;
  duration: number; // in hours
  coordinates: {
    lat: number;
    lng: number;
  };
  images: string[];
  openingHours: string;
  bestTimeToVisit: string;
  tags: string[];
  nearbyTransport: TransportStop[];
  accessibility: string;
  bookingRequired: boolean;
  averageVisitTime: number;
}

export interface TransportStop {
  id: string;
  name: string;
  type: 'bus' | 'train' | 'metro' | 'tram';
  distance: number; // in meters
  walkingTime: number; // in minutes
  lines: string[];
  cost: number;
}

export interface RouteSegment {
  from: string;
  to: string;
  transportMode: 'walking' | 'bus' | 'train' | 'metro' | 'taxi' | 'car';
  duration: number; // in minutes
  cost: number;
  distance: number; // in km
  instructions: string[];
  stops?: TransportStop[];
}

export interface Meal {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  cuisine: string;
  rating: number;
  priceRange: string;
  estimatedCost: number;
  location: {
    lat: number;
    lng: number;
  };
  images: string[];
  specialties: string[];
  dietaryOptions: string[];
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'hotel' | 'hostel' | 'apartment' | 'resort';
  rating: number;
  pricePerNight: number;
  location: {
    lat: number;
    lng: number;
  };
  images: string[];
  amenities: string[];
  cancellationPolicy: string;
  checkIn: string;
  checkOut: string;
}

export interface Activity {
  id: string;
  name: string;
  type: string;
  description: string;
  duration: number;
  cost: number;
  timeSlot: 'morning' | 'afternoon' | 'evening' | 'night';
  bookingRequired: boolean;
  location: {
    lat: number;
    lng: number;
  };
  images: string[];
}

export interface VisaInfo {
  required: boolean;
  type?: string;
  processingTime?: string;
  cost?: number;
  requirements?: string[];
  validityPeriod?: string;
  applicationUrl?: string;
}

export interface DayItinerary {
  day: number;
  date: string;
  places: Place[];
  meals: Meal[];
  accommodation?: Accommodation;
  activities: Activity[];
  totalCost: number;
  totalDuration: number;
  route: {
    distance: number;
    travelTime: number;
    segments: RouteSegment[];
    totalTransportCost: number;
  };
  schedule: {
    morning: (Place | Activity)[];
    afternoon: (Place | Activity)[];
    evening: (Place | Activity)[];
  };
}

export interface TripPlan {
  destination: string;
  days: number;
  budget: number;
  interests: string[];
  places: Place[];
  itinerary: DayItinerary[];
  estimatedCost: number;
  totalDistance: number;
  totalTime: number;
  generatedAt: Date;
  visaInfo: VisaInfo;
  totalTransportCost: number;
  accommodations: Accommodation[];
  emergencyContacts: EmergencyContact[];
  travelTips: string[];
  packingList: string[];
  budgetBreakdown: {
    accommodation: number;
    food: number;
    transport: number;
    activities: number;
    miscellaneous: number;
  };
}

export interface EmergencyContact {
  type: string;
  name: string;
  number: string;
  address?: string;
  available24h: boolean;
}

export interface TripFormData {
  destination: string;
  budget: number;
  days: number;
  travelers: number;
  interests: string[];
  startDate: string;
  accommodationType: 'budget' | 'mid-range' | 'luxury';
  transportPreference: 'public' | 'private' | 'mixed';
  dietaryRestrictions: string[];
}