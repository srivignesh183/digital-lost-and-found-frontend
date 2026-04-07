import React from 'react';
import { Package, ShieldCheck, HelpCircle, LogIn, LogOut, PlusCircle, Sun, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = ({ theme, toggleTheme, onReport, currentUser, onLogout }) => {
  const navigate = useNavigate();

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/5 ${theme === 'dark' ? 'bg-black/80' : 'bg-white/80'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-white rounded flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
              <img src="https://www.vectorlogo.zone/logos/uber/uber-icon.svg" className="w-6 h-6" alt="Uber" />
            </div>
            <div className="flex flex-col border-l border-white/10 pl-3 ml-1">
              <h1 className={`text-xl font-black italic uppercase tracking-tighter leading-none ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Hub</h1>
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-uber-blue">Digital Platform</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-uber-blue transition-colors">Safety</button>
            <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-uber-blue transition-colors">Logistics</button>
            <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-uber-blue transition-colors">Help</button>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={toggleTheme}
            className={`p-3 rounded-full border border-white/5 transition-all hover:bg-white/5 ${theme === 'dark' ? 'text-white' : 'text-black'}`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {currentUser ? (
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex flex-col items-end">
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-uber-blue/10 border border-uber-blue/30 rounded-full mb-1">
                  <ShieldCheck size={10} className="text-uber-blue" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-uber-blue">Verified Node</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold leading-none">{currentUser.name}</span>
                  <div className="flex items-center gap-1 text-uber-blue">
                    <span className="text-[10px] font-black italic">★ {(currentUser.reputationScore / 10 || 5.0).toFixed(1)}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="p-3 bg-red-500/10 text-red-500 rounded-full border border-red-500/20 hover:bg-red-500 transition-all hover:text-white"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => navigate('/login')}
              className="flex items-center gap-3 px-8 py-4 bg-uber-blue text-white rounded-full font-black uppercase tracking-widest text-[10px] shadow-2xl shadow-uber-blue/20 hover:scale-105 active:scale-95 transition-all"
            >
              <LogIn size={16} /> Join Hub
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
