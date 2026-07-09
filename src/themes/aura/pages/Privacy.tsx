import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import FooterSection from '../components/FooterSection';

interface PrivacyProps {
  theme: ThemePackage;
}

function Privacy({ theme }: PrivacyProps) {
  const { tokens } = theme;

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
                fontSize: tokens.typography.fontSize['4xl'],
                fontWeight: tokens.typography.fontWeight.light,
                marginBottom: tokens.spacing[2],
                letterSpacing: tokens.typography.letterSpacing.tight,
              }}
            >
              Privacy Policy
            </h1>
            <p
              style={{
                fontSize: tokens.typography.fontSize.sm,
                color: tokens.colors.textMuted,
                marginBottom: tokens.spacing[8],
              }}
            >
              Last updated: January 2026
            </p>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: tokens.spacing[6],
                fontSize: tokens.typography.fontSize.base,
                lineHeight: tokens.typography.lineHeight.relaxed,
                color: tokens.colors.textSecondary,
              }}
            >
              <section aria-labelledby="privacy-1">
                <h2 id="privacy-1" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>
                  1. Information We Collect
                </h2>
                <p>We collect information you provide directly to us, including your name, email address, shipping address, payment information, and phone number when you make a purchase or create an account.</p>
              </section>
              <section aria-labelledby="privacy-2">
                <h2 id="privacy-2" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>
                  2. How We Use Your Information
                </h2>
                <p>We use your information to process orders, provide customer support, send order updates, and personalize your shopping experience.</p>
              </section>
              <section aria-labelledby="privacy-3">
                <h2 id="privacy-3" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>
                  3. Information Sharing
                </h2>
                <p>We do not sell your personal information. We may share your data with trusted service providers who assist in operating our website and processing transactions.</p>
              </section>
              <section aria-labelledby="privacy-4">
                <h2 id="privacy-4" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>
                  4. Security
                </h2>
                <p>We implement industry-standard security measures including SSL encryption and secure payment processing.</p>
              </section>
              <section aria-labelledby="privacy-5">
                <h2 id="privacy-5" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>
                  5. Contact
                </h2>
                <p>For questions about this policy, please contact us at privacy@aurastore.com.</p>
              </section>
            </div>
          </div>
        </article>
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Privacy);
