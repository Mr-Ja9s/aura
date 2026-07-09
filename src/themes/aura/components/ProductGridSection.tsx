import { memo } from 'react';
import type { ThemePackage } from '../types';
import { Container, Heading, ProductCard } from '../shared';

interface ProductGridSectionProps {
  theme: ThemePackage;
}

function ProductGridSection({ theme }: ProductGridSectionProps) {
  const { data, tokens } = theme;
  const pg = data.productGrid;

  if (!pg?.items?.length) return null;

  return (
    <section aria-label="Product grid" style={{ padding: `${tokens.spacing[16]} 0` }}>
      <Container maxWidth={tokens.maxWidth.content}>
        {pg.title && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: tokens.spacing[6],
              paddingBottom: tokens.spacing[4],
              borderBottom: `1px solid ${tokens.colors.border}`,
            }}
          >
            <div>
              <Heading
                level={1}
                style={{
                  fontSize: tokens.typography.fontSize['2xl'],
                  fontWeight: tokens.typography.fontWeight.normal,
                  letterSpacing: tokens.typography.letterSpacing.tight,
                }}
              >
                {pg.title}
              </Heading>
              {pg.total !== undefined && (
                <span
                  style={{
                    fontSize: tokens.typography.fontSize.sm,
                    color: tokens.colors.textSecondary,
                  }}
                >
                  {pg.total} products
                </span>
              )}
            </div>
            <select
              aria-label="Sort by"
              style={{
                padding: `${tokens.spacing[2]} ${tokens.spacing[4]}`,
                border: `1px solid ${tokens.colors.border}`,
                borderRadius: tokens.radii.base,
                background: tokens.colors.background,
                fontSize: tokens.typography.fontSize.sm,
                color: tokens.colors.text,
              }}
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: pg.filters?.length ? '220px 1fr' : '1fr',
            gap: tokens.spacing[8],
          }}
        >
          {pg.filters?.length ? (
            <aside aria-label="Filters">
              {pg.filters.map((group) => (
                <fieldset
                  key={group.label}
                  style={{
                    border: 'none',
                    padding: 0,
                    margin: 0,
                    marginBottom: tokens.spacing[6],
                  }}
                >
                  <legend
                    style={{
                      fontSize: tokens.typography.fontSize.sm,
                      fontWeight: tokens.typography.fontWeight.medium,
                      textTransform: 'uppercase',
                      letterSpacing: tokens.typography.letterSpacing.wide,
                      marginBottom: tokens.spacing[3],
                    }}
                  >
                    {group.label}
                  </legend>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: tokens.spacing[2],
                    }}
                  >
                    {group.options.map((opt) => (
                      <label
                        key={opt.value}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: tokens.spacing[2],
                          fontSize: tokens.typography.fontSize.sm,
                          color: tokens.colors.textSecondary,
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          value={opt.value}
                          style={{ accentColor: tokens.colors.primary }}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </aside>
          ) : null}

          <div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${pg.filters?.length ? 3 : 3}, 1fr)`,
                gap: tokens.spacing[6],
              }}
            >
              {pg.items.map((product) => (
                <ProductCard key={product.id} product={product} cardStyle="standard" />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default memo(ProductGridSection);
