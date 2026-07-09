export const config = {
  name: 'Aura',
  id: 'aura',
  version: '1.0.0',
  description: 'Luxury fashion & lifestyle theme. Minimal, editorial, conversion-focused.',
  author: 'AuraTemplate',
  industries: [
    'Luxury Clothing',
    'Shoes',
    'Jewelry',
    'Boutique',
    'Perfumes',
    'Cosmetics',
    'Lifestyle Brands',
    'Luxury Furniture',
    'Designer Stores',
    'Fashion Marketplace',
  ],
  plans: ['starter', 'growth', 'enterprise'],
  defaults: {
    locale: 'en-US',
    currency: 'USD',
    timezone: 'America/New_York',
  },
  settings: {
    colors: {
      primary: '#000000',
      accent: '#8b7355',
      background: '#ffffff',
      text: '#111111',
    },
    typography: {
      headingFont: "'Instrument Serif', Georgia, serif",
      bodyFont: "'Inter', sans-serif",
      baseSize: '0.9375rem',
    },
    layout: {
      headerStyle: 'sticky',
      footerStyle: 'expanded',
      productCardStyle: 'standard',
      announcementBar: true,
      backToTop: true,
      breadcrumbs: true,
    },
    logo: {
      src: '/assets/logo.svg',
      alt: 'Aura',
      width: 80,
      height: 28,
    },
    hero: {
      height: 'large',
      overlay: true,
      alignment: 'center',
    },
    buttons: {
      shape: 'squared',
      hoverEffect: 'fade',
    },
    footer: {
      showNewsletter: true,
      showSocial: true,
      showPaymentIcons: true,
    },
    newsletter: {
      title: 'Join the World of Aura',
      placeholder: 'Enter your email',
      buttonText: 'Subscribe',
    },
    collections: {
      layout: 'alternating',
      showDescription: true,
    },
    social: {
      instagram: '#',
      facebook: '#',
      pinterest: '#',
      tiktok: '#',
    },
    seo: {
      titleTemplate: '%s | Aura',
      description: 'Discover timeless elegance. Luxury fashion and lifestyle curated for the modern aesthetic.',
      ogImage: '/assets/preview.png',
    },
  },
};

export type ThemeConfig = typeof config;
