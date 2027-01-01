import { Star } from 'lucide-react';
import { GOOGLE_RATING } from '@/data/companyConfig';

export const GoogleRating = () => (
  <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-lg">
    <span className="font-display text-5xl font-extrabold">{GOOGLE_RATING.stars}</span>
    <span>
      <span aria-hidden="true" className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="w-5 h-5 fill-parrot text-parrot" />
        ))}
      </span>
      <span className="block mt-1">out of 5, from {GOOGLE_RATING.count} Google reviews</span>
    </span>
  </p>
);
