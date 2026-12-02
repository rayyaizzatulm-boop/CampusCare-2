import { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingDisplayProps {
  rating: number;
  size?: 'sm' | 'md';
}

export function StarRatingDisplay({ rating, size = 'sm' }: StarRatingDisplayProps) {
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  return (
    <div className="inline-flex items-center gap-1" aria-label={`Rating ${rating} dari 5 bintang`}>
      {[1, 2, 3, 4, 5].map((value) => {
        const filled = value <= rating;
        return (
          <Star
            key={value}
            className={`${iconSize} ${
              filled
                ? 'fill-[#D99B26] text-[#D99B26]'
                : 'fill-transparent text-[#CBD4CE]'
            }`}
          />
        );
      })}
    </div>
  );
}

const RATING_LABELS: Record<number, string> = {
  1: 'Sangat Kurang',
  2: 'Kurang',
  3: 'Cukup',
  4: 'Puas',
  5: 'Sangat Puas',
};

interface StarRatingInputProps {
  value: number | null;
  onChange: (rating: 1 | 2 | 3 | 4 | 5) => void;
  hasError?: boolean;
}

export function StarRatingInput({ value, onChange, hasError }: StarRatingInputProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const activeValue = hovered ?? value ?? 0;

  return (
    <div className="space-y-2.5">
      <div
        role="radiogroup"
        aria-label="Penilaian kepuasan layanan konseling 1 sampai 5 bintang"
        className={`inline-flex flex-wrap items-center gap-2 rounded-2xl border p-2.5 transition-colors ${
          hasError
            ? 'border-[#C94A4A] bg-[#FDF5F5]'
            : 'border-[#E1E7E0] bg-[#FAFBF9]'
        }`}
        onMouseLeave={() => setHovered(null)}
      >
        {([1, 2, 3, 4, 5] as const).map((starValue) => {
          const isActive = starValue <= activeValue;
          const isSelected = value === starValue;
          return (
            <button
              key={starValue}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${starValue} bintang - ${RATING_LABELS[starValue]}`}
              onClick={() => onChange(starValue)}
              onMouseEnter={() => setHovered(starValue)}
              className={`group flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A47] active:scale-95 ${
                isSelected
                  ? 'bg-[#FFF8E7] ring-1 ring-[#E3B552]'
                  : 'hover:bg-white'
              }`}
            >
              <Star
                className={`h-7 w-7 transition-colors duration-150 ${
                  isActive
                    ? 'fill-[#D99B26] text-[#D99B26]'
                    : 'fill-transparent text-[#B8C4BC] group-hover:text-[#D99B26]/70'
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="min-h-[20px] text-sm">
        {activeValue > 0 ? (
          <p className="font-medium text-[#2D5A47]">
            <span className="tabular-nums">{activeValue}/5</span>
            <span aria-hidden="true"> · </span>
            <span>{RATING_LABELS[activeValue]}</span>
          </p>
        ) : (
          <p className="text-[#6A7D74]">Pilih 1 sampai 5 bintang sesuai pengalamanmu</p>
        )}
      </div>
    </div>
  );
}
