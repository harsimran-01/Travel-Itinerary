// import React from 'react';
// import { DollarSign, Home, Utensils, Car, Activity, ShoppingBag, PieChart } from 'lucide-react';
// import { TripPlan } from '../types/trip';

// interface BudgetBreakdownProps {
//   tripPlan: TripPlan;
// }

// const BudgetBreakdown: React.FC<BudgetBreakdownProps> = ({ tripPlan }) => {
//   const { budgetBreakdown, budget } = tripPlan;
  
//   const categories = [
//     {
//       name: 'Accommodation',
//       amount: budgetBreakdown.accommodation,
//       icon: Home,
//       color: 'text-blue-600',
//       bgColor: 'bg-blue-50',
//       borderColor: 'border-blue-200'
//     },
//     {
//       name: 'Food & Dining',
//       amount: budgetBreakdown.food,
//       icon: Utensils,
//       color: 'text-orange-600',
//       bgColor: 'bg-orange-50',
//       borderColor: 'border-orange-200'
//     },
//     {
//       name: 'Transportation',
//       amount: budgetBreakdown.transport,
//       icon: Car,
//       color: 'text-purple-600',
//       bgColor: 'bg-purple-50',
//       borderColor: 'border-purple-200'
//     },
//     {
//       name: 'Activities',
//       amount: budgetBreakdown.activities,
//       icon: Activity,
//       color: 'text-green-600',
//       bgColor: 'bg-green-50',
//       borderColor: 'border-green-200'
//     },
//     {
//       name: 'Miscellaneous',
//       amount: budgetBreakdown.miscellaneous,
//       icon: ShoppingBag,
//       color: 'text-gray-600',
//       bgColor: 'bg-gray-50',
//       borderColor: 'border-gray-200'
//     }
//   ];

//   const totalSpent = Object.values(budgetBreakdown).reduce((sum, amount) => sum + amount, 0);
//   const remainingBudget = Math.max(0, budget - totalSpent);
//   const budgetUtilization = (totalSpent / budget) * 100;

//   return (
//     <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/30">
//       <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
//         <div className="p-2 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl">
//           <PieChart className="h-5 w-5 text-white" />
//         </div>
//         Budget Breakdown
//       </h3>

//       {/* Budget Overview */}
//       <div className="grid grid-cols-3 gap-4 mb-6">
//         <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
//           <div className="text-2xl font-bold text-blue-600">${budget}</div>
//           <div className="text-sm text-blue-700 font-medium">Total Budget</div>
//         </div>
//         <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl">
//           <div className="text-2xl font-bold text-emerald-600">${totalSpent}</div>
//           <div className="text-sm text-emerald-700 font-medium">Estimated Spent</div>
//         </div>
//         <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
//           <div className="text-2xl font-bold text-purple-600">${remainingBudget}</div>
//           <div className="text-sm text-purple-700 font-medium">Remaining</div>
//         </div>
//       </div>

//       {/* Budget Utilization Bar */}
//       <div className="mb-6">
//         <div className="flex items-center justify-between mb-2">
//           <span className="text-sm font-medium text-gray-700">Budget Utilization</span>
//           <span className={`text-sm font-bold ${
//             budgetUtilization > 100 ? 'text-red-600' : 
//             budgetUtilization > 90 ? 'text-orange-600' : 'text-green-600'
//           }`}>
//             {budgetUtilization.toFixed(1)}%
//           </span>
//         </div>
//         <div className="w-full bg-gray-200 rounded-full h-3">
//           <div 
//             className={`h-3 rounded-full transition-all duration-500 ${
//               budgetUtilization > 100 ? 'bg-gradient-to-r from-red-500 to-red-600' :
//               budgetUtilization > 90 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
//               'bg-gradient-to-r from-green-500 to-green-600'
//             }`}
//             style={{ width: `${Math.min(budgetUtilization, 100)}%` }}
//           ></div>
//         </div>
//       </div>

//       {/* Category Breakdown */}
//       <div className="space-y-4">
//         {categories.map((category) => {
//           const IconComponent = category.icon;
//           const percentage = budget > 0 ? (category.amount / budget) * 100 : 0;
          
//           return (
//             <div key={category.name} className={`p-4 ${category.bgColor} rounded-2xl border ${category.borderColor}`}>
//               <div className="flex items-center justify-between mb-2">
//                 <div className="flex items-center gap-3">
//                   <IconComponent className={`h-5 w-5 ${category.color}`} />
//                   <span className="font-semibold text-gray-900">{category.name}</span>
//                 </div>
//                 <div className="text-right">
//                   <div className={`text-lg font-bold ${category.color}`}>
//                     ${category.amount}
//                   </div>
//                   <div className="text-sm text-gray-600">
//                     {percentage.toFixed(1)}% of budget
//                   </div>
//                 </div>
//               </div>
              
//               <div className="w-full bg-white/50 rounded-full h-2">
//                 <div 
//                   className={`h-2 rounded-full transition-all duration-500 ${
//                     category.color.includes('blue') ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
//                     category.color.includes('orange') ? 'bg-gradient-to-r from-orange-400 to-orange-500' :
//                     category.color.includes('purple') ? 'bg-gradient-to-r from-purple-400 to-purple-500' :
//                     category.color.includes('green') ? 'bg-gradient-to-r from-green-400 to-green-500' :
//                     'bg-gradient-to-r from-gray-400 to-gray-500'
//                   }`}
//                   style={{ width: `${Math.min(percentage, 100)}%` }}
//                 ></div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Budget Tips */}
//       <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200">
//         <h4 className="font-bold text-yellow-800 mb-2">💡 Budget Tips</h4>
//         <ul className="text-sm text-yellow-700 space-y-1">
//           {budgetUtilization > 100 && (
//             <li>• Consider reducing accommodation or activity costs</li>
//           )}
//           {budgetUtilization < 80 && (
//             <li>• You have room to upgrade accommodations or add activities</li>
//           )}
//           <li>• Book accommodations and activities in advance for better rates</li>
//           <li>• Consider local transportation passes for savings</li>
//           <li>• Mix high-end and budget dining experiences</li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default BudgetBreakdown;

import React from 'react';
import { DollarSign, Home, Utensils, Car, Activity, ShoppingBag, PieChart } from 'lucide-react';
import { TripPlan } from '../types/trip';

interface BudgetBreakdownProps {
  tripPlan: TripPlan;
}

const BudgetBreakdown: React.FC<BudgetBreakdownProps> = ({ tripPlan }) => {
  const { budgetBreakdown, budget } = tripPlan;

  const categories = [
    {
      name: 'Accommodation',
      amount: budgetBreakdown.accommodation,
      icon: Home,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      name: 'Food & Dining',
      amount: budgetBreakdown.food,
      icon: Utensils,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      name: 'Transportation',
      amount: budgetBreakdown.transport,
      icon: Car,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      name: 'Activities',
      amount: budgetBreakdown.activities,
      icon: Activity,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      name: 'Miscellaneous',
      amount: budgetBreakdown.miscellaneous,
      icon: ShoppingBag,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200'
    }
  ];

  const totalSpent = Object.values(budgetBreakdown).reduce((sum, amount) => sum + amount, 0);
  const remainingBudget = Math.max(0, budget - totalSpent);
  const budgetUtilization = budget > 0 ? (totalSpent / budget) * 100 : 0;

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/30">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl">
          <PieChart className="h-5 w-5 text-white" />
        </div>
        Budget Breakdown
      </h3>

      {/* Budget Overview */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
          <div className="text-2xl font-bold text-blue-600">${budget}</div>
          <div className="text-sm text-blue-700 font-medium">Total Budget</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl">
          <div className="text-2xl font-bold text-emerald-600">${totalSpent}</div>
          <div className="text-sm text-emerald-700 font-medium">Estimated Spent</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
          <div className="text-2xl font-bold text-purple-600">${remainingBudget}</div>
          <div className="text-sm text-purple-700 font-medium">Remaining</div>
        </div>
      </div>

      {/* Budget Utilization Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Budget Utilization</span>
          <span className={`text-sm font-bold ${
            budgetUtilization > 100 ? 'text-red-600' : 
            budgetUtilization > 90 ? 'text-orange-600' : 'text-green-600'
          }`}>
            {budgetUtilization.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className={`h-3 rounded-full transition-all duration-500 ${
              budgetUtilization > 100 ? 'bg-gradient-to-r from-red-500 to-red-600' :
              budgetUtilization > 90 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
              'bg-gradient-to-r from-green-500 to-green-600'
            }`}
            style={{ width: `${Math.min(budgetUtilization, 100)}%` }}
          ></div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="space-y-4">
        {categories.map((category) => {
          const IconComponent = category.icon;
          const percentage = budget > 0 ? (category.amount / budget) * 100 : 0;
          
          return (
            <div key={category.name} className={`p-4 ${category.bgColor} rounded-2xl border ${category.borderColor}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <IconComponent className={`h-5 w-5 ${category.color}`} />
                  <span className="font-semibold text-gray-900">{category.name}</span>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${category.color}`}>
                    ${category.amount}
                  </div>
                  <div className="text-sm text-gray-600">
                    {percentage.toFixed(1)}% of budget
                  </div>
                </div>
              </div>
              
              <div className="w-full bg-white/50 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    category.color.includes('blue') ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
                    category.color.includes('orange') ? 'bg-gradient-to-r from-orange-400 to-orange-500' :
                    category.color.includes('purple') ? 'bg-gradient-to-r from-purple-400 to-purple-500' :
                    category.color.includes('green') ? 'bg-gradient-to-r from-green-400 to-green-500' :
                    'bg-gradient-to-r from-gray-400 to-gray-500'
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Budget Tips */}
      <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200">
        <h4 className="font-bold text-yellow-800 mb-2">💡 Budget Tips</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          {budgetUtilization > 100 && (
            <li>• Consider reducing accommodation or activity costs</li>
          )}
          {budgetUtilization < 80 && (
            <li>• You have room to upgrade accommodations or add activities</li>
          )}
          <li>• Book accommodations and activities in advance for better rates</li>
          <li>• Consider local transportation passes for savings</li>
          <li>• Mix high-end and budget dining experiences</li>
        </ul>
      </div>
    </div>
  );
};

export default BudgetBreakdown;

