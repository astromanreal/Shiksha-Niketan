import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
}

export function StarRating({
  rating,
  size = 'sm',
  showValue = false,
}: StarRatingProps) {
  const iconSize =
    size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const rounded = Math.round(rating);

  return (
    <span
      className="inline-flex items-center gap-1"
      aria-label={`Rated ${rating.toFixed(1)} out of 5 stars`}
    >
      <span className="inline-flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((index) => (
          <Star
            key={index}
            className={`${iconSize} ${
              index <= rounded
                ? 'fill-[#F59E0B] text-[#F59E0B]'
                : 'fill-transparent text-[#D6D3C9] dark:text-[#475569]'
            }`}
            aria-hidden="true"
          />
        ))}
      </span>
      {showValue && (
        <span className="ml-1 font-semibold text-[#1D2433] dark:text-[#F3F4F6] tabular-nums">
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  );
}
