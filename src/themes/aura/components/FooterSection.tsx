import { memo, useCallback } from 'react';
import type { ThemePackage } from '../types';

interface FooterSectionProps {
  theme: ThemePackage;
}

const COLUMNS = {
  shop: [
    { label: 'New In', href: '/category/new-in' },
    { label: 'Clothing', href: '/category/clothing' },
    { label: 'Shoes', href: '/category/shoes' },
    { label: 'Accessories', href: '/category/accessories' },
    { label: 'Sale', href: '/category/sale' },
  ],
  support: [
    { label: 'Contact', href: '/contact' },
    { label: 'Shipping', href: '/shipping' },
    { label: 'Returns', href: '/refund' },
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'FAQ', href: '/faq' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
} as const;

function LinkList({ links }: { links: readonly { label: string; href: string }[] }) {
  return (
    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-text-secondary, #666)',
              textDecoration: 'none',
              transition: 'color 150ms cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

const MemoLinkList = memo(LinkList);

function FooterSection({ theme }: FooterSectionProps) {
  const { data, config, tokens } = theme;
  const style = config.settings.layout.footerStyle;
  const footer = config.settings.footer;
  const social = config.settings.social;
  const store = data.store;
  const year = new Date().getFullYear();

  if (style === 'minimal') {
    return (
      <footer
        style={{
          borderTop: `1px solid ${tokens.colors.border}`,
          padding: tokens.spacing[8],
          textAlign: 'center',
          fontSize: tokens.typography.fontSize.sm,
          color: tokens.colors.textMuted,
        }}
      >
        <p>&copy; {year} {store.name}. All rights reserved.</p>
      </footer>
    );
  }

  if (style === 'simple') {
    return (
      <footer
        style={{
          borderTop: `1px solid ${tokens.colors.border}`,
          padding: `${tokens.spacing[12]} ${tokens.spacing[8]}`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: tokens.maxWidth.content,
            margin: '0 auto',
            padding: `0 ${tokens.spacing[6]}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <a
            href={store.url}
            style={{
              fontSize: tokens.typography.fontSize.xl,
              fontWeight: tokens.typography.fontWeight.medium,
              letterSpacing: tokens.typography.letterSpacing.tight,
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            {store.name}
          </a>
          <nav aria-label="Footer navigation">
            <div style={{ display: 'flex', gap: tokens.spacing[6] }}>
              {COLUMNS.company.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    fontSize: tokens.typography.fontSize.sm,
                    color: tokens.colors.text,
                    opacity: 0.6,
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
          {footer.showSocial && (
            <nav aria-label="Social links">
              <div style={{ display: 'flex', gap: tokens.spacing[4] }}>
                {Object.entries(social).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    aria-label={`Follow us on ${platform}`}
                    style={{
                      fontSize: tokens.typography.fontSize.sm,
                      color: tokens.colors.text,
                      opacity: 0.5,
                      textDecoration: 'none',
                      textTransform: 'capitalize',
                    }}
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </div>
        <div
          style={{
            textAlign: 'center',
            marginTop: tokens.spacing[8],
            fontSize: tokens.typography.fontSize.xs,
            color: tokens.colors.textMuted,
          }}
        >
          &copy; {year} {store.name}. All rights reserved.
        </div>
      </footer>
    );
  }

  return (
    <footer
      style={{
        borderTop: `1px solid ${tokens.colors.border}`,
        background: tokens.colors.backgroundAlt,
        padding: `${tokens.spacing[16]} ${tokens.spacing[8]} ${tokens.spacing[8]}`,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: tokens.maxWidth.content,
          margin: '0 auto',
          padding: `0 ${tokens.spacing[6]}`,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: tokens.spacing[8],
            marginBottom: tokens.spacing[12],
          }}
        >
          <div>
            <a
              href={store.url}
              style={{
                fontSize: tokens.typography.fontSize.xl,
                fontWeight: tokens.typography.fontWeight.medium,
                letterSpacing: tokens.typography.letterSpacing.tight,
                textDecoration: 'none',
                color: 'inherit',
                display: 'block',
                marginBottom: tokens.spacing[4],
              }}
            >
              {store.name}
            </a>
            {store.description && (
              <p
                style={{
                  fontSize: tokens.typography.fontSize.sm,
                  lineHeight: tokens.typography.lineHeight.relaxed,
                  color: tokens.colors.textSecondary,
                  marginBottom: tokens.spacing[6],
                }}
              >
                {store.description}
              </p>
            )}
            {footer.showSocial && (
              <nav aria-label="Social links">
                <div style={{ display: 'flex', gap: tokens.spacing[3] }}>
                  {Object.entries(social).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      aria-label={`Follow us on ${platform}`}
                      style={{
                        width: 36,
                        height: 36,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${tokens.colors.border}`,
                        fontSize: tokens.typography.fontSize.sm,
                        color: tokens.colors.text,
                        opacity: 0.6,
                        textDecoration: 'none',
                        textTransform: 'capitalize',
                        transition: `opacity ${tokens.transitions.fast}`,
                      }}
                    >
                      {platform.charAt(0).toUpperCase()}
                    </a>
                  ))}
                </div>
              </nav>
            )}
          </div>

          <div>
            <h4
              style={{
                fontSize: tokens.typography.fontSize.sm,
                fontWeight: tokens.typography.fontWeight.semibold,
                textTransform: 'uppercase',
                letterSpacing: tokens.typography.letterSpacing.wide,
                marginBottom: tokens.spacing[4],
              }}
            >
              Shop
            </h4>
            <MemoLinkList links={COLUMNS.shop} />
          </div>

          <div>
            <h4
              style={{
                fontSize: tokens.typography.fontSize.sm,
                fontWeight: tokens.typography.fontWeight.semibold,
                textTransform: 'uppercase',
                letterSpacing: tokens.typography.letterSpacing.wide,
                marginBottom: tokens.spacing[4],
              }}
            >
              Support
            </h4>
            <MemoLinkList links={COLUMNS.support} />
          </div>

          <div>
            <h4
              style={{
                fontSize: tokens.typography.fontSize.sm,
                fontWeight: tokens.typography.fontWeight.semibold,
                textTransform: 'uppercase',
                letterSpacing: tokens.typography.letterSpacing.wide,
                marginBottom: tokens.spacing[4],
              }}
            >
              Company
            </h4>
            <MemoLinkList links={COLUMNS.company} />
          </div>
        </div>

        <div
          style={{
            borderTop: `1px solid ${tokens.colors.border}`,
            paddingTop: tokens.spacing[6],
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: tokens.typography.fontSize.xs,
            color: tokens.colors.textMuted,
          }}
        >
          <p>&copy; {year} {store.name}. All rights reserved.</p>
          {footer.showPaymentIcons && (
            <div style={{ display: 'flex', gap: tokens.spacing[3] }}>
              <span>Visa</span>
              <span>MC</span>
              <span>Amex</span>
              <span>PayPal</span>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

export default memo(FooterSection);
