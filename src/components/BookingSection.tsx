import React, { useState } from 'react';
import {
  CreditCard,
  Calendar,
  Users,
  MapPin,
  DollarSign,
  CheckCircle,
  Clock,
  Shield,
  Star,
  Plane,
  Hotel,
  Car,
  Activity,
  AlertCircle,
  Lock,
  Smartphone,
  Mail,
  User
} from 'lucide-react';
import { TripPlan } from '../types/trip';

interface BookingSectionProps {
  tripPlan: TripPlan | null;
  onBookingComplete: () => void;
}

const BookingSection: React.FC<BookingSectionProps> = ({ tripPlan, onBookingComplete }) => {
  const [currentStep, setCurrentStep] = useState<'overview' | 'details' | 'payment' | 'confirmation'>('overview');
  const [bookingData, setBookingData] = useState({
    travelers: [{ firstName: '', lastName: '', email: '', phone: '' }],
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    billingAddress: {
      street: '',
      city: '',
      country: '',
      zipCode: ''
    },
    specialRequests: '',
    newsletter: true,
    terms: false
  });

  const bookingSteps = [
    { id: 'overview', label: 'Trip Overview', icon: MapPin },
    { id: 'details', label: 'Traveler Details', icon: Users },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'confirmation', label: 'Confirmation', icon: CheckCircle }
  ];

  const addTraveler = () => {
    setBookingData(prev => ({
      ...prev,
      travelers: [...prev.travelers, { firstName: '', lastName: '', email: '', phone: '' }]
    }));
  };

  const updateTraveler = (index: number, field: string, value: string) => {
    setBookingData(prev => ({
      ...prev,
      travelers: prev.travelers.map((traveler, i) => 
        i === index ? { ...traveler, [field]: value } : traveler
      )
    }));
  };

  const handleBookingSubmit = () => {
    setCurrentStep('confirmation');
    setTimeout(() => {
      onBookingComplete();
    }, 3000);
  };

  if (!tripPlan) {
    return (
      <div className="text-center py-20">
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-12 shadow-xl max-w-2xl mx-auto">
          <AlertCircle className="h-16 w-16 text-orange-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">No Trip Selected</h2>
          <p className="text-gray-600 mb-8">
            Please plan a trip first before proceeding with booking.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
          >
            Plan a Trip
          </button>
        </div>
      </div>
    );
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-12">
      <div className="flex items-center space-x-4">
        {bookingSteps.map((step, index) => {
          const IconComponent = step.icon;
          const isActive = step.id === currentStep;
          const isCompleted = bookingSteps.findIndex(s => s.id === currentStep) > index;
          
          return (
            <React.Fragment key={step.id}>
              <div className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg' 
                  : isCompleted
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                <IconComponent className="h-4 w-4" />
                <span className="font-semibold text-sm hidden md:block">{step.label}</span>
              </div>
              {index < bookingSteps.length - 1 && (
                <div className={`w-8 h-px ${isCompleted ? 'bg-green-400' : 'bg-gray-300'}`}></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="space-y-8">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Trip Summary</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Destination
            </h3>
            <p className="text-2xl font-bold text-blue-600 mb-2">{tripPlan.destination}</p>
            <div className="space-y-2 text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{tripPlan.days} days</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{bookingData.travelers.length} traveler(s)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{tripPlan.places?.length || 0} places to visit</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-emerald-600" />
              Pricing
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-xl">
                <span className="text-gray-700">Base Trip Cost</span>
                <span className="font-bold text-blue-600">${tripPlan.estimatedCost}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-700">Service Fee</span>
                <span className="font-bold text-gray-600">$49</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border-2 border-emerald-200">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-emerald-600">${(tripPlan.estimatedCost || 0) + 49}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
            <Hotel className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <div className="text-sm text-blue-700 font-medium">Accommodation</div>
            <div className="text-lg font-bold text-blue-800">${tripPlan.budgetBreakdown?.accommodation || 0}</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl">
            <Car className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
            <div className="text-sm text-emerald-700 font-medium">Transport</div>
            <div className="text-lg font-bold text-emerald-800">${tripPlan.budgetBreakdown?.transport || 0}</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
            <Activity className="h-6 w-6 text-orange-600 mx-auto mb-2" />
            <div className="text-sm text-orange-700 font-medium">Activities</div>
            <div className="text-lg font-bold text-orange-800">${tripPlan.budgetBreakdown?.activities || 0}</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
            <DollarSign className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <div className="text-sm text-purple-700 font-medium">Food</div>
            <div className="text-lg font-bold text-purple-800">${tripPlan.budgetBreakdown?.food || 0}</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
          <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
            <Shield className="h-5 w-5" />
            What's Included
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="h-4 w-4" />
                <span>Complete itinerary planning</span>
              </div>
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="h-4 w-4" />
                <span>Optimized route planning</span>
              </div>
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="h-4 w-4" />
                <span>Real-time weather updates</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="h-4 w-4" />
                <span>Emergency contact information</span>
              </div>
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="h-4 w-4" />
                <span>24/7 customer support</span>
              </div>
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="h-4 w-4" />
                <span>Mobile app access</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => setCurrentStep('details')}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Continue to Traveler Details
        </button>
      </div>
    </div>
  );

  const renderDetails = () => (
    <div className="space-y-8">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Traveler Information</h2>
        
        {bookingData.travelers.map((traveler, index) => (
          <div key={index} className="mb-8 p-6 bg-gray-50 rounded-xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Traveler {index + 1} {index === 0 && '(Primary)'}
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  value={traveler.firstName}
                  onChange={(e) => updateTraveler(index, 'firstName', e.target.value)}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={traveler.lastName}
                  onChange={(e) => updateTraveler(index, 'lastName', e.target.value)}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={traveler.email}
                  onChange={(e) => updateTraveler(index, 'email', e.target.value)}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={traveler.phone}
                  onChange={(e) => updateTraveler(index, 'phone', e.target.value)}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                />
              </div>
            </div>
          </div>
        ))}
        
        <button
          onClick={addTraveler}
          className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors font-semibold"
        >
          + Add Another Traveler
        </button>
        
        <div className="mt-8">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Special Requests or Notes
          </label>
          <textarea
            value={bookingData.specialRequests}
            onChange={(e) => setBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
            rows={4}
            className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
            placeholder="Any dietary restrictions, accessibility needs, or special preferences..."
          />
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('overview')}
          className="px-8 py-4 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-all duration-300"
        >
          Back to Overview
        </button>
        <button
          onClick={() => setCurrentStep('payment')}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );

  const renderPayment = () => (
    <div className="space-y-8">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <Lock className="h-6 w-6 text-green-600" />
          Secure Payment
        </h2>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Card Number *
                </label>
                <input
                  type="text"
                  value={bookingData.cardNumber}
                  onChange={(e) => setBookingData(prev => ({ ...prev, cardNumber: e.target.value }))}
                  placeholder="1234 5678 9012 3456"
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Expiry Date *
                  </label>
                  <input
                    type="text"
                    value={bookingData.expiryDate}
                    onChange={(e) => setBookingData(prev => ({ ...prev, expiryDate: e.target.value }))}
                    placeholder="MM/YY"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    CVV *
                  </label>
                  <input
                    type="text"
                    value={bookingData.cvv}
                    onChange={(e) => setBookingData(prev => ({ ...prev, cvv: e.target.value }))}
                    placeholder="123"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900">Billing Address</h3>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={bookingData.billingAddress.street}
                    onChange={(e) => setBookingData(prev => ({ 
                      ...prev, 
                      billingAddress: { ...prev.billingAddress, street: e.target.value }
                    }))}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      value={bookingData.billingAddress.city}
                      onChange={(e) => setBookingData(prev => ({ 
                        ...prev, 
                        billingAddress: { ...prev.billingAddress, city: e.target.value }
                      }))}
                      className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      value={bookingData.billingAddress.zipCode}
                      onChange={(e) => setBookingData(prev => ({ 
                        ...prev, 
                        billingAddress: { ...prev.billingAddress, zipCode: e.target.value }
                      }))}
                      className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-700">{tripPlan.destination} Trip</span>
                  <span className="font-semibold">${tripPlan.estimatedCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Service Fee</span>
                  <span className="font-semibold">$49</span>
                </div>
                <div className="border-t border-gray-300 pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-blue-600">${(tripPlan.estimatedCost || 0) + 49}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>256-bit SSL encryption</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-green-600" />
                  <span>Secure payment processing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Money-back guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 space-y-4">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={bookingData.terms}
              onChange={(e) => setBookingData(prev => ({ ...prev, terms: e.target.checked }))}
              className="mt-1"
            />
            <span className="text-sm text-gray-700">
              I agree to the <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
            </span>
          </label>
          
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={bookingData.newsletter}
              onChange={(e) => setBookingData(prev => ({ ...prev, newsletter: e.target.checked }))}
              className="mt-1"
            />
            <span className="text-sm text-gray-700">
              Subscribe to our newsletter for travel tips and exclusive offers
            </span>
          </label>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('details')}
          className="px-8 py-4 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-all duration-300"
        >
          Back to Details
        </button>
        <button
          onClick={handleBookingSubmit}
          disabled={!bookingData.terms}
          className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-bold rounded-xl hover:from-emerald-700 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Complete Booking
        </button>
      </div>
    </div>
  );

  const renderConfirmation = () => (
    <div className="text-center py-20">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-12 shadow-xl max-w-2xl mx-auto">
        <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-white" />
        </div>
        
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
        <p className="text-xl text-gray-600 mb-8">
          Your amazing {tripPlan.destination} adventure is all set!
        </p>
        
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">What happens next?</h3>
          <div className="space-y-3 text-left">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-blue-600" />
              <span>Confirmation email sent to your inbox</span>
            </div>
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-purple-600" />
              <span>Download our mobile app for easy access</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-emerald-600" />
              <span>24/7 support available throughout your trip</span>
            </div>
          </div>
        </div>
        
        <div className="text-sm text-gray-600 mb-8">
          Redirecting to your dashboard in a few seconds...
        </div>
        
        <button
          onClick={onBookingComplete}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Go to My Trips
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Complete Your Booking
        </h1>
        <p className="text-xl text-gray-600">
          Secure your dream vacation with our trusted booking system
        </p>
      </div>

      {renderStepIndicator()}

      {currentStep === 'overview' && renderOverview()}
      {currentStep === 'details' && renderDetails()}
      {currentStep === 'payment' && renderPayment()}
      {currentStep === 'confirmation' && renderConfirmation()}
    </div>
  );
};

export default BookingSection;