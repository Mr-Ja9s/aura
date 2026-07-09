import { memo } from 'react';
import type { ThemePackage } from '../types';
import { Container, Heading } from '../shared';

interface CollectionsSectionProps {
  theme: ThemePackage;
}

function CollectionsSection({ theme }: CollectionsSectionProps) {
  const { data, config, tokens } = theme;
  const col = data.collections;
  const colConfig = config.settings.collections;

  if (!col?.items?.length) return null;

  return (
    <section
      aria-label="Collections"
      style={{
        padding: `${tokens.spacing[16]} 0`,
        background: tokens.colors.backgroundAlt,
      }}
    >
      <Container maxWidth={tokens.maxWidth.content}>
        {col.title && (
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
            {col.title}
          </Heading>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing[12] }}>
          {col.items.map((item, i) => {
            const isReversed = colConfig.layout === 'alternating' && i % 2 === 1;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-label={`${item.name} — ${item.description ?? 'Shop Now'}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: tokens.spacing[12],
                  alignItems: 'center',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div
                  style={{
                    overflow: 'hidden',
                    order: isReversed ? 1 : 0,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    style={{
                      width: '100%',
                      aspectRatio: '4 / 5',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div
                  style={{
                    padding: tokens.spacing[8],
                    order: isReversed ? 0 : 1,
                  }}
                >
                  <h3
                    style={{
                      fontSize: tokens.typography.fontSize['2xl'],
                      fontWeight: tokens.typography.fontWeight.normal,
                      marginBottom: tokens.spacing[4],
                      letterSpacing: tokens.typography.letterSpacing.tight,
                    }}
                  >
                    {item.name}
                  </h3>
                  {colConfig.showDescription && item.description && (
                    <p
                      style={{
                        fontSize: tokens.typography.fontSize.base,
                        color: tokens.colors.textSecondary,
                        lineHeight: tokens.typography.lineHeight.relaxed,
                        marginBottom: tokens.spacing[6],
                      }}
                    >
                      {item.description}
                    </p>
                  )}
                  <span
                    style={{
                      fontSize: tokens.typography.fontSize.sm,
                      textTransform: 'uppercase',
                      letterSpacing: tokens.typography.letterSpacing.wider,
                      borderBottom: `1px solid ${tokens.colors.text}`,
                      paddingBottom: tokens.spacing[1],
                    }}
                  >
                    Shop Now
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default memo(CollectionsSection);
