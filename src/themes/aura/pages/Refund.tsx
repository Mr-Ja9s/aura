import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import FooterSection from '../components/FooterSection';

interface RefundProps {
  theme: ThemePackage;
}

function Refund({ theme }: RefundProps) {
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
              Refund Policy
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
              <section aria-labelledby="refund-1">
                <h2 id="refund-1" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>Returns</h2>
                <p>We accept returns within 30 days of delivery. Items must be unworn, unwashed, and with all tags attached. Final sale items are not eligible for return.</p>
              </section>
              <section aria-labelledby="refund-2">
                <h2 id="refund-2" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>Refunds</h2>
                <p>Once we receive your return, we will inspect the item and notify you of the status of your refund. Approved refunds will be processed within 5-7 business days.</p>
              </section>
              <section aria-labelledby="refund-3">
                <h2 id="refund-3" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>Exchanges</h2>
                <p>For size exchanges, please initiate a return and place a new order. This ensures the fastest processing time and availability.</p>
              </section>
              <section aria-labelledby="refund-4">
                <h2 id="refund-4" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>Shipping Costs</h2>
                <p>Return shipping is free within the United States. International return shipping costs are the responsibility of the customer.</p>
              </section>
            </div>
          </div>
        </article>
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Refund);
