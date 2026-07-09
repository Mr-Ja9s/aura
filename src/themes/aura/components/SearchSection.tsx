import { memo, useCallback } from 'react';
import type { ThemePackage } from '../types';

interface SearchSectionProps {
  theme: ThemePackage;
}

function SearchSection({ theme }: SearchSectionProps) {
  const { data, tokens } = theme;
  const search = data.search ?? {};

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
  }, []);

  return (
    <section
      aria-label="Search"
      style={{
        padding: `${tokens.spacing[16]} ${tokens.spacing[8]}`,
        minHeight: '60vh',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '640px',
          margin: '0 auto',
          padding: `0 ${tokens.spacing[6]}`,
        }}
      >
        <form
          onSubmit={handleSubmit}
          role="search"
          style={{
            display: 'flex',
            gap: tokens.spacing[2],
            marginBottom: tokens.spacing[8],
            borderBottom: `2px solid ${tokens.colors.text}`,
            paddingBottom: tokens.spacing[2],
          }}
        >
          <input
            type="search"
            defaultValue={search.query ?? ''}
            placeholder="Search products..."
            aria-label="Search products"
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              padding: `${tokens.spacing[3]} 0`,
              fontSize: tokens.typography.fontSize.xl,
              outline: 'none',
              color: tokens.colors.text,
            }}
          />
          <button
            type="submit"
            aria-label="Submit search"
            style={{
              padding: tokens.spacing[2],
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: tokens.colors.text,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </form>

        {search.recent?.length ? (
          <div style={{ marginBottom: tokens.spacing[8] }}>
            <h2
              style={{
                fontSize: tokens.typography.fontSize.xs,
                textTransform: 'uppercase',
                letterSpacing: tokens.typography.letterSpacing.wider,
                color: tokens.colors.textMuted,
                marginBottom: tokens.spacing[3],
              }}
            >
              Recent Searches
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: tokens.spacing[2] }}>
              {search.recent.map((term) => (
                <button
                  key={term}
                  type="button"
                  style={{
                    padding: `${tokens.spacing[1]} ${tokens.spacing[3]}`,
                    border: `1px solid ${tokens.colors.border}`,
                    fontSize: tokens.typography.fontSize.sm,
                    background: tokens.colors.background,
                    cursor: 'pointer',
                    color: tokens.colors.text,
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {search.suggestions?.length ? (
          <div>
            <h2
              style={{
                fontSize: tokens.typography.fontSize.xs,
                textTransform: 'uppercase',
                letterSpacing: tokens.typography.letterSpacing.wider,
                color: tokens.colors.textMuted,
                marginBottom: tokens.spacing[3],
              }}
            >
              Suggestions
            </h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing[2] }}>
              {search.suggestions.map((term) => (
                <li key={term}>
                  <button
                    type="button"
                    style={{
                      fontSize: tokens.typography.fontSize.base,
                      padding: `${tokens.spacing[2]} 0`,
                      color: tokens.colors.textSecondary,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      transition: `color ${tokens.transitions.fast}`,
                    }}
                  >
                    {term}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default memo(SearchSection);
