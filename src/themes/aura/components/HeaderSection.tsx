import { memo } from 'react';
import type { ThemePackage } from '../types';
import { SearchIcon, HeartIcon, CartIcon } from '../shared/icons';

interface HeaderSectionProps {
  theme: ThemePackage;
}

function HeaderSection({ theme }: HeaderSectionProps) {
  const { data, config, tokens } = theme;
  const style = config.settings.layout.headerStyle;
  const isTransparent = style === 'transparent';
  const isMinimal = style === 'minimal';
  const { store } = data;
  const { logo } = config.settings;

  return (
    <header
      style={{
        position: style === 'sticky' ? 'sticky' : 'relative',
        top: 0,
        zIndex: tokens.zIndex.sticky,
        background: isTransparent ? 'transparent' : '#fff',
        borderBottom: isMinimal ? 'none' : `1px solid ${tokens.colors.border}`,
        padding: `${tokens.spacing[3]} ${tokens.spacing[8]}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: `background ${tokens.transitions.base}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: tokens.spacing[8] }}>
        <a href={store.url} aria-label={`${store.name} home`}>
          <img
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            style={{ display: 'block' }}
          />
        </a>
        {!isMinimal && (
          <nav aria-label="Main navigation">
            <ul style={{ display: 'flex', gap: tokens.spacing[6] }}>
              {store.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    style={{
                      fontSize: tokens.typography.fontSize.sm,
                      letterSpacing: tokens.typography.letterSpacing.wide,
                      textTransform: 'uppercase',
                      color: tokens.colors.text,
                      opacity: 0.75,
                      transition: `opacity ${tokens.transitions.fast}`,
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: tokens.spacing[4] }}>
        <a href="/search" aria-label="Search products">
          <SearchIcon />
        </a>
        <a href="/wishlist" aria-label="Wishlist">
          <HeartIcon />
        </a>
        <a href="/cart" aria-label="Shopping cart">
          <CartIcon />
        </a>
      </div>
    </header>
  );
}

export default memo(HeaderSection);
