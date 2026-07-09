import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import NewsletterSection from '../components/NewsletterSection';
import FooterSection from '../components/FooterSection';

interface AboutProps {
  theme: ThemePackage;
}

function About({ theme }: AboutProps) {
  const { data, tokens } = theme;

  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <article style={{ padding: `${tokens.spacing[16]} 0` }}>
          <div
            style={{
              width: '100%',
              maxWidth: tokens.maxWidth.narrow,
              margin: '0 auto',
              padding: `0 ${tokens.spacing[6]}`,
            }}
          >
            <h1
              style={{
                fontSize: tokens.typography.fontSize['5xl'],
                fontWeight: tokens.typography.fontWeight.light,
                marginBottom: tokens.spacing[6],
                letterSpacing: tokens.typography.letterSpacing.tight,
              }}
            >
              About Aura
            </h1>
            <p
              style={{
                fontSize: tokens.typography.fontSize.lg,
                lineHeight: tokens.typography.lineHeight.relaxed,
                color: tokens.colors.textSecondary,
                marginBottom: tokens.spacing[8],
              }}
            >
              Founded on the belief that fashion should feel as good as it looks. Aura is a
              destination for thoughtfully crafted pieces that transcend seasons and trends.
            </p>
            <p
              style={{
                fontSize: tokens.typography.fontSize.base,
                lineHeight: tokens.typography.lineHeight.relaxed,
                color: tokens.colors.textSecondary,
                marginBottom: tokens.spacing[6],
              }}
            >
              We work directly with mills and artisans across Italy, Japan, and Portugal to source
              the finest materials. Every piece is designed in our New York studio with an
              unwavering commitment to quality, fit, and timeless aesthetics.
            </p>
            <p
              style={{
                fontSize: tokens.typography.fontSize.base,
                lineHeight: tokens.typography.lineHeight.relaxed,
                color: tokens.colors.textSecondary,
                marginBottom: tokens.spacing[12],
              }}
            >
              Our approach is minimal by nature — we produce in small batches, reduce waste, and
              prioritize longevity over volume. Because true luxury is not about more, but about
              better.
            </p>
            <div
              style={{
                width: '100%',
                aspectRatio: '16 / 9',
                overflow: 'hidden',
                background: tokens.colors.backgroundAlt,
              }}
            >
              <img
                src={data.content?.image ?? 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80'}
                alt="Aura Studio"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </article>
        {data.newsletter && <NewsletterSection theme={theme} />}
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(About);
