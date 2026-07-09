import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import FeaturedProductsSection from '../components/FeaturedProductsSection';
import NewsletterSection from '../components/NewsletterSection';
import FooterSection from '../components/FooterSection';

interface WishlistProps {
  theme: ThemePackage;
}

function Wishlist({ theme }: WishlistProps) {
  const { data, tokens } = theme;

  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <section style={{ padding: `${tokens.spacing[16]} 0 0` }}>
          <div
            style={{
              width: '100%',
              maxWidth: tokens.maxWidth.content,
              margin: '0 auto',
              padding: `0 ${tokens.spacing[6]}`,
            }}
          >
            <h1
              style={{
                fontSize: tokens.typography.fontSize['3xl'],
                fontWeight: tokens.typography.fontWeight.normal,
                marginBottom: tokens.spacing[2],
                letterSpacing: tokens.typography.letterSpacing.tight,
              }}
            >
              Your Wishlist
            </h1>
            <p
              style={{
                fontSize: tokens.typography.fontSize.base,
                color: tokens.colors.textSecondary,
                marginBottom: tokens.spacing[8],
              }}
            >
              Items you love, saved for later.
            </p>
          </div>
        </section>
        <FeaturedProductsSection theme={theme} />
        {data.newsletter && <NewsletterSection theme={theme} />}
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Wishlist);
