import { memo, useCallback } from 'react';
import type { ReactNode, CSSProperties, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

interface ButtonBaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  style?: CSSProperties;
  className?: string;
}

interface ButtonAsButton extends ButtonBaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  href?: never;
}

interface ButtonAsLink extends ButtonBaseProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'style'> {
  href: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_STYLES: Record<string, CSSProperties> = {
  primary: {
    background: 'var(--color-primary, #000)',
    color: 'var(--color-text-inverse, #fff)',
  },
  secondary: {
    background: 'transparent',
    color: 'var(--color-text, #111)',
    border: '1px solid var(--color-border, #e5e5e5)',
  },
  outline: {
    background: 'transparent',
    color: 'var(--color-text, #111)',
    border: '1px solid var(--color-text, #111)',
  },
};

function Button(props: ButtonProps) {
  const { children, variant = 'primary', fullWidth, style, className, ...rest } = props;

  const baseStyle: CSSProperties = {
    padding: '1rem',
    fontSize: '0.8125rem',
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    border: 'none',
    width: fullWidth ? '100%' : undefined,
    textDecoration: 'none',
    display: 'inline-block',
    textAlign: 'center',
    ...VARIANT_STYLES[variant],
    ...style,
  };

  if ('href' in props && props.href) {
    const { href, ...anchorRest } = rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'style'>;
    return (
      <a href={href} style={baseStyle} className={className} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'>;
  return (
    <button type="button" style={baseStyle} className={className} {...buttonRest}>
      {children}
    </button>
  );
}

export default memo(Button);
