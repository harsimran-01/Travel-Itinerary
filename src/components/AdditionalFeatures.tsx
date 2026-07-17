import React, { useState } from 'react';
import { FileText, PieChart, Calendar } from 'lucide-react';
import { TripPlan } from '../types/trip';
import VisaRequirements from './VisaRequirements';
import BudgetBreakdown from './BudgetBreakdown';

interface AdditionalFeaturesProps {
  tripPlan: TripPlan;
}

const AdditionalFeatures: React.FC<AdditionalFeaturesProps> = ({ tripPlan }) => {
  const [activeTab, setActiveTab] = useState<'visa' | 'budget'>('visa');

  const tabs = [
    { key: 'visa', label: 'Visa Requirements', icon: FileText },
    { key: 'budget', label: 'Budget Breakdown', icon: PieChart }
  ];

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-4 px-4 transition-all duration-300 font-semibold ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <IconComponent className="h-4 w-4" />
              <span className="text-sm">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'visa' && (
          <VisaRequirements destination={tripPlan.destination} visaInfo={tripPlan.visaInfo} />
        )}

        {activeTab === 'budget' && (
          <BudgetBreakdown tripPlan={tripPlan} />
        )}
      </div>
    </div>
  );
};

export default AdditionalFeatures;