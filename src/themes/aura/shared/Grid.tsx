import { memo } from 'react';
import type { ReactNode, CSSProperties } from 'react';

interface GridProps {
  children: ReactNode;
  columns?: number;
  columnsMobile?: number;
  gap?: string;
  style?: CSSProperties;
  as?: 'div' | 'ul' | 'ol';
  className?: string;
  role?: string;
}

function Grid({
  children,
  columns,
  columnsMobile,
  gap = '1.5rem',
  style,
  as: Tag = 'div',
  className,
  role,
}: GridProps) {
  return (
    <Tag
      role={role}
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: columns ? `repeat(${columns}, 1fr)` : undefined,
        gap,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

export default memo(Grid);
