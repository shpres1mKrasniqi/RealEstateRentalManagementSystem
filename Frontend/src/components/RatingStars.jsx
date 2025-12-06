
import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const RatingStars = ({ 
  rating, 
  size = 'md', 
  interactive = false,
  onChange 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <Star
            key={i}
            className={`${sizeClasses[size]} fill-amber-400 text-amber-400 ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
            onClick={() => interactive && onChange?.(i)}
          />
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <div key={i} className="relative">
            <Star className={`${sizeClasses[size]} text-gray-300`} />
            <StarHalf className={`${sizeClasses[size]} fill-amber-400 text-amber-400 absolute top-0 left-0 ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
              onClick={() => interactive && onChange?.(i - 0.5)}
            />
          </div>
        );
      } else {
        stars.push(
          <Star
            key={i}
            className={`${sizeClasses[size]} text-gray-300 ${interactive ? 'cursor-pointer hover:scale-110 transition-transform hover:text-amber-300' : ''}`}
            onClick={() => interactive && onChange?.(i)}
          />
        );
      }
    }
    return stars;
  };

  return <div className="flex items-center gap-1">{renderStars()}</div>;
};

export default RatingStars;