import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import FooterSection from '../components/FooterSection';

interface NotFoundProps {
  theme: ThemePackage;
}

function NotFound({ theme }: NotFoundProps) {
  const { tokens } = theme;

  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <section
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
            textAlign: 'center',
            padding: tokens.spacing[16],
          }}
        >
          <div>
            <h1
              style={{
                fontSize: tokens.typography.fontSize['7xl'],
                fontWeight: tokens.typography.fontWeight.light,
                letterSpacing: tokens.typography.letterSpacing.tight,
                marginBottom: tokens.spacing[4],
              }}
            >
              404
            </h1>
            <p
              style={{
                fontSize: tokens.typography.fontSize.lg,
                color: tokens.colors.textSecondary,
                marginBottom: tokens.spacing[8],
              }}
            >
              The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
            </p>
            <a
              href="/"
              style={{
                display: 'inline-block',
                padding: `${tokens.spacing[4]} ${tokens.spacing[10]}`,
                background: tokens.colors.primary,
                color: tokens.colors.textInverse,
                fontSize: tokens.typography.fontSize.sm,
                fontWeight: tokens.typography.fontWeight.medium,
                letterSpacing: tokens.typography.letterSpacing.wider,
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              Back to Home
            </a>
          </div>
        </section>
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(NotFound);
