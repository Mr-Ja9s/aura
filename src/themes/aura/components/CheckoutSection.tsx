import { memo, useCallback } from 'react';
import type { ThemePackage } from '../types';

interface CheckoutSectionProps {
  theme: ThemePackage;
}

function CheckoutSection({ theme }: CheckoutSectionProps) {
  const { data, tokens } = theme;
  const checkout = data.checkout;
  const cart = data.cart;

  if (!checkout) return null;

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
  }, []);

  return (
    <section aria-label="Checkout" style={{ padding: `${tokens.spacing[16]} 0` }}>
      <div
        style={{
          width: '100%',
          maxWidth: tokens.maxWidth.content,
          margin: '0 auto',
          padding: `0 ${tokens.spacing[6]}`,
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: tokens.spacing[12],
        }}
      >
        <div>
          <nav aria-label="Checkout steps">
            <div
              style={{
                display: 'flex',
                gap: tokens.spacing[4],
                marginBottom: tokens.spacing[8],
                borderBottom: `1px solid ${tokens.colors.border}`,
                paddingBottom: tokens.spacing[4],
              }}
            >
              {checkout.steps.map((step, i) => {
                const isActive = i === checkout.currentStep;
                return (
                  <div
                    key={step}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: tokens.spacing[2],
                      fontSize: tokens.typography.fontSize.sm,
                      textTransform: 'uppercase',
                      letterSpacing: tokens.typography.letterSpacing.wider,
                      opacity: isActive ? 1 : 0.3,
                    }}
                  >
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: isActive ? tokens.colors.primary : tokens.colors.border,
                        color: isActive ? '#fff' : tokens.colors.textMuted,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: tokens.typography.fontSize.xs,
                      }}
                    >
                      {i + 1}
                    </span>
                    {step}
                  </div>
                );
              })}
            </div>
          </nav>

          <h1
            style={{
              fontSize: tokens.typography.fontSize['2xl'],
              fontWeight: tokens.typography.fontWeight.normal,
              marginBottom: tokens.spacing[2],
              letterSpacing: tokens.typography.letterSpacing.tight,
            }}
          >
            Contact Information
          </h1>
          <p
            style={{
              fontSize: tokens.typography.fontSize.sm,
              color: tokens.colors.textSecondary,
              marginBottom: tokens.spacing[8],
            }}
          >
            Already have an account?{' '}
            <a href="/login" style={{ textDecoration: 'underline', color: 'inherit' }}>
              Log in
            </a>
          </p>

          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing[4] }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: tokens.typography.fontSize.sm,
                  fontWeight: tokens.typography.fontWeight.medium,
                  marginBottom: tokens.spacing[1],
                }}
              >
                Email
              </label>
              <input
                type="email"
                required
                aria-required="true"
                style={{
                  width: '100%',
                  padding: `${tokens.spacing[3]} ${tokens.spacing[4]}`,
                  border: `1px solid ${tokens.colors.border}`,
                  background: tokens.colors.background,
                  fontSize: tokens.typography.fontSize.base,
                  color: tokens.colors.text,
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: tokens.typography.fontSize.sm,
                  fontWeight: tokens.typography.fontWeight.medium,
                  marginBottom: tokens.spacing[1],
                }}
              >
                Shipping Address
              </label>
              <input
                placeholder="Street address"
                aria-label="Street address"
                style={{
                  width: '100%',
                  padding: `${tokens.spacing[3]} ${tokens.spacing[4]}`,
                  border: `1px solid ${tokens.colors.border}`,
                  background: tokens.colors.background,
                  fontSize: tokens.typography.fontSize.base,
                  color: tokens.colors.text,
                  marginBottom: tokens.spacing[3],
                }}
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: tokens.spacing[3],
                }}
              >
                <input
                  placeholder="City"
                  aria-label="City"
                  style={{
                    padding: `${tokens.spacing[3]} ${tokens.spacing[4]}`,
                    border: `1px solid ${tokens.colors.border}`,
                    background: tokens.colors.background,
                    fontSize: tokens.typography.fontSize.base,
                    color: tokens.colors.text,
                  }}
                />
                <input
                  placeholder="ZIP code"
                  aria-label="ZIP code"
                  style={{
                    padding: `${tokens.spacing[3]} ${tokens.spacing[4]}`,
                    border: `1px solid ${tokens.colors.border}`,
                    background: tokens.colors.background,
                    fontSize: tokens.typography.fontSize.base,
                    color: tokens.colors.text,
                  }}
                />
              </div>
            </div>
            <button
              type="submit"
              style={{
                width: '100%',
                padding: tokens.spacing[4],
                background: tokens.colors.primary,
                color: tokens.colors.textInverse,
                fontSize: tokens.typography.fontSize.sm,
                fontWeight: tokens.typography.fontWeight.medium,
                letterSpacing: tokens.typography.letterSpacing.wider,
                textTransform: 'uppercase',
                cursor: 'pointer',
                border: 'none',
                marginTop: tokens.spacing[4],
              }}
            >
              Continue to Shipping
            </button>
          </form>
        </div>

        <aside
          style={{
            padding: tokens.spacing[8],
            border: `1px solid ${tokens.colors.border}`,
            height: 'fit-content',
            position: 'sticky',
            top: tokens.spacing[8],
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
          {cart?.items?.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                gap: tokens.spacing[4],
                paddingBottom: tokens.spacing[4],
                marginBottom: tokens.spacing[4],
                borderBottom: `1px solid ${tokens.colors.border}`,
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                style={{ width: 64, height: 80, objectFit: 'cover' }}
              />
              <div>
                <p style={{ fontSize: tokens.typography.fontSize.base }}>{item.name}</p>
                <p
                  style={{
                    fontSize: tokens.typography.fontSize.sm,
                    color: tokens.colors.textSecondary,
                  }}
                >
                  Qty: {item.quantity}
                </p>
                <p
                  style={{
                    fontSize: tokens.typography.fontSize.base,
                    fontWeight: tokens.typography.fontWeight.medium,
                  }}
                >
                  ${item.price}
                </p>
              </div>
            </div>
          ))}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: tokens.spacing[3],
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
              <span>${cart?.totals?.subtotal ?? 0}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: tokens.typography.fontSize.base,
              }}
            >
              <span style={{ color: tokens.colors.textSecondary }}>Shipping</span>
              <span>—</span>
            </div>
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
              <span>${cart?.totals?.total ?? 0}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default memo(CheckoutSection);
