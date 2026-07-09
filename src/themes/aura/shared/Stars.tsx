import { memo } from 'react';

interface StarsProps {
  rating: number;
  size?: string;
  color?: string;
}

const STAR_VALUES = [1, 2, 3, 4, 5];

function Stars({ rating, size = '0.875rem', color = 'var(--color-primary, #000)' }: StarsProps) {
  return (
    <div
      role="img"
      aria-label={`${rating} out of 5 stars`}
      style={{ display: 'flex', gap: '0.125rem' }}
    >
      {STAR_VALUES.map((star) => (
        <span key={star} style={{ fontSize: size, color }} aria-hidden="true">
          {star <= rating ? '\u2605' : '\u2606'}
        </span>
      ))}
    </div>
  );
}

export default memo(Stars);
