import { memo } from 'react';
import type { InputHTMLAttributes, CSSProperties } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  style?: CSSProperties;
}

function Input({ style, ...props }: InputProps) {
  return (
    <input
      style={{
        width: '100%',
        padding: '0.875rem 1rem',
        border: '1px solid var(--color-border, #e5e5e5)',
        background: 'var(--color-background, #fff)',
        fontSize: '0.9375rem',
        color: 'var(--color-text, #111)',
        outline: 'none',
        ...style,
      }}
      {...props}
    />
  );
}

export default memo(Input);
