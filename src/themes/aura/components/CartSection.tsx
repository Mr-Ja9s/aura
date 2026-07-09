import { memo, useCallback } from 'react';
import type { ThemePackage } from '../types';

interface CartSectionProps {
  theme: ThemePackage;
}

function CartSection({ theme }: CartSectionProps) {
  const { data, tokens } = theme;
  const cart = data.cart;

  if (!cart?.items?.length) {
    return (
      <section style={{ padding: `${tokens.spacing[16]} 0`, textAlign: 'center' }}>
        <div
          style={{
            width: '100%',
            maxWidth: tokens.maxWidth.content,
            margin: '0 auto',
            padding: `0 ${tokens.spacing[6]}`,
          }}
        >
          <h1
            style={{
              fontSize: tokens.typography.fontSize['3xl'],
              fontWeight: tokens.typography.fontWeight.normal,
              marginBottom: tokens.spacing[6],
              letterSpacing: tokens.typography.letterSpacing.tight,
            }}
          >
            Your Cart
          </h1>
          <p
            style={{
              fontSize: tokens.typography.fontSize.lg,
              color: tokens.colors.textSecondary,
              marginBottom: tokens.spacing[6],
            }}
          >
            Your cart is empty
          </p>
          <a
            href="/collection/all"
            style={{
              display: 'inline-block',
              padding: `${tokens.spacing[3]} ${tokens.spacing[8]}`,
              background: tokens.colors.primary,
              color: tokens.colors.textInverse,
              fontSize: tokens.typography.fontSize.sm,
              letterSpacing: tokens.typography.letterSpacing.wider,
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            Continue Shopping
          </a>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Shopping cart" style={{ padding: `${tokens.spacing[16]} 0` }}>
      <div
        style={{
          width: '100%',
          maxWidth: tokens.maxWidth.content,
          margin: '0 auto',
          padding: `0 ${tokens.spacing[6]}`,
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: tokens.spacing[12],
        }}
      >
        <div>
          <h1
            style={{
              fontSize: tokens.typography.fontSize['3xl'],
              fontWeight: tokens.typography.fontWeight.normal,
              marginBottom: tokens.spacing[8],
              letterSpacing: tokens.typography.letterSpacing.tight,
            }}
          >
            Shopping Cart
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing[6] }}>
            {cart.items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: tokens.spacing[6],
                  paddingBottom: tokens.spacing[6],
                  borderBottom: `1px solid ${tokens.colors.border}`,
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  style={{
                    width: 120,
                    height: 160,
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: tokens.spacing[2],
                    }}
                  >
                    <h2
                      style={{
                        fontSize: tokens.typography.fontSize.base,
                        fontWeight: tokens.typography.fontWeight.normal,
                      }}
                    >
                      {item.name}
                    </h2>
                    <span
                      style={{
                        fontSize: tokens.typography.fontSize.base,
                        fontWeight: tokens.typography.fontWeight.medium,
                      }}
                    >
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                  {(item.size || item.color) && (
                    <p
                      style={{
                        fontSize: tokens.typography.fontSize.sm,
                        color: tokens.colors.textSecondary,
                        marginBottom: tokens.spacing[3],
                      }}
                    >
                      {item.size ? `Size: ${item.size}` : ''}
                      {item.size && item.color ? ' / ' : ''}
                      {item.color ? `Color: ${item.color}` : ''}
                    </p>
                  )}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: `1px solid ${tokens.colors.border}`,
                      }}
                    >
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        style={{
                          padding: `${tokens.spacing[1]} ${tokens.spacing[3]}`,
                          fontSize: tokens.typography.fontSize.base,
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: tokens.colors.text,
                        }}
                      >
                        −
                      </button>
                      <span
                        style={{
                          fontSize: tokens.typography.fontSize.sm,
                          minWidth: '2rem',
                          textAlign: 'center',
                        }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        style={{
                          padding: `${tokens.spacing[1]} ${tokens.spacing[3]}`,
                          fontSize: tokens.typography.fontSize.base,
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: tokens.colors.text,
                        }}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name} from cart`}
                      style={{
                        fontSize: tokens.typography.fontSize.sm,
                        color: tokens.colors.textMuted,
                        textDecoration: 'underline',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside
          style={{
            padding: tokens.spacing[8],
            border: `1px solid ${tokens.colors.border}`,
            height: 'fit-content',
          }}
        >
          <h2
            style={{
              fontSize: tokens.typography.fontSize.lg,
              fontWeight: tokens.typography.fontWeight.normal,
              marginBottom: tokens.spacing[6],
              letterSpacing: tokens.typography.letterSpacing.tight,
            }}
          >
            Order Summary
          </h2>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: tokens.spacing[3],
              marginBottom: tokens.spacing[6],
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: tokens.typography.fontSize.base,
              }}
            >
              <span style={{ color: tokens.colors.textSecondary }}>Subtotal</span>
              <span>${cart.totals.subtotal.toLocaleString()}</span>
            </div>
            {cart.totals.shipping !== undefined && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: tokens.typography.fontSize.base,
                }}
              >
                <span style={{ color: tokens.colors.textSecondary }}>Shipping</span>
                <span>
                  {cart.totals.shipping === 0 ? 'Free' : `$${cart.totals.shipping}`}
                </span>
              </div>
            )}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: tokens.typography.fontSize.lg,
                fontWeight: tokens.typography.fontWeight.medium,
                paddingTop: tokens.spacing[4],
                borderTop: `1px solid ${tokens.colors.border}`,
              }}
            >
              <span>Total</span>
              <span>${cart.totals.total.toLocaleString()}</span>
            </div>
          </div>
          <a
            href="/checkout"
            style={{
              display: 'block',
              textAlign: 'center',
              padding: tokens.spacing[4],
              background: tokens.colors.primary,
              color: tokens.colors.textInverse,
              fontSize: tokens.typography.fontSize.sm,
              fontWeight: tokens.typography.fontWeight.medium,
              letterSpacing: tokens.typography.letterSpacing.wider,
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            Checkout
          </a>
          <a
            href="/collection/all"
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: tokens.spacing[4],
              fontSize: tokens.typography.fontSize.sm,
              color: tokens.colors.textSecondary,
              textDecoration: 'none',
            }}
          >
            Continue Shopping
          </a>
        </aside>
      </div>
    </section>
  );
}

export default memo(CartSection);
