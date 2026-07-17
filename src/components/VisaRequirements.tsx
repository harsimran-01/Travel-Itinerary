// import React from 'react';
// import { FileText, Clock, DollarSign, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
// import { VisaInfo } from '../types/trip';

// interface VisaRequirementsProps {
//   destination: string;
//   visaInfo: VisaInfo;
// }

// const VisaRequirements: React.FC<VisaRequirementsProps> = ({ destination, visaInfo }) => {
//   return (
//     <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/30">
//       <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
//         <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl">
//           <FileText className="h-5 w-5 text-white" />
//         </div>
//         Visa Requirements
//       </h3>
      
//       {/* Visa Status */}
//       <div className={`p-4 rounded-2xl mb-6 ${
//         visaInfo.required 
//           ? 'bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200' 
//           : 'bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200'
//       }`}>
//         <div className="flex items-center gap-3 mb-2">
//           {visaInfo.required ? (
//             <AlertCircle className="h-6 w-6 text-orange-600" />
//           ) : (
//             <CheckCircle className="h-6 w-6 text-green-600" />
//           )}
//           <div>
//             <h4 className={`font-bold text-lg ${
//               visaInfo.required ? 'text-orange-800' : 'text-green-800'
//             }`}>
//               {visaInfo.required ? 'Visa Required' : 'No Visa Required'}
//             </h4>
//             <p className={`text-sm ${
//               visaInfo.required ? 'text-orange-700' : 'text-green-700'
//             }`}>
//               {visaInfo.type}
//             </p>
//           </div>
//         </div>
//       </div>

//       {visaInfo.required && (
//         <>
//           {/* Visa Details */}
//           <div className="grid md:grid-cols-3 gap-4 mb-6">
//             <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
//               <Clock className="h-6 w-6 text-blue-600 mx-auto mb-2" />
//               <div className="text-sm text-blue-700 font-medium">Processing Time</div>
//               <div className="text-lg font-bold text-blue-800">{visaInfo.processingTime}</div>
//             </div>
            
//             <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl">
//               <DollarSign className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
//               <div className="text-sm text-emerald-700 font-medium">Visa Fee</div>
//               <div className="text-lg font-bold text-emerald-800">${visaInfo.cost}</div>
//             </div>
            
//             <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
//               <FileText className="h-6 w-6 text-purple-600 mx-auto mb-2" />
//               <div className="text-sm text-purple-700 font-medium">Validity</div>
//               <div className="text-lg font-bold text-purple-800">{visaInfo.validityPeriod}</div>
//             </div>
//           </div>

//           {/* Requirements */}
//           <div className="mb-6">
//             <h4 className="font-bold text-gray-900 mb-4">Required Documents</h4>
//             <div className="space-y-2">
//               {visaInfo.requirements?.map((requirement, index) => (
//                 <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
//                   <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
//                   <span className="text-sm text-gray-700 font-medium">{requirement}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Application Link */}
//           {visaInfo.applicationUrl && (
//             <a
//               href={visaInfo.applicationUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center justify-center gap-3 w-full p-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
//             >
//               <ExternalLink className="h-5 w-5" />
//               Apply for Visa Online
//             </a>
//           )}
//         </>
//       )}

//       {/* Important Notes */}
//       <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200">
//         <p className="text-sm text-yellow-800 font-medium">
//           <strong>Important:</strong> Visa requirements can change. Please verify current requirements with the embassy or consulate before traveling.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default VisaRequirements;


import React from 'react';
import {
  FileText,
  Clock,
  DollarSign,
  CheckCircle,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { VisaInfo } from '../types/trip';

interface VisaRequirementsProps {
  destination: string;
  visaInfo: VisaInfo;
}

const VisaRequirements: React.FC<VisaRequirementsProps> = ({ destination, visaInfo }) => {
  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/30">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl">
          <FileText className="h-5 w-5 text-white" />
        </div>
        Visa Requirements
      </h3>

      <div
        className={`p-4 rounded-2xl mb-6 ${
          visaInfo.required
            ? 'bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200'
            : 'bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200'
        }`}
      >
        <div className="flex items-center gap-3 mb-2">
          {visaInfo.required ? (
            <AlertCircle className="h-6 w-6 text-orange-600" />
          ) : (
            <CheckCircle className="h-6 w-6 text-green-600" />
          )}
          <div>
            <h4
              className={`font-bold text-lg ${
                visaInfo.required ? 'text-orange-800' : 'text-green-800'
              }`}
            >
              {visaInfo.required ? 'Visa Required' : 'No Visa Required'}
            </h4>
            <p
              className={`text-sm ${
                visaInfo.required ? 'text-orange-700' : 'text-green-700'
              }`}
            >
              {visaInfo.type}
            </p>
          </div>
        </div>
      </div>

      {visaInfo.required && (
        <>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <Clock className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <div className="text-sm text-blue-700 font-medium">Processing Time</div>
              <div className="text-lg font-bold text-blue-800">{visaInfo.processingTime}</div>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl">
              <DollarSign className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
              <div className="text-sm text-emerald-700 font-medium">Visa Fee</div>
              <div className="text-lg font-bold text-emerald-800">${visaInfo.cost}</div>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
              <FileText className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <div className="text-sm text-purple-700 font-medium">Validity</div>
              <div className="text-lg font-bold text-purple-800">{visaInfo.validityPeriod}</div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-bold text-gray-900 mb-4">Required Documents</h4>
            <div className="space-y-2">
              {visaInfo.requirements?.map((requirement, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl"
                >
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700 font-medium">{requirement}</span>
                </div>
              ))}
            </div>
          </div>

          {visaInfo.applicationUrl && (
            <a
              href={visaInfo.applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full p-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <ExternalLink className="h-5 w-5" />
              Apply for Visa Online
            </a>
          )}
        </>
      )}

      <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200">
        <p className="text-sm text-yellow-800 font-medium">
          <strong>Important:</strong> Visa requirements can change. Please verify current requirements with the embassy or consulate before traveling.
        </p>
      </div>
    </div>
  );
};

export default VisaRequirements;

