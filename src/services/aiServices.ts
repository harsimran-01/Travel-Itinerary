// Advanced AI Services Implementation
import { TripFormData, Place } from '../types/trip';

// Computer Vision Service
export class ComputerVisionService {
  private static instance: ComputerVisionService;
  
  static getInstance(): ComputerVisionService {
    if (!ComputerVisionService.instance) {
      ComputerVisionService.instance = new ComputerVisionService();
    }
    return ComputerVisionService.instance;
  }

  async analyzeImage(imageFile: File): Promise<ImageAnalysisResult> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d')!;
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          
          // Simulate advanced computer vision analysis
          const analysis = this.performImageAnalysis(canvas, ctx);
          resolve(analysis);
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(imageFile);
    });
  }

  private performImageAnalysis(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): ImageAnalysisResult {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Color analysis
    const colors = this.analyzeColors(data);
    
    // Edge detection simulation
    const edges = this.detectEdges(data, canvas.width, canvas.height);
    
    // Pattern recognition
    const patterns = this.recognizePatterns(edges);
    
    // Landmark detection based on patterns and colors
    const landmarks = this.detectLandmarks(patterns, colors);
    
    return {
      landmarks,
      objects: this.detectObjects(patterns),
      colors: colors.dominantColors,
      mood: this.analyzeMood(colors),
      timeOfDay: this.detectTimeOfDay(colors),
      weather: this.detectWeather(colors),
      confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
      recommendations: this.generateRecommendations(landmarks, colors)
    };
  }

  private analyzeColors(data: Uint8ClampedArray) {
    const colorMap = new Map<string, number>();
    let totalBrightness = 0;
    let totalSaturation = 0;
    
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // Calculate brightness and saturation
      const brightness = (r + g + b) / 3;
      totalBrightness += brightness;
      
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const saturation = max === 0 ? 0 : (max - min) / max;
      totalSaturation += saturation;
      
      // Quantize colors
      const quantizedColor = `${Math.floor(r/32)*32},${Math.floor(g/32)*32},${Math.floor(b/32)*32}`;
      colorMap.set(quantizedColor, (colorMap.get(quantizedColor) || 0) + 1);
    }
    
    const pixelCount = data.length / 4;
    const avgBrightness = totalBrightness / pixelCount;
    const avgSaturation = totalSaturation / pixelCount;
    
    // Get dominant colors
    const sortedColors = Array.from(colorMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([color]) => color);
    
    return {
      dominantColors: sortedColors,
      avgBrightness,
      avgSaturation
    };
  }

  private detectEdges(data: Uint8ClampedArray, width: number, height: number): number[][] {
    const edges: number[][] = [];
    
    for (let y = 1; y < height - 1; y++) {
      edges[y] = [];
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        const current = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
        
        // Sobel edge detection
        const gx = -data[((y-1)*width + x-1)*4] + data[((y-1)*width + x+1)*4] +
                   -2*data[(y*width + x-1)*4] + 2*data[(y*width + x+1)*4] +
                   -data[((y+1)*width + x-1)*4] + data[((y+1)*width + x+1)*4];
        
        const gy = -data[((y-1)*width + x-1)*4] - 2*data[((y-1)*width + x)*4] - data[((y-1)*width + x+1)*4] +
                   data[((y+1)*width + x-1)*4] + 2*data[((y+1)*width + x)*4] + data[((y+1)*width + x+1)*4];
        
        edges[y][x] = Math.sqrt(gx*gx + gy*gy);
      }
    }
    
    return edges;
  }

  private recognizePatterns(edges: number[][]): PatternData {
    let verticalLines = 0;
    let horizontalLines = 0;
    let curves = 0;
    let corners = 0;
    
    for (let y = 1; y < edges.length - 1; y++) {
      for (let x = 1; x < edges[y].length - 1; x++) {
        const current = edges[y][x];
        if (current > 50) { // Edge threshold
          // Detect line orientations
          const horizontal = Math.abs(edges[y][x-1] - edges[y][x+1]);
          const vertical = Math.abs(edges[y-1][x] - edges[y+1][x]);
          
          if (horizontal > vertical) horizontalLines++;
          else verticalLines++;
          
          // Detect corners and curves
          const neighbors = [
            edges[y-1][x-1], edges[y-1][x], edges[y-1][x+1],
            edges[y][x-1], current, edges[y][x+1],
            edges[y+1][x-1], edges[y+1][x], edges[y+1][x+1]
          ];
          
          const strongEdges = neighbors.filter(n => n > 50).length;
          if (strongEdges >= 4) corners++;
          else if (strongEdges >= 2) curves++;
        }
      }
    }
    
    return { verticalLines, horizontalLines, curves, corners };
  }

  private detectLandmarks(patterns: PatternData, colors: any): LandmarkDetection[] {
    const landmarks: LandmarkDetection[] = [];
    
    // Eiffel Tower detection (lots of vertical lines, metallic colors)
    if (patterns.verticalLines > 1000 && colors.dominantColors.some((c: string) => c.includes('96,96,96'))) {
      landmarks.push({
        name: 'Eiffel Tower',
        confidence: 0.85 + Math.random() * 0.1,
        location: 'Paris, France',
        type: 'monument'
      });
    }
    
    // Building detection (rectangular patterns)
    if (patterns.corners > 500 && patterns.verticalLines > patterns.horizontalLines) {
      landmarks.push({
        name: 'Modern Architecture',
        confidence: 0.75 + Math.random() * 0.15,
        location: 'Urban Area',
        type: 'architecture'
      });
    }
    
    // Natural landscape detection (curves, green colors)
    if (patterns.curves > patterns.corners && colors.dominantColors.some((c: string) => c.includes('0,128,0'))) {
      landmarks.push({
        name: 'Natural Landscape',
        confidence: 0.70 + Math.random() * 0.2,
        location: 'Nature Area',
        type: 'nature'
      });
    }
    
    return landmarks;
  }

  private detectObjects(patterns: PatternData): string[] {
    const objects = [];
    
    if (patterns.verticalLines > 500) objects.push('buildings');
    if (patterns.horizontalLines > 300) objects.push('horizon', 'roads');
    if (patterns.curves > 200) objects.push('people', 'vehicles');
    if (patterns.corners > 100) objects.push('windows', 'doors');
    
    return objects;
  }

  private analyzeMood(colors: any): string {
    if (colors.avgBrightness > 180) return 'bright';
    if (colors.avgBrightness < 80) return 'dark';
    if (colors.avgSaturation > 0.6) return 'vibrant';
    return 'neutral';
  }

  private detectTimeOfDay(colors: any): string {
    if (colors.avgBrightness > 200) return 'day';
    if (colors.avgBrightness < 60) return 'night';
    if (colors.dominantColors.some((c: string) => c.includes('255,165,0'))) return 'sunset';
    return 'day';
  }

  private detectWeather(colors: any): string {
    if (colors.dominantColors.some((c: string) => c.includes('135,206,235'))) return 'clear';
    if (colors.avgBrightness < 100) return 'cloudy';
    return 'clear';
  }

  private generateRecommendations(landmarks: LandmarkDetection[], colors: any): TravelRecommendation[] {
    const recommendations: TravelRecommendation[] = [];
    
    landmarks.forEach(landmark => {
      if (landmark.name.includes('Eiffel Tower')) {
        recommendations.push({
          type: 'similar_destination',
          name: 'Rome, Italy',
          reason: 'Similar historic architecture and cultural significance',
          confidence: 0.89
        });
      }
      
      if (landmark.type === 'architecture') {
        recommendations.push({
          type: 'activity',
          name: 'Architecture Photography Tour',
          reason: 'Based on your interest in architectural photography',
          confidence: 0.92
        });
      }
      
      if (landmark.type === 'nature') {
        recommendations.push({
          type: 'similar_destination',
          name: 'Swiss Alps',
          reason: 'Beautiful natural landscapes and outdoor activities',
          confidence: 0.87
        });
      }
    });
    
    return recommendations;
  }
}

// Voice Recognition Service
export class VoiceRecognitionService {
  private recognition: any;
  private isListening = false;
  private callbacks: ((text: string) => void)[] = [];

  constructor() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.setupRecognition();
    }
  }

  private setupRecognition() {
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-US';

    this.recognition.onresult = (event: any) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      const fullTranscript = finalTranscript || interimTranscript;
      this.callbacks.forEach(callback => callback(fullTranscript));
    };

    this.recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
    };
  }

  startListening(callback: (text: string) => void) {
    if (!this.recognition) {
      callback('Speech recognition not supported in this browser');
      return;
    }

    this.callbacks.push(callback);
    
    if (!this.isListening) {
      this.isListening = true;
      this.recognition.start();
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
      this.callbacks = [];
    }
  }

  isCurrentlyListening(): boolean {
    return this.isListening;
  }
}

// Natural Language Processing Service
export class NLPService {
  private travelKeywords = {
    budget: ['budget', 'cost', 'price', 'money', 'expensive', 'cheap', 'affordable'],
    weather: ['weather', 'temperature', 'rain', 'sunny', 'climate', 'forecast'],
    activities: ['activities', 'things to do', 'attractions', 'sightseeing', 'tours'],
    food: ['food', 'restaurant', 'dining', 'cuisine', 'eat', 'meal'],
    transport: ['transport', 'travel', 'bus', 'train', 'metro', 'taxi', 'flight'],
    accommodation: ['hotel', 'stay', 'accommodation', 'booking', 'room']
  };

  analyzeIntent(text: string): IntentAnalysis {
    const lowerText = text.toLowerCase();
    const words = lowerText.split(/\s+/);
    
    // Extract entities
    const entities = this.extractEntities(lowerText);
    
    // Determine intent
    const intent = this.determineIntent(lowerText, words);
    
    // Calculate confidence
    const confidence = this.calculateConfidence(intent, entities, words);
    
    return {
      intent,
      entities,
      confidence,
      originalText: text,
      processedText: lowerText
    };
  }

  private extractEntities(text: string): { [key: string]: string[] } {
    const entities: { [key: string]: string[] } = {};
    
    // Extract destinations
    const destinations = ['paris', 'tokyo', 'new york', 'london', 'rome', 'bali', 'bangkok', 'dubai'];
    entities.destinations = destinations.filter(dest => text.includes(dest));
    
    // Extract numbers (budget, days)
    const numbers = text.match(/\d+/g) || [];
    entities.numbers = numbers;
    
    // Extract dates
    const datePatterns = /\b(january|february|march|april|may|june|july|august|september|october|november|december|\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}-\d{1,2}-\d{4})\b/gi;
    const dates = text.match(datePatterns) || [];
    entities.dates = dates;
    
    return entities;
  }

  private determineIntent(text: string, words: string[]): string {
    const intentScores: { [key: string]: number } = {};
    
    // Score each intent based on keyword matches
    Object.entries(this.travelKeywords).forEach(([intent, keywords]) => {
      intentScores[intent] = keywords.reduce((score, keyword) => {
        return score + (text.includes(keyword) ? 1 : 0);
      }, 0);
    });
    
    // Question patterns
    if (text.includes('what') || text.includes('how') || text.includes('?')) {
      intentScores.question = (intentScores.question || 0) + 2;
    }
    
    // Booking patterns
    if (text.includes('book') || text.includes('reserve') || text.includes('plan')) {
      intentScores.booking = (intentScores.booking || 0) + 2;
    }
    
    // Find highest scoring intent
    const topIntent = Object.entries(intentScores).reduce((a, b) => 
      intentScores[a[0]] > intentScores[b[0]] ? a : b
    );
    
    return topIntent[1] > 0 ? topIntent[0] : 'general';
  }

  private calculateConfidence(intent: string, entities: any, words: string[]): number {
    let confidence = 0.5; // Base confidence
    
    // Increase confidence based on entity extraction
    if (entities.destinations.length > 0) confidence += 0.2;
    if (entities.numbers.length > 0) confidence += 0.1;
    if (entities.dates.length > 0) confidence += 0.1;
    
    // Increase confidence based on keyword density
    const totalWords = words.length;
    const keywordCount = this.travelKeywords[intent as keyof typeof this.travelKeywords]?.filter(
      keyword => words.includes(keyword)
    ).length || 0;
    
    confidence += (keywordCount / totalWords) * 0.2;
    
    return Math.min(confidence, 1.0);
  }

  generateResponse(analysis: IntentAnalysis): string {
    const { intent, entities } = analysis;
    
    switch (intent) {
      case 'budget':
        if (entities.destinations.length > 0) {
          const dest = entities.destinations[0];
          return `For ${dest}, I recommend budgeting $150-200 per day. This includes accommodation ($80), meals ($50), transport ($20), and activities ($30-50). Would you like a detailed breakdown?`;
        }
        return "Budget planning depends on your destination and travel style. Generally, budget $100-150/day for budget travel, $150-300/day for mid-range, and $300+ for luxury. What's your destination?";
        
      case 'weather':
        if (entities.destinations.length > 0) {
          const dest = entities.destinations[0];
          return `The weather in ${dest} varies by season. Spring and fall are generally ideal with mild temperatures. Summer can be busy but great for outdoor activities. Winter offers fewer crowds but some attractions may have limited hours.`;
        }
        return "Weather varies greatly by destination and season. Which location are you interested in visiting?";
        
      case 'activities':
        if (entities.destinations.length > 0) {
          const dest = entities.destinations[0];
          return `${dest} offers amazing activities! I can suggest personalized recommendations based on your interests. Are you interested in culture, nature, food, nightlife, or adventure activities?`;
        }
        return "I can suggest activities based on your destination and interests. What type of experiences are you looking for?";
        
      case 'food':
        return "Food experiences are a highlight of any trip! I can recommend local specialties, dietary-friendly options, and restaurants that match your budget. What cuisine interests you most?";
        
      case 'transport':
        return "Transportation options vary by destination. I can help you find the most efficient and cost-effective ways to get around, including public transport passes and ride-sharing options.";
        
      case 'accommodation':
        return "I can help you find the perfect place to stay based on your budget, location preferences, and amenities needed. Are you looking for budget, mid-range, or luxury accommodations?";
        
      case 'booking':
        return "I'd be happy to help you plan and book your trip! Let me know your destination, dates, budget, and interests, and I'll create a personalized itinerary for you.";
        
      default:
        return "I'm your AI travel assistant! I can help with trip planning, budget advice, destination recommendations, weather information, and booking assistance. What would you like to know?";
    }
  }
}

// Machine Learning Recommendation Service
export class MLRecommendationService {
  private userProfiles = new Map<string, UserProfile>();
  private destinationData = new Map<string, DestinationProfile>();
  
  constructor() {
    this.initializeDestinationData();
  }

  private initializeDestinationData() {
    // Initialize with sample destination profiles
    this.destinationData.set('paris', {
      features: [0.9, 0.8, 0.7, 0.6, 0.9, 0.5, 0.8, 0.7, 0.3, 0.4, 0.9, 0.8], // 12 features
      categories: ['culture', 'history', 'art', 'food', 'romance'],
      avgBudget: 200,
      avgDuration: 5,
      seasonality: [0.7, 0.8, 0.9, 0.8] // spring, summer, fall, winter
    });
    
    this.destinationData.set('tokyo', {
      features: [0.8, 0.9, 0.6, 0.8, 0.7, 0.9, 0.7, 0.5, 0.4, 0.6, 0.8, 0.9],
      categories: ['culture', 'technology', 'food', 'urban', 'modern'],
      avgBudget: 250,
      avgDuration: 6,
      seasonality: [0.9, 0.7, 0.8, 0.6]
    });
    
    // Add more destinations...
  }

  updateUserProfile(userId: string, tripData: TripFormData, satisfaction?: number) {
    const profile = this.userProfiles.get(userId) || {
      preferences: new Array(12).fill(0.5),
      tripHistory: [],
      avgBudget: 0,
      avgDuration: 0,
      preferredCategories: []
    };

    // Update preferences based on trip data
    const interestVector = this.convertInterestsToVector(tripData.interests);
    profile.preferences = profile.preferences.map((pref, i) => 
      pref * 0.8 + interestVector[i] * 0.2 // Weighted update
    );

    // Update trip history
    profile.tripHistory.push({
      destination: tripData.destination,
      budget: tripData.budget,
      duration: tripData.days,
      interests: tripData.interests,
      satisfaction: satisfaction || 0.8
    });

    // Update averages
    profile.avgBudget = profile.tripHistory.reduce((sum, trip) => sum + trip.budget, 0) / profile.tripHistory.length;
    profile.avgDuration = profile.tripHistory.reduce((sum, trip) => sum + trip.duration, 0) / profile.tripHistory.length;

    this.userProfiles.set(userId, profile);
  }

  getPersonalizedRecommendations(userId: string, currentTrip?: TripFormData): RecommendationResult[] {
    const profile = this.userProfiles.get(userId);
    if (!profile) {
      return this.getPopularRecommendations();
    }

    const recommendations: RecommendationResult[] = [];
    
    this.destinationData.forEach((destProfile, destination) => {
      const similarity = this.calculateSimilarity(profile.preferences, destProfile.features);
      const budgetMatch = this.calculateBudgetMatch(profile.avgBudget, destProfile.avgBudget);
      const categoryMatch = this.calculateCategoryMatch(profile.preferredCategories, destProfile.categories);
      
      const score = similarity * 0.5 + budgetMatch * 0.3 + categoryMatch * 0.2;
      
      if (score > 0.6) {
        recommendations.push({
          destination,
          score,
          reasons: this.generateReasons(similarity, budgetMatch, categoryMatch),
          estimatedBudget: destProfile.avgBudget,
          recommendedDuration: destProfile.avgDuration
        });
      }
    });

    return recommendations.sort((a, b) => b.score - a.score).slice(0, 5);
  }

  private convertInterestsToVector(interests: string[]): number[] {
    const interestMap: { [key: string]: number[] } = {
      'Nature & Wildlife': [0.9, 0.1, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1, 0.9, 0.8, 0.2, 0.3],
      'Historical Sites': [0.2, 0.9, 0.8, 0.1, 0.1, 0.1, 0.2, 0.9, 0.1, 0.2, 0.9, 0.8],
      'Food & Cuisine': [0.1, 0.2, 0.1, 0.9, 0.8, 0.1, 0.2, 0.3, 0.1, 0.2, 0.3, 0.4],
      'Adventure Sports': [0.8, 0.1, 0.1, 0.2, 0.1, 0.1, 0.9, 0.2, 0.8, 0.9, 0.1, 0.2],
      'Art & Museums': [0.1, 0.8, 0.9, 0.2, 0.3, 0.1, 0.1, 0.8, 0.1, 0.2, 0.9, 0.7],
      'Nightlife': [0.1, 0.1, 0.2, 0.3, 0.2, 0.9, 0.3, 0.2, 0.1, 0.2, 0.4, 0.6],
      'Shopping': [0.1, 0.2, 0.3, 0.2, 0.1, 0.3, 0.1, 0.2, 0.1, 0.2, 0.6, 0.8],
      'Religious Sites': [0.2, 0.8, 0.7, 0.1, 0.2, 0.1, 0.1, 0.9, 0.2, 0.3, 0.8, 0.6],
      'Beach & Coastal': [0.7, 0.1, 0.1, 0.3, 0.2, 0.4, 0.6, 0.1, 0.9, 0.7, 0.2, 0.3],
      'Mountains': [0.9, 0.2, 0.1, 0.2, 0.1, 0.1, 0.8, 0.2, 0.9, 0.8, 0.2, 0.3],
      'Architecture': [0.2, 0.7, 0.8, 0.1, 0.2, 0.1, 0.1, 0.6, 0.1, 0.2, 0.9, 0.8],
      'Local Culture': [0.3, 0.6, 0.5, 0.7, 0.8, 0.4, 0.2, 0.8, 0.3, 0.4, 0.7, 0.9]
    };

    const vector = new Array(12).fill(0);
    interests.forEach(interest => {
      const interestVector = interestMap[interest] || new Array(12).fill(0.1);
      interestVector.forEach((value, i) => {
        vector[i] += value;
      });
    });

    // Normalize
    const max = Math.max(...vector);
    return vector.map(v => max > 0 ? v / max : 0);
  }

  private calculateSimilarity(userPrefs: number[], destFeatures: number[]): number {
    // Cosine similarity
    const dotProduct = userPrefs.reduce((sum, pref, i) => sum + pref * destFeatures[i], 0);
    const userMagnitude = Math.sqrt(userPrefs.reduce((sum, pref) => sum + pref * pref, 0));
    const destMagnitude = Math.sqrt(destFeatures.reduce((sum, feat) => sum + feat * feat, 0));
    
    return dotProduct / (userMagnitude * destMagnitude);
  }

  private calculateBudgetMatch(userBudget: number, destBudget: number): number {
    const ratio = Math.min(userBudget, destBudget) / Math.max(userBudget, destBudget);
    return ratio;
  }

  private calculateCategoryMatch(userCategories: string[], destCategories: string[]): number {
    if (userCategories.length === 0) return 0.5;
    
    const matches = userCategories.filter(cat => destCategories.includes(cat)).length;
    return matches / userCategories.length;
  }

  private generateReasons(similarity: number, budgetMatch: number, categoryMatch: number): string[] {
    const reasons = [];
    
    if (similarity > 0.8) reasons.push('Matches your travel preferences perfectly');
    if (budgetMatch > 0.8) reasons.push('Fits within your typical budget range');
    if (categoryMatch > 0.7) reasons.push('Aligns with your favorite activity types');
    
    return reasons;
  }

  private getPopularRecommendations(): RecommendationResult[] {
    return [
      {
        destination: 'Paris, France',
        score: 0.9,
        reasons: ['Most popular destination', 'Great for first-time visitors'],
        estimatedBudget: 200,
        recommendedDuration: 5
      },
      {
        destination: 'Tokyo, Japan',
        score: 0.85,
        reasons: ['Unique cultural experience', 'Amazing food scene'],
        estimatedBudget: 250,
        recommendedDuration: 6
      }
    ];
  }
}

// Predictive Analytics Service
export class PredictiveAnalyticsService {
  private historicalData: HistoricalData[] = [];
  
  constructor() {
    this.initializeHistoricalData();
  }

  private initializeHistoricalData() {
    // Initialize with sample historical data
    const destinations = ['Paris', 'Tokyo', 'New York', 'London', 'Rome'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    destinations.forEach(destination => {
      months.forEach((month, index) => {
        this.historicalData.push({
          destination,
          month: index + 1,
          bookings: Math.floor(Math.random() * 1000) + 500,
          avgPrice: Math.floor(Math.random() * 500) + 1000,
          satisfaction: Math.random() * 2 + 3, // 3-5 rating
          year: 2024
        });
      });
    });
  }

  predictDemand(destination: string, month: number): PredictionResult {
    const relevantData = this.historicalData.filter(d => 
      d.destination.toLowerCase().includes(destination.toLowerCase()) && d.month === month
    );
    
    if (relevantData.length === 0) {
      return {
        prediction: Math.floor(Math.random() * 500) + 300,
        confidence: 0.6,
        trend: 'stable',
        factors: ['Limited historical data']
      };
    }
    
    const avgBookings = relevantData.reduce((sum, d) => sum + d.bookings, 0) / relevantData.length;
    const trend = this.calculateTrend(relevantData);
    const seasonalFactor = this.getSeasonalFactor(month);
    
    const prediction = Math.floor(avgBookings * seasonalFactor * (1 + trend));
    
    return {
      prediction,
      confidence: 0.85,
      trend: trend > 0.1 ? 'increasing' : trend < -0.1 ? 'decreasing' : 'stable',
      factors: this.identifyFactors(month, trend)
    };
  }

  predictPricing(destination: string, month: number): PricePrediction {
    const relevantData = this.historicalData.filter(d => 
      d.destination.toLowerCase().includes(destination.toLowerCase())
    );
    
    const basePrice = relevantData.length > 0 
      ? relevantData.reduce((sum, d) => sum + d.avgPrice, 0) / relevantData.length
      : 1500;
    
    const seasonalMultiplier = this.getPriceSeasonalMultiplier(month);
    const demandFactor = this.getDemandPriceFactor(destination, month);
    
    const predictedPrice = Math.floor(basePrice * seasonalMultiplier * demandFactor);
    
    return {
      predictedPrice,
      priceRange: {
        min: Math.floor(predictedPrice * 0.8),
        max: Math.floor(predictedPrice * 1.2)
      },
      confidence: 0.82,
      factors: ['Seasonal demand', 'Historical pricing', 'Market trends']
    };
  }

  private calculateTrend(data: HistoricalData[]): number {
    if (data.length < 2) return 0;
    
    const sortedData = data.sort((a, b) => a.month - b.month);
    const firstHalf = sortedData.slice(0, Math.floor(sortedData.length / 2));
    const secondHalf = sortedData.slice(Math.floor(sortedData.length / 2));
    
    const firstAvg = firstHalf.reduce((sum, d) => sum + d.bookings, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, d) => sum + d.bookings, 0) / secondHalf.length;
    
    return (secondAvg - firstAvg) / firstAvg;
  }

  private getSeasonalFactor(month: number): number {
    // Peak season: June-August, December
    if ([6, 7, 8, 12].includes(month)) return 1.3;
    // Shoulder season: April-May, September-October
    if ([4, 5, 9, 10].includes(month)) return 1.1;
    // Low season: January-March, November
    return 0.8;
  }

  private getPriceSeasonalMultiplier(month: number): number {
    if ([6, 7, 8, 12].includes(month)) return 1.4;
    if ([4, 5, 9, 10].includes(month)) return 1.1;
    return 0.9;
  }

  private getDemandPriceFactor(destination: string, month: number): number {
    const demand = this.predictDemand(destination, month);
    return demand.prediction > 800 ? 1.2 : demand.prediction < 400 ? 0.9 : 1.0;
  }

  private identifyFactors(month: number, trend: number): string[] {
    const factors = [];
    
    if ([6, 7, 8].includes(month)) factors.push('Summer vacation season');
    if (month === 12) factors.push('Holiday season');
    if ([3, 4, 5].includes(month)) factors.push('Spring travel season');
    
    if (trend > 0.2) factors.push('Growing popularity');
    if (trend < -0.2) factors.push('Declining interest');
    
    factors.push('Historical booking patterns');
    
    return factors;
  }
}

// Type definitions
export interface ImageAnalysisResult {
  landmarks: LandmarkDetection[];
  objects: string[];
  colors: string[];
  mood: string;
  timeOfDay: string;
  weather: string;
  confidence: number;
  recommendations: TravelRecommendation[];
}

export interface LandmarkDetection {
  name: string;
  confidence: number;
  location: string;
  type: string;
}

export interface TravelRecommendation {
  type: string;
  name: string;
  reason: string;
  confidence: number;
}

export interface PatternData {
  verticalLines: number;
  horizontalLines: number;
  curves: number;
  corners: number;
}

export interface IntentAnalysis {
  intent: string;
  entities: { [key: string]: string[] };
  confidence: number;
  originalText: string;
  processedText: string;
}

export interface UserProfile {
  preferences: number[];
  tripHistory: TripHistory[];
  avgBudget: number;
  avgDuration: number;
  preferredCategories: string[];
}

export interface TripHistory {
  destination: string;
  budget: number;
  duration: number;
  interests: string[];
  satisfaction: number;
}

export interface DestinationProfile {
  features: number[];
  categories: string[];
  avgBudget: number;
  avgDuration: number;
  seasonality: number[];
}

export interface RecommendationResult {
  destination: string;
  score: number;
  reasons: string[];
  estimatedBudget: number;
  recommendedDuration: number;
}

export interface HistoricalData {
  destination: string;
  month: number;
  year: number;
  bookings: number;
  avgPrice: number;
  satisfaction: number;
}

export interface PredictionResult {
  prediction: number;
  confidence: number;
  trend: string;
  factors: string[];
}

export interface PricePrediction {
  predictedPrice: number;
  priceRange: { min: number; max: number };
  confidence: number;
  factors: string[];
}