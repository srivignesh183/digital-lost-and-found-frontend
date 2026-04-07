import React, { useState, useEffect } from 'react';
import { Package, Smartphone, MapPin, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LogisticsSection = ({ item }) => {
  const [deliveryMode, setDeliveryMode] = useState('pickup');
  const [isFinding, setIsFinding] = useState(false);
  const [status, setStatus] = useState('idle'); // idle -> finding -> courier_found -> delivery_active -> delivered

  const startUberDirect = () => {
    setIsFinding(true);
    setStatus('finding');
    // Simulation Timeline
    setTimeout(() => {
      setStatus('courier_found');
      setIsFinding(false);
    }, 3000);

    setTimeout(() => {
      setStatus('delivery_active');
    }, 6000);
  };

  return (
    <div className="space-y-6 pt-6 border-t border-[#222222]">
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500">Recovery Logistics</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setDeliveryMode('pickup')}
            className={`p-4 rounded-xl border-2 transition-all flex flex-col gap-2 items-start ${
              deliveryMode === 'pickup' ? 'border-uber-blue bg-uber-blue/5' : 'border-[#222222] bg-[#121212] hover:border-gray-700'
            }`}
          >
            <div className={`p-2 rounded-lg ${deliveryMode === 'pickup' ? 'bg-uber-blue text-white' : 'bg-[#1a1a1a] text-gray-400'}`}>
              <MapPin size={18} />
            </div>
            <span className="text-xs font-bold">Self-Pickup</span>
            <span className="text-[10px] text-gray-500">Campus Hub (Free)</span>
          </button>

          <button 
            onClick={() => setDeliveryMode('direct')}
            className={`p-4 rounded-xl border-2 transition-all flex flex-col gap-2 items-start relative overflow-hidden ${
              deliveryMode === 'direct' ? 'border-uber-blue bg-uber-blue/5' : 'border-[#222222] bg-[#121212] hover:border-gray-700'
            }`}
          >
            <div className={`p-2 rounded-lg ${deliveryMode === 'direct' ? 'bg-uber-blue text-white' : 'bg-[#1a1a1a] text-gray-400'}`}>
              <Smartphone size={18} />
            </div>
            <span className="text-xs font-bold">Uber Direct</span>
            <span className="text-[10px] text-gray-500">To your location ($5.00)</span>
            <div className="absolute top-2 right-2 bg-uber-green text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-tighter">
              Fastest
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {deliveryMode === 'direct' && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#1a1a1a] rounded-2xl border border-[#222222]"
          >
            <div className="p-6 space-y-6">
              {status === 'idle' ? (
                <>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="w-10 h-10 rounded-full bg-uber-black flex items-center justify-center border border-[#222222]">
                      <MapPin size={16} className="text-uber-blue" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <MapPin size={14} className="text-uber-blue" />
                        <span className="text-[10px] font-medium">{item?.location || 'University Hub'}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={startUberDirect}
                    className="w-full py-4 bg-uber-blue text-white font-bold rounded-xl shadow-lg shadow-uber-blue/20 hover:bg-[#1a5edb]"
                  >
                    Request Uber Delivery
                  </button>
                  <p className="text-center text-[10px] text-gray-600 font-medium">Powered by Uber Direct API Logic</p>
                </>
              ) : (
                <div className="space-y-6 text-center">
                  <div className="relative inline-block mx-auto">
                    <div className={`w-16 h-16 rounded-full bg-uber-blue/10 border-2 border-uber-blue flex items-center justify-center ${status === 'finding' ? 'animate-finding' : ''}`}>
                      {status === 'finding' ? (
                        <Loader2 className="text-uber-blue animate-spin" size={24} />
                      ) : status === 'courier_found' ? (
                        <CheckCircle2 className="text-uber-green" size={24} />
                      ) : (
                        <Smartphone className="text-uber-blue" size={24} />
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-bold mb-1">
                      {status === 'finding' ? 'Finding Courier...' : 
                       status === 'courier_found' ? 'Courier Assigned' : 
                       'Package En Route'}
                    </h4>
                    <p className="text-xs text-gray-500 font-medium tracking-tight px-10">
                      {status === 'finding' ? 'Matching with the nearest partner for pickup.' :
                       status === 'courier_found' ? 'Your Uber Courier is heading to the Lost & Found Hub.' :
                       'Your package is in transit! Arriving in 4 minutes.'}
                    </p>
                  </div>

                  <div className="h-1 bg-uber-black rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-uber-blue"
                      initial={{ width: '0%' }}
                      animate={{ 
                        width: status === 'finding' ? '30%' : status === 'courier_found' ? '60%' : '100%'
                      }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LogisticsSection;
