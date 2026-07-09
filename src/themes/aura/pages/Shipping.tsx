import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import FooterSection from '../components/FooterSection';

interface ShippingProps {
  theme: ThemePackage;
}

function Shipping({ theme }: ShippingProps) {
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
              Shipping Information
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
              <section aria-labelledby="shipping-1">
                <h2 id="shipping-1" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>Domestic Shipping</h2>
                <p>Free standard shipping on all orders over $200. Standard delivery takes 3-5 business days. Express shipping (1-2 business days) is available for $15.</p>
              </section>
              <section aria-labelledby="shipping-2">
                <h2 id="shipping-2" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>International Shipping</h2>
                <p>We ship worldwide. International orders are delivered within 5-10 business days. Duties and taxes are calculated at checkout and are included in the total price.</p>
              </section>
              <section aria-labelledby="shipping-3">
                <h2 id="shipping-3" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>Order Tracking</h2>
                <p>Once your order ships, you will receive a confirmation email with a tracking number. You can track your order at any time from your account dashboard.</p>
              </section>
              <section aria-labelledby="shipping-4">
                <h2 id="shipping-4" style={{ fontSize: tokens.typography.fontSize.xl, color: tokens.colors.text, marginBottom: tokens.spacing[3], fontWeight: tokens.typography.fontWeight.normal }}>Shipping Restrictions</h2>
                <p>We currently do not ship to P.O. boxes or APO/FPO addresses. Some items may be restricted for international shipping due to local regulations.</p>
              </section>
            </div>
          </div>
        </article>
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Shipping);
