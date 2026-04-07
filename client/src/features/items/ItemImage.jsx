import React, { useState } from 'react';

const ItemImage = ({ src, category, alt, className }) => {
  const [hasError, setHasError] = useState(false);
  const BACKEND_URL = 'http://localhost:5001';

  // Category-aware professional placeholders
  const fallbacks = {
    'Electronics': 'https://images.unsplash.com/photo-1546868832-70df59599602?q=80&w=2000&auto=format&fit=crop', // Apple Watch
    'Personal Wear': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=2000&auto=format&fit=crop', // Backpack
    'Documents': 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?q=80&w=2000&auto=format&fit=crop', // Map/Doc
    'Others': 'https://images.unsplash.com/photo-1540344299330-247970d4bf14?q=80&w=2000&auto=format&fit=crop', 
    'default': 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?q=80&w=2000&auto=format&fit=crop'
  };

  const getFullSrc = (input) => {
    if (!input) return fallbacks[category] || fallbacks.default;
    if (input.startsWith('http')) return input;
    return `${BACKEND_URL}${input.startsWith('/') ? '' : '/'}${input}`;
  };

  const handleError = (e) => {
    if (!hasError) {
      setHasError(true);
      e.target.src = fallbacks[category] || fallbacks.default;
    }
  };

  return (
    <img 
      src={getFullSrc(src)} 
      alt={alt || 'Hub Asset'} 
      onError={handleError}
      className={className}
    />
  );
};

export default ItemImage;
