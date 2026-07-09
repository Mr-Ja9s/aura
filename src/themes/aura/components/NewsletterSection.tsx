import { memo, useCallback } from 'react';
import type { ThemePackage } from '../types';
import { Container, Heading } from '../shared';

interface NewsletterSectionProps {
  theme: ThemePackage;
}

function NewsletterSection({ theme }: NewsletterSectionProps) {
  const { data, config, tokens } = theme;
  const nl = data.newsletter;
  const nlConfig = config.settings.newsletter;

  const title = nl?.title ?? nlConfig.title;
  const description = nl?.description;

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
  }, []);

  return (
    <section
      aria-label="Newsletter signup"
      style={{
        padding: `${tokens.spacing[16]} 0`,
        background: nl?.backgroundImage
          ? `url(${nl.backgroundImage}) center / cover no-repeat`
          : tokens.colors.backgroundDark,
        color: '#fff',
      }}
    >
      <Container maxWidth={tokens.maxWidth.content}>
        <div
          style={{
            padding: `${tokens.spacing[16]} ${tokens.spacing[6]}`,
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '480px', margin: '0 auto' }}>
            <Heading
              level={2}
              style={{
                fontSize: tokens.typography.fontSize['3xl'],
                fontWeight: tokens.typography.fontWeight.normal,
                marginBottom: tokens.spacing[4],
                letterSpacing: tokens.typography.letterSpacing.tight,
              }}
            >
              {title}
            </Heading>
            {description && (
              <p
                style={{
                  fontSize: tokens.typography.fontSize.base,
                  opacity: 0.7,
                  lineHeight: tokens.typography.lineHeight.relaxed,
                  marginBottom: tokens.spacing[8],
                }}
              >
                {description}
              </p>
            )}
            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                gap: tokens.spacing[2],
                maxWidth: '400px',
                margin: '0 auto',
              }}
            >
              <input
                type="email"
                placeholder={nlConfig.placeholder}
                required
                aria-label="Email address for newsletter"
                style={{
                  flex: 1,
                  padding: `${tokens.spacing[3]} ${tokens.spacing[4]}`,
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  fontSize: tokens.typography.fontSize.sm,
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: `${tokens.spacing[3]} ${tokens.spacing[6]}`,
                  background: '#fff',
                  color: tokens.colors.text,
                  fontSize: tokens.typography.fontSize.sm,
                  fontWeight: tokens.typography.fontWeight.medium,
                  letterSpacing: tokens.typography.letterSpacing.wider,
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  border: 'none',
                }}
              >
                {nlConfig.buttonText}
              </button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default memo(NewsletterSection);
