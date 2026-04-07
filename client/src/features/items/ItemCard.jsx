import React, { useState } from 'react';
import { ShieldCheck, MapPin, Package, ArrowRight, Trash2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '../../components/common/Common';
import ItemImage from './ItemImage';

const ItemCard = ({ item, onClick, onDelete, theme }) => {

  const getLogisticsAction = () => {
    switch(item.status) {
      case 'Lost': return { text: 'I Found This', color: 'bg-uber-blue', active: true };
      case 'Found': return { text: 'This is Mine', color: 'bg-uber-blue', active: true };
      case 'Resolved': return { text: 'Item Recovered', color: 'bg-gray-500/20', active: false };
      default: return { text: 'View Logistics', color: 'bg-uber-blue', active: true };
    }
  };

  const action = getLogisticsAction();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`uber-card flex flex-col group cursor-pointer border transition-all duration-500 overflow-hidden rounded-[30px] ${theme === 'dark' ? 'bg-[#121212] border-white/5 shadow-2xl' : 'bg-[#fcfcfc] border-black/5 shadow-xl'}`}
    >
      <div className="relative h-60 overflow-hidden bg-[#1a1a1a]">
        <ItemImage 
          src={item.imageURL} 
          category={item.category}
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-60" />
        
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="absolute top-4 right-4 p-2.5 bg-red-500/10 backdrop-blur-md rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white border border-red-500/20 shadow-lg"
        >
          <Trash2 size={16} />
        </button>

        <div className="absolute top-4 left-4 flex gap-2">
          <Badge type="secure" />
          <div className="bg-uber-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-lg border border-white/10">
            {item.status === 'Found' ? (
              <ShieldCheck size={12} className="text-uber-green" />
            ) : item.status === 'Resolved' ? (
              <CheckCircle2 size={12} className="text-gray-400" />
            ) : (
              <Package size={12} className="text-uber-blue" />
            )}
            {item.status}
          </div>
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col" onClick={action.active ? onClick : undefined}>
        <div className="flex justify-between items-start mb-2">
          <h3 className={`text-xl font-black italic uppercase tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{item.title}</h3>
          <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{item.category}</span>
        </div>
        
        <p className={`text-sm line-clamp-2 mb-8 font-medium leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{item.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {item.tags?.map(tag => (
            <span key={tag} className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-lg ${theme === 'dark' ? 'bg-white/5 text-gray-400 border border-white/5' : 'bg-gray-100 text-gray-500'}`}>
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto space-y-6">
          <div className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-widest ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'}`}>
            <MapPin size={14} className="text-uber-blue" />
            {item.location}
          </div>

          <button 
             className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 transition-all ${action.active ? `${action.color} text-white shadow-xl shadow-uber-blue/20 hover:scale-[1.02] active:scale-[0.98]` : 'bg-gray-500/10 text-gray-500 cursor-not-allowed'}`}
          >
            {action.text}
            {action.active && <ArrowRight size={16} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ItemCard;
