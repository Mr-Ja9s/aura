import { memo } from 'react';
import type { ThemePackage } from '../types';

interface ProductGallerySectionProps {
  theme: ThemePackage;
}

function ProductGallerySection({ theme }: ProductGallerySectionProps) {
  const { data, tokens } = theme;
  const pg = data.productGallery;

  if (!pg?.images?.length) return null;

  return (
    <div
      style={{ display: 'flex', gap: tokens.spacing[4] }}
      role="group"
      aria-label="Product images"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: tokens.spacing[3],
          width: 80,
          flexShrink: 0,
        }}
      >
        {pg.images.map((img, i) => (
          <button
            key={i}
            type="button"
            aria-label={`View product image ${i + 1}`}
            style={{
              width: 80,
              height: 80,
              padding: 0,
              border: i === 0 ? `1px solid ${tokens.colors.text}` : `1px solid ${tokens.colors.border}`,
              overflow: 'hidden',
              cursor: 'pointer',
              background: tokens.colors.backgroundAlt,
            }}
          >
            <img
              src={img}
              alt=""
              aria-hidden="true"
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </button>
        ))}
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: tokens.spacing[4],
        }}
      >
        {pg.images.slice(0, 2).map((img, i) => (
          <div
            key={i}
            style={{
              overflow: 'hidden',
              background: tokens.colors.backgroundAlt,
            }}
          >
            <img
              src={img}
              alt={`Product view ${i + 1}`}
              loading="lazy"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                cursor: 'zoom-in',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(ProductGallerySection);
