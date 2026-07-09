import { memo } from 'react';
import type { ReactNode, CSSProperties } from 'react';

interface TextProps {
  children: ReactNode;
  as?: 'p' | 'span' | 'div' | 'label';
  style?: CSSProperties;
  className?: string;
}

function Text({ children, as: Tag = 'p', style, className }: TextProps) {
  return (
    <Tag className={className} style={style}>
      {children}
    </Tag>
  );
}

export default memo(Text);
