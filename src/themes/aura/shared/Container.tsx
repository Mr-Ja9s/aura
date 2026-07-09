import { memo } from 'react';
import type { ReactNode, CSSProperties } from 'react';

interface ContainerProps {
  children: ReactNode;
  maxWidth?: string;
  padding?: string;
  style?: CSSProperties;
  className?: string;
}

function Container({
  children,
  maxWidth = 'var(--content-max, 1280px)',
  padding = '0 1.5rem',
  style,
  className,
}: ContainerProps) {
  return (
    <div
      className={className}
      style={{
        width: '100%',
        maxWidth,
        margin: '0 auto',
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default memo(Container);
