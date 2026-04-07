import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export const Badge = ({ type = 'secure', children }) => {
  if (type === 'secure') {
    return (
      <div className="uber-badge-secure">
        <ShieldCheck size={12} className="text-uber-blue" />
        {children || 'Campus Verified'}
      </div>
    );
  }
  return (
    <div className="px-2 py-0.5 bg-[#1a1a1a] text-gray-500 rounded text-[10px] font-bold tracking-widest uppercase">
      {children}
    </div>
  );
};

export const UberButton = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl font-bold transition-all active:scale-[0.98]";
  const variants = {
    primary: "bg-uber-blue text-white hover:bg-[#1a5edb] hover:shadow-[0_10px_30px_rgba(39,110,241,0.2)]",
    secondary: "bg-[#1a1a1a] text-uber-white hover:bg-[#252525]",
    white: "bg-uber-white text-uber-black hover:bg-uber-gray"
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
