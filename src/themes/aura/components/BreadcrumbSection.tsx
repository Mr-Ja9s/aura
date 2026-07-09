import { memo } from 'react';
import type { ThemePackage } from '../types';

interface BreadcrumbSectionProps {
  theme: ThemePackage;
}

function BreadcrumbSection({ theme }: BreadcrumbSectionProps) {
  const { data, tokens } = theme;
  const items = data.breadcrumb?.items;

  if (!items?.length) return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: tokens.spacing[2],
          padding: `${tokens.spacing[6]} ${tokens.spacing[8]} 0`,
          fontSize: tokens.typography.fontSize.sm,
          color: tokens.colors.textMuted,
          width: '100%',
          maxWidth: tokens.maxWidth.content,
          margin: '0 auto',
        }}
      >
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li
              key={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: tokens.spacing[2],
              }}
            >
              {i > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span aria-current="page" style={{ color: tokens.colors.textSecondary }}>
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  style={{
                    color: 'inherit',
                    textDecoration: 'none',
                    transition: `color ${tokens.transitions.fast}`,
                  }}
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default memo(BreadcrumbSection);
