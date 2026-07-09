import { memo } from 'react';
import type { ReactNode, CSSProperties } from 'react';

interface SectionProps {
  children: ReactNode;
  padding?: string;
  background?: string;
  style?: CSSProperties;
  as?: 'section' | 'div' | 'footer' | 'header' | 'nav' | 'article' | 'aside';
  id?: string;
  className?: string;
  'aria-label'?: string;
}

function Section({
  children,
  padding = '4rem 0',
  background,
  style,
  as: Tag = 'section',
  id,
  className,
  ...props
}: SectionProps) {
  return (
    <Tag id={id} className={className} style={{ padding, background, ...style }} {...props}>
      {children}
    </Tag>
  );
}

export default memo(Section);
