import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import FooterSection from '../components/FooterSection';

interface TermsProps {
  theme: ThemePackage;
}

function Terms({ theme }: TermsProps) {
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
              Terms of Service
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
              <section aria-labelledby="terms-1">
                <h2 id="terms-1" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>1. Acceptance of Terms</h2>
                <p>By accessing and using this website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
              </section>
              <section aria-labelledby="terms-2">
                <h2 id="terms-2" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>2. Products and Pricing</h2>
                <p>All prices are listed in USD and are subject to change without notice. We reserve the right to modify or discontinue any product without prior notice.</p>
              </section>
              <section aria-labelledby="terms-3">
                <h2 id="terms-3" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>3. Orders</h2>
                <p>We reserve the right to refuse or cancel any order. In the event of a pricing error, we will notify you and cancel the order with a full refund.</p>
              </section>
              <section aria-labelledby="terms-4">
                <h2 id="terms-4" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>4. Intellectual Property</h2>
                <p>All content on this website, including designs, text, and images, is the property of Aura and may not be reproduced without written permission.</p>
              </section>
              <section aria-labelledby="terms-5">
                <h2 id="terms-5" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>5. Contact</h2>
                <p>For questions regarding these terms, please contact us at legal@aurastore.com.</p>
              </section>
            </div>
          </div>
        </article>
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Terms);
