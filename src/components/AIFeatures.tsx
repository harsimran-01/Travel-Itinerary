import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Mic, 
  MessageCircle, 
  Brain, 
  Upload, 
  Send, 
  Loader2, 
  CheckCircle, 
  AlertCircle,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Sparkles,
  Zap,
  Target,
  TrendingUp,
  MapPin,
  Star,
  DollarSign,
  Calendar,
  Users,
  Activity,
  Globe,
  Clock,
  Award,
  RefreshCw
} from 'lucide-react';
import { 
  ComputerVisionService, 
  VoiceRecognitionService, 
  NLPService, 
  MLRecommendationService,
  PredictiveAnalyticsService 
} from '../services/aiServices';

interface AIFeaturesProps {}

const AIFeatures: React.FC<AIFeaturesProps> = () => {
  const [activeTab, setActiveTab] = useState('image');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<Array<{role: string, content: string, timestamp: Date}>>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI travel assistant. I can help you with destination recommendations, budget planning, weather information, and much more. What would you like to know?',
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceResults, setVoiceResults] = useState<any>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [predictionData, setPredictionData] = useState<any>(null);
  const [isLoadingPredictions, setIsLoadingPredictions] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Initialize AI services
  const [cvService] = useState(() => ComputerVisionService.getInstance());
  const [voiceService] = useState(() => new VoiceRecognitionService());
  const [nlpService] = useState(() => new NLPService());
  const [mlService] = useState(() => new MLRecommendationService());
  const [predictiveService] = useState(() => new PredictiveAnalyticsService());

  const tabs = [
    { id: 'image', label: 'AI Image Recognition', icon: Camera, color: 'from-blue-500 to-cyan-500' },
    { id: 'voice', label: 'Voice Assistant', icon: Mic, color: 'from-purple-500 to-pink-500' },
    { id: 'chat', label: 'Smart Chat Bot', icon: MessageCircle, color: 'from-green-500 to-emerald-500' },
    { id: 'predictions', label: 'AI Predictions', icon: Brain, color: 'from-orange-500 to-red-500' }
  ];

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Load predictions on tab change
  useEffect(() => {
    if (activeTab === 'predictions' && !predictionData) {
      loadPredictions();
    }
  }, [activeTab]);

  const loadPredictions = async () => {
    setIsLoadingPredictions(true);
    try {
      const destinations = ['Paris', 'Tokyo', 'New York', 'London', 'Rome'];
      const currentMonth = new Date().getMonth() + 1;
      
      const predictions = await Promise.all(
        destinations.map(async (dest) => {
          const demand = predictiveService.predictDemand(dest, currentMonth);
          const pricing = predictiveService.predictPricing(dest, currentMonth);
          return { destination: dest, demand, pricing };
        })
      );
      
      // Get ML recommendations
      const recommendations = mlService.getPersonalizedRecommendations('demo-user');
      
      setPredictionData({
        predictions,
        recommendations,
        trends: {
          emerging: [
            { name: 'Portugal', growth: 145.3, reason: 'Affordable European alternative' },
            { name: 'South Korea', growth: 132.7, reason: 'K-culture boom' },
            { name: 'Dubai', growth: 98.4, reason: 'Luxury travel hub' }
          ],
          seasonal: {
            current: 'Spring',
            preference: 35,
            activities: ['Sightseeing', 'Photography', 'Festivals']
          }
        }
      });
    } catch (error) {
      console.error('Failed to load predictions:', error);
    } finally {
      setIsLoadingPredictions(false);
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setResults(null);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    try {
      const analysisResult = await cvService.analyzeImage(file);
      setResults(analysisResult);
    } catch (error) {
      console.error('Image analysis failed:', error);
      setResults({
        error: 'Failed to analyze image. Please try again.',
        landmarks: [],
        recommendations: []
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      voiceService.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      setVoiceResults(null);
      
      voiceService.startListening((transcript) => {
        if (transcript.trim()) {
          // Process with NLP
          const analysis = nlpService.analyzeIntent(transcript);
          const response = nlpService.generateResponse(analysis);
          
          setVoiceResults({
            transcript,
            analysis,
            response
          });
          
          setIsListening(false);
        }
      });
    }
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = {
      role: 'user',
      content: chatInput,
      timestamp: new Date()
    };
    
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');

    // Process with NLP
    setTimeout(() => {
      const analysis = nlpService.analyzeIntent(chatInput);
      const response = nlpService.generateResponse(analysis);
      
      const aiResponse = {
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      
      setChatMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const renderImageRecognition = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div 
          className="border-2 border-dashed border-gray-300 rounded-2xl p-12 hover:border-blue-500 transition-colors cursor-pointer bg-gradient-to-br from-blue-50 to-cyan-50"
          onClick={() => fileInputRef.current?.click()}
        >
          {imagePreview ? (
            <div className="space-y-4">
              <img 
                src={imagePreview} 
                alt="Preview" 
                className="max-w-full max-h-64 mx-auto rounded-lg shadow-lg"
              />
              <p className="text-blue-600 font-medium">Click to upload a different image</p>
            </div>
          ) : (
            <>
              <Upload className="w-16 h-16 mx-auto text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Travel Photo</h3>
              <p className="text-gray-600 mb-4">AI will analyze your image and suggest destinations</p>
              <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  Landmark Detection
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Smart Recommendations
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles className="h-4 w-4" />
                  AI Analysis
                </span>
              </div>
            </>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>

      {isProcessing && (
        <div className="text-center py-12 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-500" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">Analyzing Image with AI</h3>
          <p className="text-gray-600">Processing visual patterns, detecting landmarks, and generating recommendations...</p>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm text-blue-600">
            <span className="flex items-center gap-1">
              <Zap className="h-4 w-4" />
              Computer Vision
            </span>
            <span className="flex items-center gap-1">
              <Brain className="h-4 w-4" />
              Pattern Recognition
            </span>
            <span className="flex items-center gap-1">
              <Target className="h-4 w-4" />
              Smart Analysis
            </span>
          </div>
        </div>
      )}

      {results && !isProcessing && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Landmarks Detected */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Detected Landmarks
            </h3>
            {results.landmarks && results.landmarks.length > 0 ? (
              <div className="space-y-3">
                {results.landmarks.map((landmark: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">{landmark.name}</div>
                      <div className="text-sm text-gray-600">{landmark.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-blue-600">
                        {Math.round(landmark.confidence * 100)}%
                      </div>
                      <div className="text-xs text-gray-500">confidence</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No specific landmarks detected</p>
                <p className="text-sm">Try uploading an image with famous landmarks</p>
              </div>
            )}
          </div>

          {/* AI Recommendations */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              AI Recommendations
            </h3>
            {results.recommendations && results.recommendations.length > 0 ? (
              <div className="space-y-3">
                {results.recommendations.map((rec: any, index: number) => (
                  <div key={index} className="p-3 bg-purple-50 rounded-lg">
                    <div className="font-semibold text-gray-900">{rec.name}</div>
                    <div className="text-sm text-gray-600 mb-2">{rec.reason}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-purple-600 font-medium">{rec.type}</span>
                      <span className="text-xs text-gray-500">
                        {Math.round(rec.confidence * 100)}% match
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Sparkles className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Upload an image to get personalized recommendations</p>
              </div>
            )}
          </div>

          {/* Image Analysis Details */}
          <div className="md:col-span-2 bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Brain className="h-5 w-5 text-green-600" />
              AI Analysis Details
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Mood</div>
                <div className="font-semibold text-gray-900 capitalize">{results.mood || 'Neutral'}</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Time of Day</div>
                <div className="font-semibold text-gray-900 capitalize">{results.timeOfDay || 'Day'}</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Weather</div>
                <div className="font-semibold text-gray-900 capitalize">{results.weather || 'Clear'}</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Confidence</div>
                <div className="font-semibold text-green-600">
                  {Math.round((results.confidence || 0.8) * 100)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderVoiceAssistant = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mb-8">
          <button
            onClick={handleVoiceToggle}
            className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
              isListening 
                ? 'bg-gradient-to-r from-red-500 to-pink-500 animate-pulse scale-110' 
                : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105'
            } text-white`}
          >
            <Mic className="w-12 h-12" />
          </button>
          <div className="mt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {isListening ? 'Listening...' : 'Voice Travel Assistant'}
            </h3>
            <p className="text-gray-600">
              {isListening 
                ? 'Speak now - I\'m listening to your travel questions' 
                : 'Click the microphone and ask me anything about travel'
              }
            </p>
          </div>
        </div>

        {/* Voice Status Indicator */}
        {isListening && (
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-2 h-8 bg-purple-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-12 bg-pink-500 rounded-full animate-pulse delay-75"></div>
            <div className="w-2 h-6 bg-purple-500 rounded-full animate-pulse delay-150"></div>
            <div className="w-2 h-10 bg-pink-500 rounded-full animate-pulse delay-300"></div>
            <div className="w-2 h-4 bg-purple-500 rounded-full animate-pulse delay-500"></div>
          </div>
        )}

        {/* Quick Voice Commands */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h4 className="font-semibold text-purple-900 mb-2">Try asking:</h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>"What's the weather like in Paris?"</li>
              <li>"Recommend budget destinations"</li>
              <li>"Best time to visit Japan?"</li>
              <li>"Plan a 5-day Europe trip"</li>
            </ul>
          </div>
          <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
            <h4 className="font-semibold text-pink-900 mb-2">I can help with:</h4>
            <ul className="text-sm text-pink-700 space-y-1">
              <li>Destination recommendations</li>
              <li>Budget planning advice</li>
              <li>Weather information</li>
              <li>Activity suggestions</li>
            </ul>
          </div>
        </div>
      </div>

      {voiceResults && (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Volume2 className="h-5 w-5 text-purple-600" />
            Voice Analysis Results
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <label className="text-sm font-medium text-gray-500 block mb-1">What you said:</label>
              <p className="text-gray-800 font-medium">"{voiceResults.transcript}"</p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <label className="text-sm font-medium text-blue-600 block mb-1">AI Understanding:</label>
              <div className="text-sm text-blue-800">
                <div>Intent: <span className="font-semibold capitalize">{voiceResults.analysis?.intent}</span></div>
                <div>Confidence: <span className="font-semibold">{Math.round((voiceResults.analysis?.confidence || 0) * 100)}%</span></div>
              </div>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <label className="text-sm font-medium text-green-600 block mb-1">AI Response:</label>
              <p className="text-green-800">{voiceResults.response}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderChatBot = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-lg h-96 flex flex-col border border-gray-200">
        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-green-600" />
            AI Travel Assistant
            <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Online</span>
          </h3>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {chatMessages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="flex items-start gap-2 max-w-xs lg:max-w-md">
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Brain className="h-4 w-4 text-white" />
                  </div>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <div className={`text-xs mt-1 ${
                    message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                {message.role === 'user' && (
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
        
        <form onSubmit={handleChatSubmit} className="p-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about destinations, budget, weather, activities..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
            <button
              type="submit"
              disabled={!chatInput.trim()}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Quick Chat Suggestions */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <h4 className="font-semibold text-green-900 mb-3">Popular Questions</h4>
          <div className="space-y-2">
            {[
              "What's the best time to visit Europe?",
              "Recommend budget-friendly destinations",
              "Plan a 7-day Japan itinerary",
              "What's the weather like in Bali?"
            ].map((question, index) => (
              <button
                key={index}
                onClick={() => setChatInput(question)}
                className="w-full text-left text-sm text-green-700 hover:text-green-900 hover:bg-green-100 p-2 rounded transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
          <h4 className="font-semibold text-emerald-900 mb-3">AI Capabilities</h4>
          <ul className="text-sm text-emerald-700 space-y-2">
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Destination recommendations
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Budget planning assistance
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Weather forecasting
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Activity suggestions
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderPredictions = () => (
    <div className="space-y-6">
      {isLoadingPredictions ? (
        <div className="text-center py-12 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-orange-500" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">Loading AI Predictions</h3>
          <p className="text-gray-600">Analyzing travel data and generating insights...</p>
        </div>
      ) : (
        <>
          {/* Real-time Predictions */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Target className="h-5 w-5 text-orange-600" />
              Real-time AI Predictions
              <button 
                onClick={loadPredictions}
                className="ml-auto p-2 text-orange-600 hover:bg-orange-100 rounded-lg transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </h3>
            
            {predictionData?.predictions && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {predictionData.predictions.map((pred: any, index: number) => (
                  <div key={index} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      {pred.destination}
                    </h4>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">Demand Forecast</span>
                          <span className="text-xs font-semibold text-blue-600">
                            {Math.round(pred.demand.confidence * 100)}% confident
                          </span>
                        </div>
                        <div className="text-lg font-bold text-blue-600">
                          {pred.demand.prediction?.toLocaleString()} bookings
                        </div>
                        <div className="text-xs text-gray-500 capitalize">
                          Trend: {pred.demand.trend}
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">Price Forecast</span>
                          <span className="text-xs font-semibold text-green-600">
                            {Math.round(pred.pricing.confidence * 100)}% confident
                          </span>
                        </div>
                        <div className="text-lg font-bold text-green-600">
                          ${pred.pricing.predictedPrice}
                        </div>
                        <div className="text-xs text-gray-500">
                          Range: ${pred.pricing.priceRange.min} - ${pred.pricing.priceRange.max}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ML Recommendations */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              Personalized ML Recommendations
            </h3>
            
            {predictionData?.recommendations && predictionData.recommendations.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {predictionData.recommendations.map((rec: any, index: number) => (
                  <div key={index} className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-bold text-purple-900 mb-2">{rec.destination}</h4>
                    <div className="text-sm text-purple-700 mb-3">
                      Match Score: <span className="font-semibold">{Math.round(rec.score * 100)}%</span>
                    </div>
                    <div className="space-y-1">
                      {rec.reasons.map((reason: string, i: number) => (
                        <div key={i} className="text-xs text-purple-600 flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          {reason}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="text-gray-600">Est. Budget: ${rec.estimatedBudget}</span>
                      <span className="text-gray-600">{rec.recommendedDuration} days</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Brain className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Sign in to get personalized ML recommendations</p>
              </div>
            )}
          </div>

          {/* Trending Destinations */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Trending Destinations
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              {predictionData?.trends.emerging.map((trend: any, index: number) => (
                <div key={index} className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-bold text-green-900 mb-2">{trend.name}</h4>
                  <div className="text-2xl font-bold text-green-600 mb-2">+{trend.growth}%</div>
                  <p className="text-sm text-green-700">{trend.reason}</p>
                  <div className="mt-3 w-full bg-green-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(trend.growth, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-3">
          <Brain className="h-10 w-10 text-blue-600" />
          AI-Powered Travel Features
        </h1>
        <p className="text-xl text-gray-600">Experience the future of travel planning with advanced AI technology</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center mb-8 bg-white rounded-2xl shadow-lg p-2 border border-gray-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 rounded-xl transition-all duration-300 font-semibold ${
                activeTab === tab.id
                  ? `bg-gradient-to-r ${tab.color} text-white shadow-lg transform scale-105`
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="min-h-96">
        {activeTab === 'image' && renderImageRecognition()}
        {activeTab === 'voice' && renderVoiceAssistant()}
        {activeTab === 'chat' && renderChatBot()}
        {activeTab === 'predictions' && renderPredictions()}
      </div>
    </div>
  );
};

export default AIFeatures;