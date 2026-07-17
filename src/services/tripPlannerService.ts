import { TripFormData, TripPlan, Place, DayItinerary, Meal, Accommodation, Activity, RouteSegment, EmergencyContact, VisaInfo } from '../types/trip';

// Mock data for realistic trip generation
const mockPlaces: { [key: string]: Place[] } = {
  'Paris, France': [
    {
      id: '1',
      name: 'Eiffel Tower',
      type: 'Landmark',
      description: 'Iconic iron lattice tower and symbol of Paris, offering breathtaking views of the city.',
      rating: 4.6,
      estimatedCost: 25,
      duration: 2,
      coordinates: { lat: 48.8584, lng: 2.2945 },
      images: [
        'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '9:30 AM - 11:45 PM',
      bestTimeToVisit: 'Early morning or evening',
      tags: ['Landmark', 'Photography', 'Romantic'],
      nearbyTransport: [
        {
          id: 't1',
          name: 'Bir-Hakeim Metro',
          type: 'metro',
          distance: 400,
          walkingTime: 5,
          lines: ['Line 6'],
          cost: 1.90
        }
      ],
      accessibility: 'Elevator available to 2nd floor',
      bookingRequired: true,
      averageVisitTime: 2
    },
    {
      id: '2',
      name: 'Louvre Museum',
      type: 'Museum',
      description: 'World\'s largest art museum, home to the Mona Lisa and thousands of masterpieces.',
      rating: 4.5,
      estimatedCost: 17,
      duration: 4,
      coordinates: { lat: 48.8606, lng: 2.3376 },
      images: [
        'https://images.pexels.com/photos/2675266/pexels-photo-2675266.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '9:00 AM - 6:00 PM',
      bestTimeToVisit: 'Wednesday or Friday evenings',
      tags: ['Art', 'Culture', 'History'],
      nearbyTransport: [
        {
          id: 't2',
          name: 'Palais-Royal Metro',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['Line 1', 'Line 7'],
          cost: 1.90
        }
      ],
      accessibility: 'Wheelchair accessible',
      bookingRequired: true,
      averageVisitTime: 4
    },
    {
      id: '3',
      name: 'Notre-Dame Cathedral',
      type: 'Religious Site',
      description: 'Gothic masterpiece and one of the finest examples of French Gothic architecture.',
      rating: 4.4,
      estimatedCost: 0,
      duration: 1.5,
      coordinates: { lat: 48.8530, lng: 2.3499 },
      images: [
        'https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:00 AM - 6:45 PM',
      bestTimeToVisit: 'Morning for fewer crowds',
      tags: ['Architecture', 'History', 'Religious'],
      nearbyTransport: [
        {
          id: 't3',
          name: 'Cité Metro',
          type: 'metro',
          distance: 300,
          walkingTime: 4,
          lines: ['Line 4'],
          cost: 1.90
        }
      ],
      accessibility: 'Limited accessibility due to stairs',
      bookingRequired: false,
      averageVisitTime: 1.5
    },
    {
      id: '4',
      name: 'Arc de Triomphe',
      type: 'Monument',
      description: 'Triumphal arch honoring those who fought and died for France in the French Revolutionary and Napoleonic Wars.',
      rating: 4.5,
      estimatedCost: 13,
      duration: 1,
      coordinates: { lat: 48.8738, lng: 2.2950 },
      images: [
        'https://images.pexels.com/photos/1461974/pexels-photo-1461974.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '10:00 AM - 10:30 PM',
      bestTimeToVisit: 'Late afternoon for sunset views',
      tags: ['Monument', 'History', 'Architecture'],
      nearbyTransport: [
        {
          id: 't4',
          name: 'Charles de Gaulle-Étoile',
          type: 'metro',
          distance: 100,
          walkingTime: 2,
          lines: ['Line 1', 'Line 2', 'Line 6'],
          cost: 1.90
        }
      ],
      accessibility: 'Elevator available',
      bookingRequired: false,
      averageVisitTime: 1
    },
    {
      id: '12',
      name: 'Meiji Shrine',
      type: 'Religious Site',
      description: 'Shinto shrine dedicated to Emperor Meiji and Empress Shoken, surrounded by a beautiful forest.',
      rating: 4.5,
      estimatedCost: 0,
      duration: 2,
      coordinates: { lat: 35.6764, lng: 139.6993 },
      images: [
        'https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/161251/senso-ji-temple-japan-kyoto-landmark-161251.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '5:00 AM - 6:00 PM',
      bestTimeToVisit: 'Early morning for peaceful atmosphere',
      tags: ['Religious', 'Nature', 'Traditional'],
      nearbyTransport: [
        {
          id: 't12',
          name: 'Harajuku Station',
          type: 'train',
          distance: 300,
          walkingTime: 4,
          lines: ['JR Yamanote Line'],
          cost: 170
        }
      ],
      accessibility: 'Partially accessible',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '13',
      name: 'Tsukiji Outer Market',
      type: 'Food Market',
      description: 'Famous fish market with fresh sushi, street food, and traditional Japanese cuisine.',
      rating: 4.3,
      estimatedCost: 30,
      duration: 2,
      coordinates: { lat: 35.6654, lng: 139.7707 },
      images: [
        'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '5:00 AM - 2:00 PM',
      bestTimeToVisit: 'Early morning for freshest fish',
      tags: ['Food & Cuisine', 'Local Culture', 'Market'],
      nearbyTransport: [
        {
          id: 't13',
          name: 'Tsukiji Station',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['Hibiya Line'],
          cost: 170
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '14',
      name: 'Imperial Palace East Gardens',
      type: 'Nature & Parks',
      description: 'Beautiful traditional Japanese gardens with seasonal flowers and historic ruins.',
      rating: 4.4,
      estimatedCost: 0,
      duration: 2,
      coordinates: { lat: 35.6852, lng: 139.7594 },
      images: [
        'https://images.pexels.com/photos/161251/senso-ji-temple-japan-kyoto-landmark-161251.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '9:00 AM - 5:00 PM',
      bestTimeToVisit: 'Spring for cherry blossoms',
      tags: ['Nature', 'Gardens', 'History'],
      nearbyTransport: [
        {
          id: 't14',
          name: 'Otemachi Station',
          type: 'metro',
          distance: 400,
          walkingTime: 5,
          lines: ['Multiple Lines'],
          cost: 170
        }
      ],
      accessibility: 'Wheelchair accessible',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '5',
      name: 'Sacré-Cœur Basilica',
      type: 'Religious Site',
      description: 'Roman Catholic church and minor basilica, dedicated to the Sacred Heart of Jesus.',
      rating: 4.3,
      estimatedCost: 0,
      duration: 1.5,
      coordinates: { lat: 48.8867, lng: 2.3431 },
      images: [
        'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '6:00 AM - 10:30 PM',
      bestTimeToVisit: 'Early morning or sunset',
      tags: ['Religious', 'Architecture', 'Photography'],
      nearbyTransport: [
        {
          id: 't5',
          name: 'Pigalle Metro',
          type: 'metro',
          distance: 600,
          walkingTime: 8,
          lines: ['Line 2', 'Line 12'],
          cost: 1.90
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 1.5
    },
    {
      id: '6',
      name: 'Champs-Élysées',
      type: 'Shopping District',
      description: 'Famous avenue known for shopping, cafes, and theaters.',
      rating: 4.2,
      estimatedCost: 0,
      duration: 2,
      coordinates: { lat: 48.8698, lng: 2.3076 },
      images: [
        'https://images.pexels.com/photos/1461974/pexels-photo-1461974.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Afternoon for shopping',
      tags: ['Shopping', 'Culture', 'Architecture'],
      nearbyTransport: [
        {
          id: 't6',
          name: 'Champs-Élysées Metro',
          type: 'metro',
          distance: 50,
          walkingTime: 1,
          lines: ['Line 1', 'Line 9'],
          cost: 1.90
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '7',
      name: 'Montmartre District',
      type: 'Neighborhood',
      description: 'Historic district known for its artistic history and bohemian atmosphere.',
      rating: 4.4,
      estimatedCost: 0,
      duration: 3,
      coordinates: { lat: 48.8848, lng: 2.3469 },
      images: [
        'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Morning or evening',
      tags: ['Culture', 'Art', 'Local Culture'],
      nearbyTransport: [
        {
          id: 't7',
          name: 'Abbesses Metro',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['Line 12'],
          cost: 1.90
        }
      ],
      accessibility: 'Partially accessible',
      bookingRequired: false,
      averageVisitTime: 3
    },
    {
      id: '8',
      name: 'Seine River Banks',
      type: 'Nature & Scenic',
      description: 'Beautiful riverside walks with stunning views of Paris landmarks.',
      rating: 4.3,
      estimatedCost: 0,
      duration: 2,
      coordinates: { lat: 48.8566, lng: 2.3522 },
      images: [
        'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Evening for romantic walks',
      tags: ['Nature', 'Photography', 'Romantic'],
      nearbyTransport: [
        {
          id: 't8',
          name: 'Pont Neuf Metro',
          type: 'metro',
          distance: 300,
          walkingTime: 4,
          lines: ['Line 7'],
          cost: 1.90
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 2
    }
  ],
  'Tokyo, Japan': [
    {
      id: '9',
      name: 'Senso-ji Temple',
      type: 'Religious Site',
      description: 'Tokyo\'s oldest temple, famous for its traditional architecture and bustling market street.',
      rating: 4.3,
      estimatedCost: 0,
      duration: 2,
      coordinates: { lat: 35.7148, lng: 139.7967 },
      images: [
        'https://images.pexels.com/photos/161251/senso-ji-temple-japan-kyoto-landmark-161251.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '6:00 AM - 5:00 PM',
      bestTimeToVisit: 'Early morning',
      tags: ['Temple', 'Culture', 'Traditional'],
      nearbyTransport: [
        {
          id: 't9',
          name: 'Asakusa Station',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['Ginza Line'],
          cost: 170
        }
      ],
      accessibility: 'Wheelchair accessible',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '10',
      name: 'Tokyo Skytree',
      type: 'Landmark',
      description: 'Broadcasting and observation tower, the tallest structure in Japan.',
      rating: 4.4,
      estimatedCost: 2100,
      duration: 2,
      coordinates: { lat: 35.7101, lng: 139.8107 },
      images: [
        'https://images.pexels.com/photos/161251/senso-ji-temple-japan-kyoto-landmark-161251.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:00 AM - 10:00 PM',
      bestTimeToVisit: 'Evening for city lights',
      tags: ['Landmark', 'Photography', 'Modern'],
      nearbyTransport: [
        {
          id: 't10',
          name: 'Tokyo Skytree Station',
          type: 'train',
          distance: 100,
          walkingTime: 2,
          lines: ['Tobu Skytree Line'],
          cost: 170
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: true,
      averageVisitTime: 2
    },
    {
      id: '11',
      name: 'Shibuya Crossing',
      type: 'Urban Experience',
      description: 'Famous scramble crossing and one of the busiest pedestrian crossings in the world.',
      rating: 4.2,
      estimatedCost: 0,
      duration: 1,
      coordinates: { lat: 35.6598, lng: 139.7006 },
      images: [
        'https://images.pexels.com/photos/161251/senso-ji-temple-japan-kyoto-landmark-161251.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Evening rush hour',
      tags: ['Urban', 'Photography', 'Culture'],
      nearbyTransport: [
        {
          id: 't11',
          name: 'Shibuya Station',
          type: 'train',
          distance: 50,
          walkingTime: 1,
          lines: ['JR Yamanote Line', 'Tokyo Metro'],
          cost: 170
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 1
    }
  ],
  'New York, USA': [
    {
      id: '15',
      name: 'Statue of Liberty',
      type: 'Landmark',
      description: 'Iconic symbol of freedom and democracy, located on Liberty Island.',
      rating: 4.5,
      estimatedCost: 25,
      duration: 4,
      coordinates: { lat: 40.6892, lng: -74.0445 },
      images: [
        'https://images.pexels.com/photos/64271/queen-of-liberty-statue-of-liberty-new-york-liberty-statue-64271.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '9:00 AM - 5:00 PM',
      bestTimeToVisit: 'Morning to avoid crowds',
      tags: ['Landmark', 'History', 'Photography'],
      nearbyTransport: [
        {
          id: 't15',
          name: 'Battery Park Ferry',
          type: 'bus',
          distance: 100,
          walkingTime: 2,
          lines: ['Staten Island Ferry'],
          cost: 25
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: true,
      averageVisitTime: 4
    },
    {
      id: '16',
      name: 'Central Park',
      type: 'Nature & Parks',
      description: 'Large public park in Manhattan, perfect for walking, picnics, and outdoor activities.',
      rating: 4.6,
      estimatedCost: 0,
      duration: 3,
      coordinates: { lat: 40.7829, lng: -73.9654 },
      images: [
        'https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '6:00 AM - 1:00 AM',
      bestTimeToVisit: 'Morning or afternoon',
      tags: ['Nature', 'Recreation', 'Photography'],
      nearbyTransport: [
        {
          id: 't16',
          name: '59th St-Columbus Circle',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['A', 'B', 'C', 'D'],
          cost: 2.90
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 3
    },
    {
      id: '17',
      name: 'Times Square',
      type: 'Urban Experience',
      description: 'Bright lights, Broadway shows, and the bustling heart of New York City.',
      rating: 4.1,
      estimatedCost: 0,
      duration: 2,
      coordinates: { lat: 40.7580, lng: -73.9855 },
      images: [
        'https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/64271/queen-of-liberty-statue-of-liberty-new-york-liberty-statue-64271.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Evening for the full experience',
      tags: ['Urban', 'Entertainment', 'Photography'],
      nearbyTransport: [
        {
          id: 't17',
          name: 'Times Square-42nd St',
          type: 'metro',
          distance: 50,
          walkingTime: 1,
          lines: ['1', '2', '3', '7', 'N', 'Q', 'R', 'W', 'S'],
          cost: 2.90
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '18',
      name: 'Brooklyn Bridge',
      type: 'Landmark',
      description: 'Historic suspension bridge offering spectacular views of Manhattan skyline.',
      rating: 4.5,
      estimatedCost: 0,
      duration: 1.5,
      coordinates: { lat: 40.7061, lng: -73.9969 },
      images: [
        'https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/64271/queen-of-liberty-statue-of-liberty-new-york-liberty-statue-64271.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Sunrise or sunset',
      tags: ['Landmark', 'Photography', 'Architecture'],
      nearbyTransport: [
        {
          id: 't18',
          name: 'Brooklyn Bridge-City Hall',
          type: 'metro',
          distance: 300,
          walkingTime: 4,
          lines: ['4', '5', '6'],
          cost: 2.90
        }
      ],
      accessibility: 'Wheelchair accessible',
      bookingRequired: false,
      averageVisitTime: 1.5
    },
    {
      id: '19',
      name: 'Empire State Building',
      type: 'Landmark',
      description: 'Art Deco skyscraper with observation decks offering panoramic city views.',
      rating: 4.4,
      estimatedCost: 44,
      duration: 2,
      coordinates: { lat: 40.7484, lng: -73.9857 },
      images: [
        'https://images.pexels.com/photos/64271/queen-of-liberty-statue-of-liberty-new-york-liberty-statue-64271.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:00 AM - 2:00 AM',
      bestTimeToVisit: 'Evening for city lights',
      tags: ['Landmark', 'Photography', 'Architecture'],
      nearbyTransport: [
        {
          id: 't19',
          name: '34th St-Herald Sq',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['B', 'D', 'F', 'M', 'N', 'Q', 'R', 'W'],
          cost: 2.90
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: true,
      averageVisitTime: 2
    }
  ],
  'London, UK': [
    {
      id: '20',
      name: 'Tower of London',
      type: 'Historical Site',
      description: 'Historic castle housing the Crown Jewels and centuries of royal history.',
      rating: 4.4,
      estimatedCost: 30,
      duration: 3,
      coordinates: { lat: 51.5081, lng: -0.0759 },
      images: [
        'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/427679/pexels-photo-427679.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '9:00 AM - 5:30 PM',
      bestTimeToVisit: 'Early morning to avoid crowds',
      tags: ['History', 'Architecture', 'Royal'],
      nearbyTransport: [
        {
          id: 't20',
          name: 'Tower Hill Station',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['Circle Line', 'District Line'],
          cost: 2.80
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: true,
      averageVisitTime: 3
    },
    {
      id: '21',
      name: 'Big Ben & Westminster',
      type: 'Landmark',
      description: 'Iconic clock tower and the Houses of Parliament, symbol of London.',
      rating: 4.5,
      estimatedCost: 0,
      duration: 1,
      coordinates: { lat: 51.4994, lng: -0.1245 },
      images: [
        'https://images.pexels.com/photos/427679/pexels-photo-427679.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours (exterior)',
      bestTimeToVisit: 'Evening when illuminated',
      tags: ['Landmark', 'Architecture', 'Photography'],
      nearbyTransport: [
        {
          id: 't21',
          name: 'Westminster Station',
          type: 'metro',
          distance: 100,
          walkingTime: 2,
          lines: ['Circle Line', 'District Line', 'Jubilee Line'],
          cost: 2.80
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 1
    },
    {
      id: '22',
      name: 'British Museum',
      type: 'Museum',
      description: 'World-renowned museum with artifacts from ancient civilizations worldwide.',
      rating: 4.6,
      estimatedCost: 0,
      duration: 4,
      coordinates: { lat: 51.5194, lng: -0.1270 },
      images: [
        'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/427679/pexels-photo-427679.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '10:00 AM - 5:00 PM',
      bestTimeToVisit: 'Weekday mornings',
      tags: ['Art', 'Culture', 'History'],
      nearbyTransport: [
        {
          id: 't22',
          name: 'Russell Square Station',
          type: 'metro',
          distance: 300,
          walkingTime: 4,
          lines: ['Piccadilly Line'],
          cost: 2.80
        }
      ],
      accessibility: 'Wheelchair accessible',
      bookingRequired: false,
      averageVisitTime: 4
    },
    {
      id: '23',
      name: 'London Eye',
      type: 'Landmark',
      description: 'Giant observation wheel offering panoramic views of London skyline.',
      rating: 4.2,
      estimatedCost: 32,
      duration: 1.5,
      coordinates: { lat: 51.5033, lng: -0.1196 },
      images: [
        'https://images.pexels.com/photos/427679/pexels-photo-427679.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '10:00 AM - 8:30 PM',
      bestTimeToVisit: 'Sunset for best views',
      tags: ['Landmark', 'Photography', 'Modern'],
      nearbyTransport: [
        {
          id: 't23',
          name: 'Waterloo Station',
          type: 'train',
          distance: 400,
          walkingTime: 5,
          lines: ['Multiple Lines'],
          cost: 2.80
        }
      ],
      accessibility: 'Wheelchair accessible',
      bookingRequired: true,
      averageVisitTime: 1.5
    },
    {
      id: '24',
      name: 'Hyde Park',
      type: 'Nature & Parks',
      description: 'Large royal park perfect for walking, boating, and outdoor activities.',
      rating: 4.3,
      estimatedCost: 0,
      duration: 2,
      coordinates: { lat: 51.5073, lng: -0.1657 },
      images: [
        'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/427679/pexels-photo-427679.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '5:00 AM - 12:00 AM',
      bestTimeToVisit: 'Morning or afternoon',
      tags: ['Nature', 'Recreation', 'Photography'],
      nearbyTransport: [
        {
          id: 't24',
          name: 'Hyde Park Corner',
          type: 'metro',
          distance: 100,
          walkingTime: 2,
          lines: ['Piccadilly Line'],
          cost: 2.80
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 2
    }
  ],
  'Rome, Italy': [
    {
      id: '25',
      name: 'Colosseum',
      type: 'Historical Site',
      description: 'Ancient Roman amphitheater and one of the most iconic landmarks in the world.',
      rating: 4.5,
      estimatedCost: 16,
      duration: 2.5,
      coordinates: { lat: 41.8902, lng: 12.4922 },
      images: [
        'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1797161/pexels-photo-1797161.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:30 AM - 7:00 PM',
      bestTimeToVisit: 'Early morning or late afternoon',
      tags: ['History', 'Architecture', 'Ancient'],
      nearbyTransport: [
        {
          id: 't25',
          name: 'Colosseo Metro',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['Line B'],
          cost: 1.50
        }
      ],
      accessibility: 'Partially accessible',
      bookingRequired: true,
      averageVisitTime: 2.5
    },
    {
      id: '26',
      name: 'Vatican City',
      type: 'Religious Site',
      description: 'Smallest country in the world, home to St. Peter\'s Basilica and the Sistine Chapel.',
      rating: 4.6,
      estimatedCost: 20,
      duration: 4,
      coordinates: { lat: 41.9029, lng: 12.4534 },
      images: [
        'https://images.pexels.com/photos/1797161/pexels-photo-1797161.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:00 AM - 6:00 PM',
      bestTimeToVisit: 'Early morning to avoid crowds',
      tags: ['Religious', 'Art', 'History'],
      nearbyTransport: [
        {
          id: 't26',
          name: 'Ottaviano Metro',
          type: 'metro',
          distance: 500,
          walkingTime: 7,
          lines: ['Line A'],
          cost: 1.50
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: true,
      averageVisitTime: 4
    },
    {
      id: '27',
      name: 'Trevi Fountain',
      type: 'Landmark',
      description: 'Baroque fountain famous for the tradition of throwing coins for good luck.',
      rating: 4.4,
      estimatedCost: 0,
      duration: 0.5,
      coordinates: { lat: 41.9009, lng: 12.4833 },
      images: [
        'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1797161/pexels-photo-1797161.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Early morning or late evening',
      tags: ['Landmark', 'Architecture', 'Photography'],
      nearbyTransport: [
        {
          id: 't27',
          name: 'Barberini Metro',
          type: 'metro',
          distance: 400,
          walkingTime: 5,
          lines: ['Line A'],
          cost: 1.50
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 0.5
    },
    {
      id: '28',
      name: 'Roman Forum',
      type: 'Historical Site',
      description: 'Ancient Roman ruins showcasing the heart of the Roman Empire.',
      rating: 4.3,
      estimatedCost: 16,
      duration: 2,
      coordinates: { lat: 41.8925, lng: 12.4853 },
      images: [
        'https://images.pexels.com/photos/1797161/pexels-photo-1797161.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:30 AM - 7:00 PM',
      bestTimeToVisit: 'Morning for better lighting',
      tags: ['History', 'Ancient', 'Architecture'],
      nearbyTransport: [
        {
          id: 't28',
          name: 'Colosseo Metro',
          type: 'metro',
          distance: 300,
          walkingTime: 4,
          lines: ['Line B'],
          cost: 1.50
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: true,
      averageVisitTime: 2
    }
  ],
  'Bali, Indonesia': [
    {
      id: '29',
      name: 'Tanah Lot Temple',
      type: 'Religious Site',
      description: 'Ancient Hindu temple perched on a rock formation in the sea.',
      rating: 4.3,
      estimatedCost: 5,
      duration: 2,
      coordinates: { lat: -8.6211, lng: 115.0868 },
      images: [
        'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '7:00 AM - 7:00 PM',
      bestTimeToVisit: 'Sunset for spectacular views',
      tags: ['Religious', 'Beach & Coastal', 'Photography'],
      nearbyTransport: [
        {
          id: 't29',
          name: 'Local Transport',
          type: 'bus',
          distance: 100,
          walkingTime: 2,
          lines: ['Tourist Bus'],
          cost: 2
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '30',
      name: 'Ubud Rice Terraces',
      type: 'Nature & Scenic',
      description: 'Stunning terraced rice fields showcasing traditional Balinese agriculture.',
      rating: 4.5,
      estimatedCost: 3,
      duration: 2,
      coordinates: { lat: -8.4395, lng: 115.2993 },
      images: [
        'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '6:00 AM - 6:00 PM',
      bestTimeToVisit: 'Early morning for best light',
      tags: ['Nature & Wildlife', 'Photography', 'Local Culture'],
      nearbyTransport: [
        {
          id: 't30',
          name: 'Ubud Center',
          type: 'bus',
          distance: 2000,
          walkingTime: 25,
          lines: ['Local Bus'],
          cost: 1
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '31',
      name: 'Uluwatu Temple',
      type: 'Religious Site',
      description: 'Clifftop temple with dramatic ocean views and traditional Kecak dance performances.',
      rating: 4.4,
      estimatedCost: 5,
      duration: 2.5,
      coordinates: { lat: -8.8290, lng: 115.0849 },
      images: [
        'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '9:00 AM - 6:00 PM',
      bestTimeToVisit: 'Sunset for Kecak dance',
      tags: ['Religious', 'Beach & Coastal', 'Culture'],
      nearbyTransport: [
        {
          id: 't31',
          name: 'Uluwatu Area',
          type: 'taxi',
          distance: 500,
          walkingTime: 7,
          lines: ['Taxi'],
          cost: 10
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 2.5
    },
    {
      id: '32',
      name: 'Seminyak Beach',
      type: 'Beach & Coastal',
      description: 'Trendy beach area with upscale resorts, beach clubs, and stunning sunsets.',
      rating: 4.2,
      estimatedCost: 0,
      duration: 3,
      coordinates: { lat: -8.6905, lng: 115.1668 },
      images: [
        'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Sunset for beach clubs',
      tags: ['Beach & Coastal', 'Nightlife', 'Recreation'],
      nearbyTransport: [
        {
          id: 't32',
          name: 'Seminyak Center',
          type: 'taxi',
          distance: 200,
          walkingTime: 3,
          lines: ['Taxi'],
          cost: 5
        }
      ],
      accessibility: 'Partially accessible',
      bookingRequired: false,
      averageVisitTime: 3
    }
  ],
  'Bangkok, Thailand': [
    {
      id: '33',
      name: 'Grand Palace',
      type: 'Historical Site',
      description: 'Ornate royal complex with stunning Thai architecture and the Emerald Buddha.',
      rating: 4.4,
      estimatedCost: 15,
      duration: 3,
      coordinates: { lat: 13.7500, lng: 100.4915 },
      images: [
        'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:30 AM - 3:30 PM',
      bestTimeToVisit: 'Early morning to avoid heat',
      tags: ['History', 'Architecture', 'Religious'],
      nearbyTransport: [
        {
          id: 't33',
          name: 'Saphan Taksin BTS',
          type: 'train',
          distance: 1000,
          walkingTime: 12,
          lines: ['BTS Silom Line'],
          cost: 1
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 3
    },
    {
      id: '34',
      name: 'Wat Pho Temple',
      type: 'Religious Site',
      description: 'Ancient temple famous for the giant reclining Buddha and traditional Thai massage.',
      rating: 4.5,
      estimatedCost: 3,
      duration: 2,
      coordinates: { lat: 13.7465, lng: 100.4927 },
      images: [
        'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:00 AM - 6:30 PM',
      bestTimeToVisit: 'Morning for peaceful atmosphere',
      tags: ['Religious', 'Culture', 'Traditional'],
      nearbyTransport: [
        {
          id: 't34',
          name: 'Tha Tien Pier',
          type: 'bus',
          distance: 200,
          walkingTime: 3,
          lines: ['River Boat'],
          cost: 0.5
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 2
    },
    {
      id: '35',
      name: 'Chatuchak Weekend Market',
      type: 'Shopping',
      description: 'Massive weekend market with thousands of stalls selling everything imaginable.',
      rating: 4.3,
      estimatedCost: 10,
      duration: 3,
      coordinates: { lat: 13.7998, lng: 100.5501 },
      images: [
        'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '9:00 AM - 6:00 PM (Weekends)',
      bestTimeToVisit: 'Early morning before crowds',
      tags: ['Shopping', 'Local Culture', 'Food & Cuisine'],
      nearbyTransport: [
        {
          id: 't35',
          name: 'Chatuchak Park MRT',
          type: 'metro',
          distance: 300,
          walkingTime: 4,
          lines: ['MRT Blue Line'],
          cost: 1.5
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 3
    },
    {
      id: '36',
      name: 'Floating Markets',
      type: 'Local Culture',
      description: 'Traditional markets on boats selling fresh produce and local delicacies.',
      rating: 4.1,
      estimatedCost: 20,
      duration: 4,
      coordinates: { lat: 13.5282, lng: 100.1133 },
      images: [
        'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '7:00 AM - 5:00 PM',
      bestTimeToVisit: 'Early morning for best experience',
      tags: ['Local Culture', 'Food & Cuisine', 'Traditional'],
      nearbyTransport: [
        {
          id: 't36',
          name: 'Tour Bus',
          type: 'bus',
          distance: 100,
          walkingTime: 2,
          lines: ['Tourist Bus'],
          cost: 15
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: true,
      averageVisitTime: 4
    }
  ],
  'Dubai, UAE': [
    {
      id: '37',
      name: 'Burj Khalifa',
      type: 'Landmark',
      description: 'World\'s tallest building with observation decks offering panoramic city views.',
      rating: 4.6,
      estimatedCost: 40,
      duration: 2,
      coordinates: { lat: 25.1972, lng: 55.2744 },
      images: [
        'https://images.pexels.com/photos/1519088/pexels-photo-1519088.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1519088/pexels-photo-1519088.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1519088/pexels-photo-1519088.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '8:30 AM - 11:00 PM',
      bestTimeToVisit: 'Sunset for best views',
      tags: ['Landmark', 'Modern', 'Photography'],
      nearbyTransport: [
        {
          id: 't37',
          name: 'Burj Khalifa/Dubai Mall Metro',
          type: 'metro',
          distance: 200,
          walkingTime: 3,
          lines: ['Red Line'],
          cost: 2
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: true,
      averageVisitTime: 2
    },
    {
      id: '38',
      name: 'Dubai Mall',
      type: 'Shopping',
      description: 'One of the world\'s largest shopping malls with aquarium and entertainment.',
      rating: 4.4,
      estimatedCost: 0,
      duration: 4,
      coordinates: { lat: 25.1975, lng: 55.2796 },
      images: [
        'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1470405/pexels-photo-1470405.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '10:00 AM - 12:00 AM',
      bestTimeToVisit: 'Afternoon to avoid morning rush',
      tags: ['Shopping', 'Entertainment', 'Modern'],
      nearbyTransport: [
        {
          id: 't38',
          name: 'Burj Khalifa/Dubai Mall Metro',
          type: 'metro',
          distance: 100,
          walkingTime: 2,
          lines: ['Red Line'],
          cost: 2
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 4
    },
    {
      id: '39',
      name: 'Palm Jumeirah',
      type: 'Beach & Coastal',
      description: 'Artificial island with luxury resorts, beaches, and the famous Atlantis hotel.',
      rating: 4.3,
      estimatedCost: 0,
      duration: 3,
      coordinates: { lat: 25.1124, lng: 55.1390 },
      images: [
        'https://images.pexels.com/photos/1470405/pexels-photo-1470405.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Evening for cooler weather',
      tags: ['Beach & Coastal', 'Modern', 'Recreation'],
      nearbyTransport: [
        {
          id: 't39',
          name: 'Palm Jumeirah Monorail',
          type: 'train',
          distance: 300,
          walkingTime: 4,
          lines: ['Palm Monorail'],
          cost: 5
        }
      ],
      accessibility: 'Fully accessible',
      bookingRequired: false,
      averageVisitTime: 3
    },
    {
      id: '40',
      name: 'Dubai Creek',
      type: 'Local Culture',
      description: 'Historic waterway with traditional dhow boats and gold/spice souks.',
      rating: 4.2,
      estimatedCost: 5,
      duration: 2,
      coordinates: { lat: 25.2697, lng: 55.3095 },
      images: [
        'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1470405/pexels-photo-1470405.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      openingHours: '24 hours',
      bestTimeToVisit: 'Evening for dhow cruise',
      tags: ['Local Culture', 'Traditional', 'Shopping'],
      nearbyTransport: [
        {
          id: 't40',
          name: 'Al Ghubaiba Metro',
          type: 'metro',
          distance: 400,
          walkingTime: 5,
          lines: ['Green Line'],
          cost: 2
        }
      ],
      accessibility: 'Limited accessibility',
      bookingRequired: false,
      averageVisitTime: 2
    }
  ]
};

const mockMeals: { [key: string]: Meal[] } = {
  'Paris, France': [
    {
      id: 'm1',
      name: 'Café de Flore',
      type: 'breakfast',
      cuisine: 'French',
      rating: 4.2,
      priceRange: '€€',
      estimatedCost: 25,
      location: { lat: 48.8542, lng: 2.3320 },
      images: ['https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['Croissants', 'Coffee', 'French Toast'],
      dietaryOptions: ['Vegetarian']
    },
    {
      id: 'm2',
      name: 'Le Comptoir du Relais',
      type: 'lunch',
      cuisine: 'French Bistro',
      rating: 4.4,
      priceRange: '€€€',
      estimatedCost: 45,
      location: { lat: 48.8506, lng: 2.3387 },
      images: ['https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['Coq au Vin', 'French Onion Soup', 'Wine Selection'],
      dietaryOptions: ['Vegetarian', 'Gluten-Free']
    },
    {
      id: 'm3',
      name: 'L\'Ami Jean',
      type: 'dinner',
      cuisine: 'French',
      rating: 4.6,
      priceRange: '€€€€',
      estimatedCost: 85,
      location: { lat: 48.8566, lng: 2.3059 },
      images: ['https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['Duck Confit', 'Foie Gras', 'French Wine'],
      dietaryOptions: ['Vegetarian']
    }
  ],
  'Tokyo, Japan': [
    {
      id: 'm4',
      name: 'Tsukiji Sushi',
      type: 'breakfast',
      cuisine: 'Japanese',
      rating: 4.5,
      priceRange: '¥¥¥',
      estimatedCost: 35,
      location: { lat: 35.6654, lng: 139.7707 },
      images: ['https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['Fresh Sushi', 'Sashimi', 'Green Tea'],
      dietaryOptions: ['Gluten-Free']
    },
    {
      id: 'm5',
      name: 'Ramen Yokocho',
      type: 'lunch',
      cuisine: 'Japanese',
      rating: 4.3,
      priceRange: '¥¥',
      estimatedCost: 15,
      location: { lat: 35.6598, lng: 139.7006 },
      images: ['https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['Tonkotsu Ramen', 'Gyoza', 'Beer'],
      dietaryOptions: ['Vegetarian']
    },
    {
      id: 'm6',
      name: 'Kaiseki Restaurant',
      type: 'dinner',
      cuisine: 'Japanese Fine Dining',
      rating: 4.7,
      priceRange: '¥¥¥¥',
      estimatedCost: 120,
      location: { lat: 35.6764, lng: 139.6993 },
      images: ['https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['Multi-course Kaiseki', 'Sake Pairing', 'Seasonal Ingredients'],
      dietaryOptions: ['Vegetarian', 'Gluten-Free']
    }
  ],
  'New York, USA': [
    {
      id: 'm7',
      name: 'Brooklyn Bagel Shop',
      type: 'breakfast',
      cuisine: 'American',
      rating: 4.2,
      priceRange: '$$',
      estimatedCost: 12,
      location: { lat: 40.7829, lng: -73.9654 },
      images: ['https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['Everything Bagels', 'Lox', 'Coffee'],
      dietaryOptions: ['Vegetarian']
    },
    {
      id: 'm8',
      name: 'Little Italy Pizzeria',
      type: 'lunch',
      cuisine: 'Italian-American',
      rating: 4.4,
      priceRange: '$$$',
      estimatedCost: 25,
      location: { lat: 40.7580, lng: -73.9855 },
      images: ['https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['NY Style Pizza', 'Pasta', 'Tiramisu'],
      dietaryOptions: ['Vegetarian', 'Gluten-Free']
    },
    {
      id: 'm9',
      name: 'Steakhouse NYC',
      type: 'dinner',
      cuisine: 'American Steakhouse',
      rating: 4.6,
      priceRange: '$$$$',
      estimatedCost: 85,
      location: { lat: 40.7484, lng: -73.9857 },
      images: ['https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800'],
      specialties: ['Prime Ribeye', 'Lobster', 'Wine Selection'],
      dietaryOptions: ['Gluten-Free']
    }
  ]
};

const mockAccommodations: { [key: string]: Accommodation[] } = {
  'Paris, France': [
    {
      id: 'h1',
      name: 'Hotel des Grands Boulevards',
      type: 'hotel',
      rating: 4.3,
      pricePerNight: 180,
      location: { lat: 48.8708, lng: 2.3430 },
      images: ['https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800'],
      amenities: ['WiFi', 'Restaurant', 'Bar', 'Concierge'],
      cancellationPolicy: 'Free cancellation until 24h before',
      checkIn: '3:00 PM',
      checkOut: '12:00 PM'
    }
  ]
};

const mockActivities: { [key: string]: Activity[] } = {
  'Paris, France': [
    {
      id: 'a1',
      name: 'Seine River Cruise',
      type: 'Sightseeing',
      description: 'Romantic boat cruise along the Seine with views of Paris landmarks.',
      duration: 1.5,
      cost: 15,
      timeSlot: 'evening',
      bookingRequired: true,
      location: { lat: 48.8566, lng: 2.3522 },
      images: ['https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=800']
    }
  ]
};

const visaRequirements: { [key: string]: VisaInfo } = {
  'Paris, France': {
    required: false,
    type: 'Tourist visa not required for US citizens (up to 90 days)',
    processingTime: 'N/A',
    cost: 0,
    requirements: [],
    validityPeriod: '90 days',
    applicationUrl: ''
  },
  'Tokyo, Japan': {
    required: true,
    type: 'Tourist Visa',
    processingTime: '5-7 business days',
    cost: 35,
    requirements: [
      'Valid passport (6+ months validity)',
      'Completed visa application form',
      'Recent passport photo',
      'Flight itinerary',
      'Hotel reservations',
      'Bank statements (3 months)',
      'Employment letter'
    ],
    validityPeriod: '90 days',
    applicationUrl: 'https://www.mofa.go.jp/j_info/visit/visa/'
  },
  'New York, USA': {
    required: false,
    type: 'ESTA authorization required for eligible countries',
    processingTime: 'Instant to 72 hours',
    cost: 21,
    requirements: [
      'Valid passport',
      'ESTA authorization',
      'Return ticket'
    ],
    validityPeriod: '90 days',
    applicationUrl: 'https://esta.cbp.dhs.gov/'
  },
  'London, UK': {
    required: false,
    type: 'Tourist visa not required for US citizens (up to 6 months)',
    processingTime: 'N/A',
    cost: 0,
    requirements: [],
    validityPeriod: '6 months',
    applicationUrl: ''
  },
  'Rome, Italy': {
    required: false,
    type: 'Tourist visa not required for US citizens (up to 90 days)',
    processingTime: 'N/A',
    cost: 0,
    requirements: [],
    validityPeriod: '90 days',
    applicationUrl: ''
  },
  'Bali, Indonesia': {
    required: false,
    type: 'Visa on arrival available for US citizens',
    processingTime: 'On arrival',
    cost: 35,
    requirements: [
      'Valid passport (6+ months validity)',
      'Return ticket',
      'Proof of accommodation'
    ],
    validityPeriod: '30 days',
    applicationUrl: ''
  },
  'Bangkok, Thailand': {
    required: false,
    type: 'Tourist visa not required for US citizens (up to 30 days)',
    processingTime: 'N/A',
    cost: 0,
    requirements: [],
    validityPeriod: '30 days',
    applicationUrl: ''
  },
  'Dubai, UAE': {
    required: false,
    type: 'Visa on arrival for US citizens',
    processingTime: 'On arrival',
    cost: 0,
    requirements: [
      'Valid passport (6+ months validity)',
      'Return ticket'
    ],
    validityPeriod: '30 days',
    applicationUrl: ''
  }
};

const emergencyContacts: { [key: string]: EmergencyContact[] } = {
  'Paris, France': [
    {
      type: 'Police',
      name: 'Police Nationale',
      number: '17',
      address: 'Various locations',
      available24h: true
    },
    {
      type: 'Medical',
      name: 'SAMU',
      number: '15',
      address: 'Emergency Medical Service',
      available24h: true
    },
    {
      type: 'Tourist Police',
      name: 'Tourist Assistance',
      number: '+33 1 53 71 53 71',
      address: '12 Rue de Castiglione, 75001 Paris',
      available24h: false
    }
  ]
};

// Route optimization using simplified TSP algorithm
function optimizeRoute(places: Place[]): Place[] {
  if (places.length <= 2) return places;
  
  // Simple nearest neighbor algorithm for demonstration
  const optimized = [places[0]];
  const remaining = places.slice(1);
  
  while (remaining.length > 0) {
    const current = optimized[optimized.length - 1];
    let nearest = remaining[0];
    let minDistance = calculateDistance(current.coordinates, nearest.coordinates);
    let nearestIndex = 0;
    
    for (let i = 1; i < remaining.length; i++) {
      const distance = calculateDistance(current.coordinates, remaining[i].coordinates);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = remaining[i];
        nearestIndex = i;
      }
    }
    
    optimized.push(nearest);
    remaining.splice(nearestIndex, 1);
  }
  
  return optimized;
}

function calculateDistance(coord1: { lat: number; lng: number }, coord2: { lat: number; lng: number }): number {
  const R = 6371; // Earth's radius in km
  const dLat = (coord2.lat - coord1.lat) * Math.PI / 180;
  const dLng = (coord2.lng - coord1.lng) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(coord1.lat * Math.PI / 180) * Math.cos(coord2.lat * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

function generateRouteSegments(places: Place[]): RouteSegment[] {
  const segments: RouteSegment[] = [];
  
  for (let i = 0; i < places.length - 1; i++) {
    const from = places[i];
    const to = places[i + 1];
    const distance = calculateDistance(from.coordinates, to.coordinates);
    
    segments.push({
      from: from.name,
      to: to.name,
      transportMode: distance > 2 ? 'metro' : 'walking',
      duration: distance > 2 ? Math.round(distance * 3) : Math.round(distance * 12),
      cost: distance > 2 ? 1.90 : 0,
      distance: distance,
      instructions: [
        `Head ${distance > 2 ? 'to nearest metro station' : 'on foot'} from ${from.name}`,
        `${distance > 2 ? 'Take metro to' : 'Walk to'} ${to.name}`
      ],
      stops: distance > 2 ? from.nearbyTransport : undefined
    });
  }
  
  return segments;
}

export const generateTripPlan = (formData: TripFormData): TripPlan => {
  const { destination, budget, days, interests, travelers, accommodationType, transportPreference } = formData;
  
  // Get places based on destination and interests
  const availablePlaces = mockPlaces[destination] || mockPlaces['Paris, France'];
  
  // Filter places based on user interests
  let filteredPlaces = availablePlaces;
  if (interests.length > 0) {
    filteredPlaces = availablePlaces.filter(place => 
      interests.some(interest => 
        place.tags.some(tag => {
          const interestKeywords = interest.toLowerCase().split(' & ');
          return interestKeywords.some(keyword => 
            tag.toLowerCase().includes(keyword) || 
            place.type.toLowerCase().includes(keyword) ||
            place.description.toLowerCase().includes(keyword)
          );
        })
      )
    );
  }
  
  // Ensure we have enough places for the trip
  if (filteredPlaces.length < days * 2) {
    // Add more places if filtered list is too small
    const remainingPlaces = availablePlaces.filter(place => !filteredPlaces.includes(place));
    filteredPlaces = [...filteredPlaces, ...remainingPlaces.slice(0, days * 3 - filteredPlaces.length)];
  }
  
  // Select and optimize places for the trip
  const placesNeeded = Math.min(days * 3, filteredPlaces.length); // 3 places per day max
  const selectedPlaces = optimizeRoute(filteredPlaces.slice(0, placesNeeded));
  
  // Generate itinerary
  const itinerary: DayItinerary[] = [];
  const placesPerDay = Math.max(2, Math.ceil(selectedPlaces.length / days));
  
  for (let day = 1; day <= days; day++) {
    const startIndex = (day - 1) * placesPerDay;
    const endIndex = Math.min(startIndex + placesPerDay, selectedPlaces.length);
    const dayPlaces = selectedPlaces.slice(startIndex, endIndex);
    
    // Ensure each day has at least one place
    if (dayPlaces.length === 0 && selectedPlaces.length > 0) {
      dayPlaces.push(selectedPlaces[day % selectedPlaces.length]);
    }
    
    const dayMeals = mockMeals[destination]?.slice(0, 3) || mockMeals['Paris, France'].slice(0, 3);
    const dayAccommodation = mockAccommodations[destination]?.[0];
    const dayActivities = mockActivities[destination]?.slice(0, 1) || [];
    
    const routeSegments = generateRouteSegments(dayPlaces);
    const totalDistance = routeSegments.reduce((sum, segment) => sum + segment.distance, 0);
    const totalTravelTime = routeSegments.reduce((sum, segment) => sum + segment.duration, 0) / 60;
    const totalTransportCost = routeSegments.reduce((sum, segment) => sum + segment.cost, 0);
    
    // Distribute places across time slots
    const morningPlaces = dayPlaces.slice(0, Math.ceil(dayPlaces.length / 3));
    const afternoonPlaces = dayPlaces.slice(Math.ceil(dayPlaces.length / 3), Math.ceil(dayPlaces.length * 2 / 3));
    const eveningPlaces = dayPlaces.slice(Math.ceil(dayPlaces.length * 2 / 3));
    
    const dayItinerary: DayItinerary = {
      day,
      date: formData.startDate ? 
        new Date(new Date(formData.startDate).getTime() + (day - 1) * 24 * 60 * 60 * 1000).toLocaleDateString() : 
        `Day ${day}`,
      places: dayPlaces,
      meals: dayMeals,
      accommodation: dayAccommodation,
      activities: dayActivities,
      totalCost: dayPlaces.reduce((sum, place) => sum + place.estimatedCost, 0) + 
                 dayMeals.reduce((sum, meal) => sum + meal.estimatedCost, 0) + 
                 (dayAccommodation?.pricePerNight || 0) + 
                 dayActivities.reduce((sum, activity) => sum + activity.cost, 0),
      totalDuration: dayPlaces.reduce((sum, place) => sum + place.duration, 0) + 
                     dayActivities.reduce((sum, activity) => sum + activity.duration, 0),
      route: {
        distance: totalDistance,
        travelTime: totalTravelTime,
        segments: routeSegments,
        totalTransportCost
      },
      schedule: {
        morning: morningPlaces,
        afternoon: afternoonPlaces,
        evening: [...eveningPlaces, ...dayActivities]
      }
    };
    
    itinerary.push(dayItinerary);
  }
  
  // Calculate totals
  const totalDistance = itinerary.reduce((sum, day) => sum + day.route.distance, 0);
  const totalTime = itinerary.reduce((sum, day) => sum + day.route.travelTime, 0);
  const estimatedCost = itinerary.reduce((sum, day) => sum + day.totalCost, 0);
  const totalTransportCost = itinerary.reduce((sum, day) => sum + day.route.totalTransportCost, 0);
  
  // Budget breakdown
  const accommodationCost = days * (mockAccommodations[destination]?.[0]?.pricePerNight || 100);
  const foodCost = days * 155; // Average daily food cost
  const activitiesCost = selectedPlaces.reduce((sum, place) => sum + place.estimatedCost, 0);
  const miscellaneousCost = budget * 0.1; // 10% for miscellaneous
  
  const tripPlan: TripPlan = {
    destination,
    days,
    budget,
    interests,
    places: selectedPlaces,
    itinerary,
    estimatedCost,
    totalDistance,
    totalTime,
    generatedAt: new Date(),
    visaInfo: visaRequirements[destination] || visaRequirements['Paris, France'],
    totalTransportCost,
    accommodations: mockAccommodations[destination] || [],
    emergencyContacts: emergencyContacts[destination] || emergencyContacts['Paris, France'],
    travelTips: [
      'Book accommodations in advance for better rates',
      'Learn basic local phrases',
      'Keep copies of important documents',
      'Check weather forecasts regularly',
      'Respect local customs and traditions'
    ],
    packingList: [
      'Passport and visa documents',
      'Travel insurance papers',
      'Comfortable walking shoes',
      'Weather-appropriate clothing',
      'Phone charger and adapter',
      'First aid kit',
      'Camera or smartphone',
      'Local currency and cards'
    ],
    budgetBreakdown: {
      accommodation: accommodationCost,
      food: foodCost,
      transport: totalTransportCost,
      activities: activitiesCost,
      miscellaneous: miscellaneousCost
    }
  };
  
  return tripPlan;
};