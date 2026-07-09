import type { ReactNode } from 'react';

export const metadata = {
  title: 'Aura Theme Preview',
  description: 'Standalone preview for the Aura theme package.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          *, *::before, *::after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          html {
            font-size: 0.9375rem;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            scroll-behavior: smooth;
          }
          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            color: #111;
            background: #fff;
            line-height: 1.5;
          }
          h1, h2, h3, h4, h5, h6 {
            font-family: 'Instrument Serif', Georgia, 'Times New Roman', serif;
            font-weight: 400;
            line-height: 1.1;
          }
          a { color: inherit; text-decoration: none; }
          img { max-width: 100%; height: auto; display: block; }
          button { font-family: inherit; cursor: pointer; }
          input, textarea, select { font-family: inherit; font-size: inherit; }
          ul, ol { list-style: none; }

          .skip-link {
            position: absolute;
            top: -100%;
            left: 0;
            z-index: 1000;
            padding: 0.75rem 1.5rem;
            background: #000;
            color: #fff;
            font-size: 0.875rem;
            text-decoration: none;
            transition: top 200ms;
          }
          .skip-link:focus {
            top: 0;
          }

          @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
              scroll-behavior: auto !important;
            }
          }
        `}</style>
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
