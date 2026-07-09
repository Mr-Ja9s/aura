import { memo } from 'react';
import type { ThemePackage } from '../types';
import { Container, Heading, ProductCard } from '../shared';

interface FeaturedProductsSectionProps {
  theme: ThemePackage;
}

function FeaturedProductsSection({ theme }: FeaturedProductsSectionProps) {
  const { data, config, tokens } = theme;
  const fp = data.featuredProducts;

  if (!fp?.items?.length) return null;

  const cardStyle = config.settings.layout.productCardStyle as 'standard' | 'minimal' | 'hover';

  return (
    <section aria-label="Featured Products" style={{ padding: `${tokens.spacing[16]} 0` }}>
      <Container maxWidth={tokens.maxWidth.content}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: tokens.spacing[10],
          }}
        >
          {fp.title && (
            <Heading
              level={2}
              style={{
                fontSize: tokens.typography.fontSize['3xl'],
                letterSpacing: tokens.typography.letterSpacing.tight,
                fontWeight: tokens.typography.fontWeight.normal,
              }}
            >
              {fp.title}
            </Heading>
          )}
          <a
            href="/collection/all"
            style={{
              fontSize: tokens.typography.fontSize.sm,
              textTransform: 'uppercase',
              letterSpacing: tokens.typography.letterSpacing.wider,
              color: tokens.colors.text,
              opacity: 0.6,
              textDecoration: 'none',
            }}
          >
            View All →
          </a>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(fp.items.length, 4)}, 1fr)`,
            gap: tokens.spacing[6],
          }}
        >
          {fp.items.map((product) => (
            <ProductCard key={product.id} product={product} cardStyle={cardStyle} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default memo(FeaturedProductsSection);
