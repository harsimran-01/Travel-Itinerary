import React from 'react';
import { Phone, Guitar as Hospital, Shield, Info } from 'lucide-react';

interface EmergencyContactsProps {
  destination: string;
}

const EmergencyContacts: React.FC<EmergencyContactsProps> = ({ destination }) => {
  // Mock emergency data - in a real app, this would be fetched based on destination
  const emergencyInfo = {
    police: '112',
    medical: '112',
    fire: '112',
    tourist: '+33 1 42 96 12 02',
    embassy: '+33 1 43 12 22 22',
    localTips: [
      'Keep copies of important documents',
      'Save emergency numbers in your phone',
      'Know your hotel address and phone number',
      'Carry travel insurance information'
    ]
  };

  const emergencyContacts = [
    {
      type: 'Police',
      number: emergencyInfo.police,
      icon: Shield,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      type: 'Medical Emergency',
      number: emergencyInfo.medical,
      icon: Hospital,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      type: 'Fire Department',
      number: emergencyInfo.fire,
      icon: Phone,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      type: 'Tourist Helpline',
      number: emergencyInfo.tourist,
      icon: Info,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/30">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl">
          <Phone className="h-5 w-5 text-white" />
        </div>
        Emergency Contacts
      </h3>
      
      <div className="space-y-4 mb-6">
        {emergencyContacts.map((contact, index) => {
          const IconComponent = contact.icon;
          return (
            <div key={index} className={`p-4 ${contact.bgColor} rounded-2xl shadow-lg hover:shadow-xl transition-shadow`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <IconComponent className={`h-4 w-4 ${contact.color}`} />
                  <span className="font-bold text-gray-900">{contact.type}</span>
                </div>
                <a
                  href={`tel:${contact.number}`}
                  className={`font-bold ${contact.color} hover:underline transition-colors`}
                >
                  {contact.number}
                </a>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Safety Tips */}
      <div className="border-t border-gray-200 pt-6">
        <h4 className="font-bold text-gray-900 mb-4">Safety Tips for {destination}</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          {emergencyInfo.localTips.map((tip, index) => (
            <li key={index} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <span className="font-medium">{tip}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Emergency Button */}
      <button className="w-full mt-6 py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
        Emergency SOS
      </button>
    </div>
  );
};

export default EmergencyContacts;