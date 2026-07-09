import { memo } from 'react';
import type { ThemePackage } from '../types';

interface HeroSectionProps {
  theme: ThemePackage;
}

const HEIGHTS: Record<string, string> = {
  full: '100vh',
  large: '90vh',
  medium: '70vh',
};

const ALIGNMENTS: Record<string, string> = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
};

function HeroSection({ theme }: HeroSectionProps) {
  const { data, config, tokens } = theme;
  const hero = data.hero;
  const heroConfig = config.settings.hero;

  if (!hero?.headline && !hero?.image) return null;

  return (
    <section
      aria-label="Hero banner"
      style={{
        position: 'relative',
        width: '100%',
        height: HEIGHTS[heroConfig.height] ?? HEIGHTS.large,
        display: 'flex',
        alignItems: 'center',
        justifyContent: ALIGNMENTS[heroConfig.alignment] ?? ALIGNMENTS.center,
        overflow: 'hidden',
        background: tokens.colors.backgroundDark,
        contain: 'layout style',
      }}
    >
      {hero.image && (
        <img
          src={hero.image}
          alt=""
          aria-hidden="true"
          loading="eager"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}
      {heroConfig.overlay && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)',
          }}
          aria-hidden="true"
        />
      )}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          color: '#fff',
          textAlign: heroConfig.alignment as 'left' | 'center' | 'right',
          padding: `${tokens.spacing[16]} ${tokens.spacing[8]}`,
          maxWidth: heroConfig.alignment === 'center' ? tokens.maxWidth.narrow : '36rem',
          marginLeft: heroConfig.alignment === 'left' ? tokens.spacing[16] : undefined,
          marginRight: heroConfig.alignment === 'right' ? tokens.spacing[16] : undefined,
        }}
      >
        {hero.headline && (
          <h1
            style={{
              fontSize: tokens.typography.fontSize['7xl'],
              fontWeight: tokens.typography.fontWeight.light,
              lineHeight: tokens.typography.lineHeight.tight,
              marginBottom: tokens.spacing[6],
              letterSpacing: tokens.typography.letterSpacing.tight,
            }}
          >
            {hero.headline}
          </h1>
        )}
        {hero.subtext && (
          <p
            style={{
              fontSize: tokens.typography.fontSize.lg,
              lineHeight: tokens.typography.lineHeight.relaxed,
              opacity: 0.85,
              marginBottom: tokens.spacing[8],
              maxWidth: '36rem',
              marginLeft: heroConfig.alignment === 'center' ? 'auto' : undefined,
              marginRight: heroConfig.alignment === 'center' ? 'auto' : undefined,
            }}
          >
            {hero.subtext}
          </p>
        )}
        {hero.cta && (
          <a
            href={hero.cta.href}
            style={{
              display: 'inline-block',
              padding: `${tokens.spacing[4]} ${tokens.spacing[10]}`,
              background: '#fff',
              color: tokens.colors.text,
              fontSize: tokens.typography.fontSize.sm,
              fontWeight: tokens.typography.fontWeight.medium,
              letterSpacing: tokens.typography.letterSpacing.wider,
              textTransform: 'uppercase',
              transition: `opacity ${tokens.transitions.base}`,
            }}
          >
            {hero.cta.label}
          </a>
        )}
      </div>
    </section>
  );
}

export default memo(HeroSection);
