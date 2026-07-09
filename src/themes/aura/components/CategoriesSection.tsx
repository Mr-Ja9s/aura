import { memo } from 'react';
import type { ThemePackage } from '../types';
import { Container, Heading } from '../shared';

interface CategoriesSectionProps {
  theme: ThemePackage;
}

function CategoriesSection({ theme }: CategoriesSectionProps) {
  const { data, tokens } = theme;
  const cat = data.categories;

  if (!cat?.items?.length) return null;

  return (
    <section
      aria-label="Shop by Category"
      style={{
        padding: `${tokens.spacing[16]} 0`,
        background: tokens.colors.background,
      }}
    >
      <Container maxWidth={tokens.maxWidth.content}>
        {cat.title && (
          <Heading
            level={2}
            style={{
              fontSize: tokens.typography.fontSize['3xl'],
              textAlign: 'center',
              marginBottom: tokens.spacing[12],
              letterSpacing: tokens.typography.letterSpacing.tight,
              fontWeight: tokens.typography.fontWeight.normal,
            }}
          >
            {cat.title}
          </Heading>
        )}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(cat.items.length, 4)}, 1fr)`,
            gap: tokens.spacing[6],
          }}
        >
          {cat.items.map((c) => (
            <a
              key={c.href}
              href={c.href}
              aria-label={`${c.name}${c.count !== undefined ? ` — ${c.count} products` : ''}`}
              style={{
                position: 'relative',
                overflow: 'hidden',
                aspectRatio: '3 / 4',
                display: 'block',
                textDecoration: 'none',
                color: '#fff',
              }}
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: `transform ${tokens.transitions.smooth}`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
                }}
                aria-hidden="true"
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: tokens.spacing[6],
                }}
              >
                <h3
                  style={{
                    fontSize: tokens.typography.fontSize.lg,
                    fontWeight: tokens.typography.fontWeight.medium,
                    marginBottom: tokens.spacing[1],
                  }}
                >
                  {c.name}
                </h3>
                {c.count !== undefined && (
                  <span
                    style={{
                      fontSize: tokens.typography.fontSize.sm,
                      opacity: 0.7,
                    }}
                  >
                    {c.count} products
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default memo(CategoriesSection);
