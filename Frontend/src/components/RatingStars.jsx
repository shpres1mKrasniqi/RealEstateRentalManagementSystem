import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ 
  rating, 
  size = 'md', 
  interactive = false,
  onChange,
  showNumber = false,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4 text-sm',
    md: 'w-5 h-5 text-base',
    lg: 'w-7 h-7 text-lg'
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const decimal = rating - fullStars;
    const showHalfStar = decimal >= 0.25 && decimal < 0.75;
    const showAlmostFull = decimal >= 0.75;

    for (let i = 1; i <= 5; i++) {
      let starType = 'empty';
      
      if (i <= fullStars) {
        starType = 'full';
      } else if (i === fullStars + 1) {
        if (showHalfStar) starType = 'half';
        else if (showAlmostFull) starType = 'almost-full';
      }

      stars.push(
        <button
          key={i}
          type="button"
          className={`
            ${interactive ? 'cursor-pointer transition-all duration-150 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:ring-offset-1 rounded-sm' : ''}
            relative
          `}
          onClick={() => interactive && onChange?.(i)}
          aria-label={`Rate ${i} star${i === 1 ? '' : 's'}`}
        >
          <Star
            className={`${sizeClasses[size]} ${
              starType === 'empty' ? 'text-gray-200' : 'text-amber-400'
            } ${starType === 'full' || starType === 'almost-full' ? 'fill-amber-400' : ''} ${className}`}
          />
          
    
          {starType === 'half' && (
            <div className="absolute top-0 left-0 overflow-hidden" style={{ width: '50%' }}>
              <Star className={`${sizeClasses[size]} fill-amber-400 text-amber-400 ${className}`} />
            </div>
          )}
          
        
          {starType === 'almost-full' && (
            <div className="absolute top-0 left-0 w-full h-full">
              <Star className={`${sizeClasses[size]} fill-amber-400 text-amber-400 ${className}`} />
              <div className="absolute top-0 right-0 w-1/4 h-full bg-white opacity-90"></div>
            </div>
          )}
        </button>
      );
    }
    return stars;
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {renderStars()}
      </div>
      {showNumber && (
        <span className={`font-medium text-gray-700 ${sizeClasses[size].split(' ')[2]}`}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default RatingStars;