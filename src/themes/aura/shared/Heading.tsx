import { memo } from 'react';
import type { ReactNode, CSSProperties } from 'react';

interface HeadingProps {
  children: ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  style?: CSSProperties;
  className?: string;
  id?: string;
}

const HEADING_TAGS = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' } as const;

function Heading({ children, level = 2, style, className, id }: HeadingProps) {
  const Tag = HEADING_TAGS[level];

  return (
    <Tag id={id} className={className} style={style}>
      {children}
    </Tag>
  );
}

export default memo(Heading);
