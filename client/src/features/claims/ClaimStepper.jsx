import React from 'react';
import { Package, ShieldCheck, CheckCircle, Search } from 'lucide-react';

const ClaimStepper = ({ currentStep = 1 }) => {
  const steps = [
    { id: 1, label: 'Submitted', icon: Package },
    { id: 2, label: 'Reviewing', icon: Search },
    { id: 3, label: 'Verified', icon: ShieldCheck },
    { id: 4, label: 'Pickup Ready', icon: CheckCircle },
  ];

  return (
    <div className="flex items-center justify-between w-full max-w-lg mx-auto mb-10 mt-6 px-4">
      {steps.map((step, idx) => (
        <React.Fragment key={step.id}>
          {/* Step Icon and Circle */}
          <div className="flex flex-col items-center">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 mb-2 ${
                currentStep >= step.id 
                  ? 'bg-uber-blue text-white shadow-[0_0_15px_rgba(39,110,241,0.3)]' 
                  : 'bg-[#1a1a1a] text-gray-600 border border-gray-800'
              }`}
            >
              <step.icon size={18} />
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${
              currentStep >= step.id ? 'text-uber-blue' : 'text-gray-600'
            }`}>
              {step.label}
            </span>
          </div>

          {/* Connected Line */}
          {idx < steps.length - 1 && (
            <div 
              className={`flex-1 h-0.5 mx-2 -translate-y-4 rounded-full transition-all duration-700 ${
                currentStep > step.id ? 'bg-uber-blue' : 'bg-[#1a1a1a]'
              }`} 
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default ClaimStepper;
