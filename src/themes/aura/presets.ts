export const presets = [
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Rich neutrals with gold accent. Timeless and sophisticated.',
    preview: '/assets/preview.png',
    settings: {
      colors: {
        primary: '#1a1a1a',
        accent: '#c9a96e',
        background: '#faf8f5',
        text: '#1a1a1a',
      },
      typography: {
        headingFont: "'Playfair Display', Georgia, serif",
        bodyFont: "'Inter', sans-serif",
        baseSize: '0.9375rem',
      },
      layout: {
        headerStyle: 'sticky',
        footerStyle: 'expanded',
        productCardStyle: 'standard',
      },
    },
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Monochrome palette with clean lines. Less is more.',
    preview: '/assets/preview.png',
    settings: {
      colors: {
        primary: '#000000',
        accent: '#000000',
        background: '#ffffff',
        text: '#000000',
      },
      typography: {
        headingFont: "'Inter', sans-serif",
        bodyFont: "'Inter', sans-serif",
        baseSize: '0.9375rem',
      },
      layout: {
        headerStyle: 'minimal',
        footerStyle: 'simple',
        productCardStyle: 'minimal',
      },
    },
  },
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Magazine-inspired layout with bold typography and high contrast.',
    preview: '/assets/preview.png',
    settings: {
      colors: {
        primary: '#0a0a0a',
        accent: '#ffffff',
        background: '#ffffff',
        text: '#0a0a0a',
      },
      typography: {
        headingFont: "'Instrument Serif', Georgia, serif",
        bodyFont: "'Inter', sans-serif",
        baseSize: '1rem',
      },
      layout: {
        headerStyle: 'transparent',
        footerStyle: 'expanded',
        productCardStyle: 'standard',
      },
    },
  },
  {
    id: 'dark',
    name: 'Dark',
    description: 'Deep noir palette. Bold, dramatic, and immersive.',
    preview: '/assets/preview.png',
    settings: {
      colors: {
        primary: '#ffffff',
        accent: '#a88c5e',
        background: '#0c0c0c',
        text: '#f0f0f0',
      },
      typography: {
        headingFont: "'Playfair Display', Georgia, serif",
        bodyFont: "'Inter', sans-serif",
        baseSize: '0.9375rem',
      },
      layout: {
        headerStyle: 'sticky',
        footerStyle: 'minimal',
        productCardStyle: 'standard',
      },
    },
  },
  {
    id: 'light',
    name: 'Light',
    description: 'Bright and airy. Soft tones with warm accents.',
    preview: '/assets/preview.png',
    settings: {
      colors: {
        primary: '#2d2d2d',
        accent: '#c9a96e',
        background: '#fafafa',
        text: '#2d2d2d',
      },
      typography: {
        headingFont: "'Instrument Serif', Georgia, serif",
        bodyFont: "'Inter', sans-serif",
        baseSize: '0.9375rem',
      },
      layout: {
        headerStyle: 'transparent',
        footerStyle: 'expanded',
        productCardStyle: 'minimal',
      },
    },
  },
];

export type ThemePreset = (typeof presets)[number];
