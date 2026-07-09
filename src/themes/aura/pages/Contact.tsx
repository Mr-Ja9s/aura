import { memo, useCallback } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import FooterSection from '../components/FooterSection';

interface ContactProps {
  theme: ThemePackage;
}

function Contact({ theme }: ContactProps) {
  const { tokens } = theme;

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
  }, []);

  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <section style={{ padding: `${tokens.spacing[16]} 0` }}>
          <div
            style={{
              width: '100%',
              maxWidth: '640px',
              margin: '0 auto',
              padding: `0 ${tokens.spacing[6]}`,
            }}
          >
            <h1
              style={{
                fontSize: tokens.typography.fontSize['4xl'],
                fontWeight: tokens.typography.fontWeight.light,
                marginBottom: tokens.spacing[2],
                letterSpacing: tokens.typography.letterSpacing.tight,
              }}
            >
              Get in Touch
            </h1>
            <p
              style={{
                fontSize: tokens.typography.fontSize.base,
                color: tokens.colors.textSecondary,
                marginBottom: tokens.spacing[10],
              }}
            >
              We&rsquo;d love to hear from you. Send us a message and we&rsquo;ll respond within 24 hours.
            </p>
            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing[5] }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: tokens.spacing[4],
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      marginBottom: '0.375rem',
                    }}
                  >
                    First Name
                  </label>
                  <input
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
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      marginBottom: '0.375rem',
                    }}
                  >
                    Last Name
                  </label>
                  <input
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
              </div>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    marginBottom: '0.375rem',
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
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    marginBottom: '0.375rem',
                  }}
                >
                  Subject
                </label>
                <select
                  style={{
                    width: '100%',
                    padding: `${tokens.spacing[3]} ${tokens.spacing[4]}`,
                    border: `1px solid ${tokens.colors.border}`,
                    background: tokens.colors.background,
                    fontSize: tokens.typography.fontSize.base,
                    color: tokens.colors.text,
                  }}
                >
                  <option>General Inquiry</option>
                  <option>Order Support</option>
                  <option>Returns & Exchanges</option>
                  <option>Wholesale</option>
                  <option>Press</option>
                </select>
              </div>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    marginBottom: '0.375rem',
                  }}
                >
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  aria-required="true"
                  style={{
                    width: '100%',
                    padding: `${tokens.spacing[3]} ${tokens.spacing[4]}`,
                    border: `1px solid ${tokens.colors.border}`,
                    background: tokens.colors.background,
                    fontSize: tokens.typography.fontSize.base,
                    color: tokens.colors.text,
                    resize: 'vertical',
                  }}
                />
              </div>
              <button
                type="submit"
                style={{
                  alignSelf: 'flex-start',
                  padding: `${tokens.spacing[4]} ${tokens.spacing[10]}`,
                  background: tokens.colors.primary,
                  color: tokens.colors.textInverse,
                  fontSize: tokens.typography.fontSize.sm,
                  fontWeight: tokens.typography.fontWeight.medium,
                  letterSpacing: tokens.typography.letterSpacing.wider,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  border: 'none',
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Contact);
