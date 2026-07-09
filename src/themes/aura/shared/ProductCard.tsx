import { memo } from 'react';
import Badge from './Badge';

interface ProductCardItem {
  id: string;
  name: string;
  href: string;
  image: string;
  price: number;
  comparePrice?: number;
  badge?: string;
}

interface ProductCardProps {
  product: ProductCardItem;
  cardStyle?: 'standard' | 'minimal' | 'hover';
  showPrice?: boolean;
}

function ProductCard({
  product,
  cardStyle = 'standard',
  showPrice = true,
}: ProductCardProps) {
  return (
    <a
      href={product.href}
      aria-label={`${product.name} — $${product.price}`}
      style={{
        textDecoration: 'none',
        color: 'inherit',
        display: 'block',
      }}
    >
      <div
        style={{
          position: 'relative',
          aspectRatio: '3 / 4',
          overflow: 'hidden',
          background: 'var(--color-background-alt, #f8f8f8)',
          marginBottom: '1rem',
          willChange: 'transform',
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        {product.badge && <Badge text={product.badge} />}
        {cardStyle === 'hover' && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '1rem',
              background: 'rgba(255,255,255,0.9)',
              transform: 'translateY(100%)',
              transition: 'transform 250ms cubic-bezier(0.4, 0, 0.2, 1)',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontSize: '0.8125rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Quick Add
            </span>
          </div>
        )}
      </div>
      <h3
        style={{
          fontSize: '0.9375rem',
          fontWeight: 400,
          marginBottom: '0.375rem',
        }}
      >
        {product.name}
      </h3>
      {showPrice && (
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'baseline',
          }}
        >
          <span
            style={{
              fontSize: '0.9375rem',
              fontWeight: 500,
            }}
          >
            ${product.price}
          </span>
          {product.comparePrice && (
            <span
              style={{
                fontSize: '0.8125rem',
                textDecoration: 'line-through',
                color: 'var(--color-text-muted, #999)',
              }}
            >
              ${product.comparePrice}
            </span>
          )}
        </div>
      )}
    </a>
  );
}

export default memo(ProductCard);
