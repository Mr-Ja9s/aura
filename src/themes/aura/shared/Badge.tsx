import { memo } from 'react';

interface BadgeProps {
  text: string;
  background?: string;
  color?: string;
}

function Badge({
  text,
  background = 'var(--color-primary, #000)',
  color = 'var(--color-text-inverse, #fff)',
}: BadgeProps) {
  return (
    <span
      role="status"
      style={{
        position: 'absolute',
        top: '0.75rem',
        left: '0.75rem',
        padding: '0.25rem 0.75rem',
        fontSize: '0.6875rem',
        fontWeight: 600,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        background,
        color,
      }}
    >
      {text}
    </span>
  );
}

export default memo(Badge);
