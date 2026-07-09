import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import BreadcrumbSection from '../components/BreadcrumbSection';
import ProductGallerySection from '../components/ProductGallerySection';
import ReviewsSection from '../components/ReviewsSection';
import RelatedProductsSection from '../components/RelatedProductsSection';
import NewsletterSection from '../components/NewsletterSection';
import FooterSection from '../components/FooterSection';

interface ProductProps {
  theme: ThemePackage;
}

function Product({ theme }: ProductProps) {
  const { data, tokens } = theme;
  const product = data.featuredProducts?.items?.[0];

  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <BreadcrumbSection theme={theme} />
        <section aria-label="Product details" style={{ padding: `${tokens.spacing[12]} 0` }}>
          <div
            style={{
              width: '100%',
              maxWidth: tokens.maxWidth.content,
              margin: '0 auto',
              padding: `0 ${tokens.spacing[6]}`,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: tokens.spacing[16],
            }}
          >
            <ProductGallerySection theme={theme} />
            <div>
              {data.page && (
                <>
                  <p
                    style={{
                      fontSize: tokens.typography.fontSize.xs,
                      textTransform: 'uppercase',
                      letterSpacing: tokens.typography.letterSpacing.wider,
                      color: tokens.colors.accent,
                      marginBottom: tokens.spacing[3],
                    }}
                  >
                    {product?.badge ?? 'New Arrival'}
                  </p>
                  <h1
                    style={{
                      fontSize: tokens.typography.fontSize['4xl'],
                      fontWeight: tokens.typography.fontWeight.normal,
                      marginBottom: tokens.spacing[3],
                      letterSpacing: tokens.typography.letterSpacing.tight,
                    }}
                  >
                    {data.page.title}
                  </h1>
                  {data.page.description && (
                    <p
                      style={{
                        fontSize: tokens.typography.fontSize.base,
                        color: tokens.colors.textSecondary,
                        lineHeight: tokens.typography.lineHeight.relaxed,
                        marginBottom: tokens.spacing[6],
                      }}
                    >
                      {data.page.description}
                    </p>
                  )}
                </>
              )}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: tokens.spacing[3],
                  marginBottom: tokens.spacing[8],
                }}
              >
                <span
                  style={{
                    fontSize: tokens.typography.fontSize['3xl'],
                    fontWeight: tokens.typography.fontWeight.medium,
                  }}
                >
                  ${product?.price ?? 890}
                </span>
                {product?.comparePrice && (
                  <span
                    style={{
                      fontSize: tokens.typography.fontSize.lg,
                      textDecoration: 'line-through',
                      color: tokens.colors.textMuted,
                    }}
                  >
                    ${product.comparePrice}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: tokens.spacing[6] }}>
                <h2
                  style={{
                    fontSize: tokens.typography.fontSize.xs,
                    textTransform: 'uppercase',
                    letterSpacing: tokens.typography.letterSpacing.wider,
                    marginBottom: tokens.spacing[2],
                  }}
                >
                  Size
                </h2>
                <div role="radiogroup" aria-label="Select size" style={{ display: 'flex', gap: tokens.spacing[2] }}>
                  {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={size === 'M'}
                      aria-label={`Size ${size}`}
                      style={{
                        width: 48,
                        height: 48,
                        border:
                          size === 'M'
                            ? `2px solid ${tokens.colors.text}`
                            : `1px solid ${tokens.colors.border}`,
                        background: tokens.colors.background,
                        fontSize: tokens.typography.fontSize.sm,
                        cursor: 'pointer',
                        color: tokens.colors.text,
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: tokens.spacing[8] }}>
                <h2
                  style={{
                    fontSize: tokens.typography.fontSize.xs,
                    textTransform: 'uppercase',
                    letterSpacing: tokens.typography.letterSpacing.wider,
                    marginBottom: tokens.spacing[2],
                  }}
                >
                  Color
                </h2>
                <div role="radiogroup" aria-label="Select color" style={{ display: 'flex', gap: tokens.spacing[3] }}>
                  {['Black', 'Gray', 'Gold', 'White'].map((colorName, i) => {
                    const hex = ['#000', '#555', '#8b7355', '#fff'][i];
                    return (
                      <button
                        key={colorName}
                        type="button"
                        role="radio"
                        aria-checked={i === 0}
                        aria-label={colorName}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          background: hex,
                          border:
                            hex === '#fff'
                              ? `2px solid ${tokens.colors.border}`
                              : '2px solid transparent',
                          outline:
                            i === 0 ? `2px solid ${tokens.colors.text}` : undefined,
                          outlineOffset: 2,
                          cursor: 'pointer',
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                style={{
                  width: '100%',
                  padding: tokens.spacing[4],
                  background: tokens.colors.primary,
                  color: tokens.colors.textInverse,
                  fontSize: tokens.typography.fontSize.sm,
                  fontWeight: tokens.typography.fontWeight.medium,
                  letterSpacing: tokens.typography.letterSpacing.wider,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  border: 'none',
                  marginBottom: tokens.spacing[4],
                }}
              >
                Add to Cart
              </button>

              <button
                type="button"
                style={{
                  width: '100%',
                  padding: tokens.spacing[4],
                  border: `1px solid ${tokens.colors.border}`,
                  background: tokens.colors.background,
                  fontSize: tokens.typography.fontSize.sm,
                  letterSpacing: tokens.typography.letterSpacing.wider,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  color: tokens.colors.text,
                }}
              >
                Add to Wishlist
              </button>

              <div
                style={{
                  marginTop: tokens.spacing[8],
                  paddingTop: tokens.spacing[8],
                  borderTop: `1px solid ${tokens.colors.border}`,
                  fontSize: tokens.typography.fontSize.sm,
                  color: tokens.colors.textSecondary,
                  lineHeight: 2,
                }}
              >
                <p>✓ Free shipping on orders over $200</p>
                <p>✓ Free returns within 30 days</p>
                <p>✓ Secure checkout</p>
              </div>
            </div>
          </div>
        </section>
        <RelatedProductsSection theme={theme} />
        <ReviewsSection theme={theme} />
        {theme.data.newsletter && <NewsletterSection theme={theme} />}
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Product);
