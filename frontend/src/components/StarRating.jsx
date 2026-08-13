import React, { useState } from 'react';
import { Star } from 'lucide-react';

const StarRating = ({
  rating = 0,
  onRate = null,
  readOnly = false,
  size = 'md',
  showText = true,
  ratingsList = null
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  const starSizes = {
    xs: 'h-3.5 w-3.5',
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-7 w-7'
  };

  const iconSize = starSizes[size] || starSizes.md;
  const currentDisplay = hoverRating || rating;

  return (
    <div className="flex items-center space-x-1.5">
      <div className="flex items-center space-x-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= currentDisplay;

          return (
            <button
              key={star}
              type="button"
              disabled={readOnly}
              onClick={() => onRate && onRate(star)}
              onMouseEnter={() => !readOnly && setHoverRating(star)}
              onMouseLeave={() => !readOnly && setHoverRating(0)}
              className={`p-0.5 focus:outline-none transition-transform duration-150 ${
                !readOnly ? 'cursor-pointer hover:scale-125' : 'cursor-default'
              }`}
              title={!readOnly ? `Rate ${star} Star${star > 1 ? 's' : ''}` : `${rating} out of 5 stars`}
            >
              <Star
                className={`${iconSize} ${
                  isFilled
                    ? 'fill-amber-400 text-amber-400 drop-shadow-xs'
                    : 'fill-slate-200 text-slate-300'
                } transition-colors duration-150`}
              />
            </button>
          );
        })}
      </div>
      {showText && (
        <span className="text-xs font-bold text-slate-700">
          {rating > 0 ? rating.toFixed(1) : 'No ratings'}
        </span>
      )}
    </div>
  );
};

export const RatingBreakdown = ({ ratings = [] }) => {
  const total = ratings.length;
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  ratings.forEach((r) => {
    const val = r.rating;
    if (counts[val] !== undefined) {
      counts[val]++;
    }
  });

  return (
    <div className="space-y-2 w-full max-w-xs">
      {[5, 4, 3, 2, 1].map((star) => {
        const count = counts[star];
        const percent = total > 0 ? (count / total) * 100 : 0;

        return (
          <div key={star} className="flex items-center text-xs space-x-2">
            <span className="w-12 font-medium text-slate-600 flex items-center justify-end">
              {star} <Star className="h-3 w-3 fill-amber-400 text-amber-400 ml-0.5" />
            </span>
            <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200/50">
              <div
                className="bg-amber-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="w-8 text-right font-mono text-slate-400">{count}</span>
          </div>
        );
      })}
    </div>
  );
};

export default StarRating;
