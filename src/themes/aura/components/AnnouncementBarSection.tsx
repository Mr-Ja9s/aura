import { memo } from 'react';
import type { ThemePackage } from '../types';

interface AnnouncementBarSectionProps {
  theme: ThemePackage;
}

function AnnouncementBarSection({ theme }: AnnouncementBarSectionProps) {
  const { data, tokens } = theme;
  const bar = data.announcementBar;
  if (!bar) return null;

  return (
    <div
      role="alert"
      style={{
        background: 'var(--color-primary, #000)',
        color: '#fff',
        textAlign: 'center',
        padding: `${tokens.spacing[2]} ${tokens.spacing[4]}`,
        fontSize: tokens.typography.fontSize.xs,
        letterSpacing: tokens.typography.letterSpacing.wider,
        textTransform: 'uppercase',
      }}
    >
      <span>{bar.text}</span>
      {bar.link && (
        <a
          href={bar.link.href}
          style={{
            color: 'inherit',
            textDecoration: 'underline',
            marginLeft: tokens.spacing[3],
            opacity: 0.8,
            transition: `opacity ${tokens.transitions.fast}`,
          }}
        >
          {bar.link.label}
        </a>
      )}
    </div>
  );
}

export default memo(AnnouncementBarSection);
