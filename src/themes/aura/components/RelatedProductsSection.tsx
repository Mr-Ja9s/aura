import { memo } from 'react';
import type { ThemePackage } from '../types';
import { Container, Heading, ProductCard } from '../shared';

interface RelatedProductsSectionProps {
  theme: ThemePackage;
}

function RelatedProductsSection({ theme }: RelatedProductsSectionProps) {
  const { data, tokens } = theme;
  const rp = data.relatedProducts;

  if (!rp?.items?.length) return null;

  return (
    <section
      aria-label="Related Products"
      style={{
        padding: `${tokens.spacing[16]} 0`,
        background: tokens.colors.backgroundAlt,
      }}
    >
      <Container maxWidth={tokens.maxWidth.content}>
        {rp.title && (
          <Heading
            level={2}
            style={{
              fontSize: tokens.typography.fontSize['2xl'],
              fontWeight: tokens.typography.fontWeight.normal,
              marginBottom: tokens.spacing[8],
              letterSpacing: tokens.typography.letterSpacing.tight,
            }}
          >
            {rp.title}
          </Heading>
        )}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(rp.items.length, 4)}, 1fr)`,
            gap: tokens.spacing[6],
          }}
        >
          {rp.items.map((product) => (
            <ProductCard key={product.id} product={product} cardStyle="standard" />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default memo(RelatedProductsSection);
