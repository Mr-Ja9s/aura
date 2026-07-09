import { memo } from 'react';
import type { ThemePackage } from '../types';
import { Container, Stars } from '../shared';

interface ReviewsSectionProps {
  theme: ThemePackage;
}

function ReviewsSection({ theme }: ReviewsSectionProps) {
  const { data, tokens } = theme;
  const rev = data.reviews;

  if (!rev?.items?.length) return null;

  return (
    <section aria-label="Customer Reviews" style={{ padding: `${tokens.spacing[16]} 0` }}>
      <Container maxWidth={tokens.maxWidth.narrow}>
        {rev.averageRating !== undefined && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: tokens.spacing[4],
              marginBottom: tokens.spacing[8],
            }}
          >
            <div>
              <span
                style={{
                  fontSize: tokens.typography.fontSize['5xl'],
                  fontWeight: tokens.typography.fontWeight.light,
                }}
              >
                {rev.averageRating}
              </span>
              <span
                style={{
                  fontSize: tokens.typography.fontSize.sm,
                  color: tokens.colors.textSecondary,
                  marginLeft: tokens.spacing[2],
                }}
              >
                out of 5
              </span>
            </div>
            <Stars rating={Math.round(rev.averageRating)} size="1.25rem" color={tokens.colors.primary} />
            {rev.total !== undefined && (
              <span
                style={{
                  fontSize: tokens.typography.fontSize.sm,
                  color: tokens.colors.textSecondary,
                }}
              >
                {rev.total} reviews
              </span>
            )}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: tokens.spacing[6],
          }}
        >
          {rev.items.map((review) => (
            <article
              key={review.id}
              style={{
                padding: tokens.spacing[6],
                border: `1px solid ${tokens.colors.border}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: tokens.spacing[3],
                }}
              >
                <Stars rating={review.rating} size="0.875rem" color={tokens.colors.primary} />
                <span
                  style={{
                    fontSize: tokens.typography.fontSize.xs,
                    color: tokens.colors.textMuted,
                  }}
                >
                  {review.date}
                </span>
              </div>
              <p
                style={{
                  fontSize: tokens.typography.fontSize.base,
                  lineHeight: tokens.typography.lineHeight.relaxed,
                  marginBottom: tokens.spacing[2],
                }}
              >
                {review.content}
              </p>
              <span
                style={{
                  fontSize: tokens.typography.fontSize.sm,
                  color: tokens.colors.textSecondary,
                }}
              >
                — {review.author}
              </span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default memo(ReviewsSection);
