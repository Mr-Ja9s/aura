export const schema = {
  $schema: 'https://json-schema.org/draft-07/schema#',
  title: 'Aura Theme Settings',
  type: 'object',
  properties: {
    logo: {
      type: 'object',
      label: 'Logo',
      properties: {
        src: { type: 'string', format: 'uri', label: 'Logo Image URL' },
        alt: { type: 'string', label: 'Alt Text' },
        width: { type: 'number', label: 'Width (px)' },
        height: { type: 'number', label: 'Height (px)' },
      },
    },
    colors: {
      type: 'object',
      label: 'Colors',
      properties: {
        primary: {
          type: 'string',
          format: 'color',
          default: '#000000',
          label: 'Primary',
        },
        accent: {
          type: 'string',
          format: 'color',
          default: '#8b7355',
          label: 'Accent',
        },
        background: {
          type: 'string',
          format: 'color',
          default: '#ffffff',
          label: 'Background',
        },
        text: {
          type: 'string',
          format: 'color',
          default: '#111111',
          label: 'Text',
        },
      },
    },
    typography: {
      type: 'object',
      label: 'Typography',
      properties: {
        headingFont: {
          type: 'string',
          default: "'Instrument Serif', Georgia, serif",
          label: 'Heading Font',
          enum: [
            { value: "'Instrument Serif', Georgia, serif", label: 'Instrument Serif' },
            { value: "'Playfair Display', Georgia, serif", label: 'Playfair Display' },
            { value: "'Inter', sans-serif", label: 'Inter' },
            { value: "'SF Pro Display', -apple-system, sans-serif", label: 'SF Pro Display' },
          ],
        },
        bodyFont: {
          type: 'string',
          default: "'Inter', sans-serif",
          label: 'Body Font',
          enum: [
            { value: "'Inter', sans-serif", label: 'Inter' },
            { value: "'SF Pro Text', -apple-system, sans-serif", label: 'SF Pro Text' },
            { value: "'Roboto', sans-serif", label: 'Roboto' },
          ],
        },
        baseSize: {
          type: 'string',
          default: '0.9375rem',
          label: 'Base Size',
          enum: [
            { value: '0.875rem', label: 'Small' },
            { value: '0.9375rem', label: 'Normal' },
            { value: '1rem', label: 'Large' },
          ],
        },
      },
    },
    layout: {
      type: 'object',
      label: 'Layout',
      properties: {
        headerStyle: {
          type: 'string',
          default: 'sticky',
          label: 'Header Style',
          enum: [
            { value: 'classic', label: 'Classic' },
            { value: 'minimal', label: 'Minimal' },
            { value: 'transparent', label: 'Transparent' },
            { value: 'sticky', label: 'Sticky' },
          ],
        },
        footerStyle: {
          type: 'string',
          default: 'expanded',
          label: 'Footer Style',
          enum: [
            { value: 'simple', label: 'Simple' },
            { value: 'expanded', label: 'Expanded' },
            { value: 'minimal', label: 'Minimal' },
          ],
        },
        productCardStyle: {
          type: 'string',
          default: 'standard',
          label: 'Product Card Style',
          enum: [
            { value: 'standard', label: 'Standard' },
            { value: 'minimal', label: 'Minimal' },
            { value: 'hover', label: 'Hover Reveal' },
          ],
        },
      },
    },
    hero: {
      type: 'object',
      label: 'Hero Section',
      properties: {
        height: {
          type: 'string',
          default: 'large',
          label: 'Height',
          enum: [
            { value: 'full', label: 'Full Screen' },
            { value: 'large', label: 'Large' },
            { value: 'medium', label: 'Medium' },
          ],
        },
        overlay: { type: 'boolean', default: true, label: 'Show Overlay' },
        alignment: {
          type: 'string',
          default: 'center',
          label: 'Text Alignment',
          enum: [
            { value: 'left', label: 'Left' },
            { value: 'center', label: 'Center' },
            { value: 'right', label: 'Right' },
          ],
        },
      },
    },
    buttons: {
      type: 'object',
      label: 'Buttons',
      properties: {
        shape: {
          type: 'string',
          default: 'squared',
          label: 'Shape',
          enum: [
            { value: 'squared', label: 'Squared' },
            { value: 'rounded', label: 'Rounded' },
            { value: 'pill', label: 'Pill' },
          ],
        },
        hoverEffect: {
          type: 'string',
          default: 'fade',
          label: 'Hover Effect',
          enum: [
            { value: 'fade', label: 'Fade' },
            { value: 'lift', label: 'Lift' },
            { value: 'none', label: 'None' },
          ],
        },
      },
    },
    footer: {
      type: 'object',
      label: 'Footer',
      properties: {
        showNewsletter: { type: 'boolean', default: true, label: 'Newsletter Signup' },
        showSocial: { type: 'boolean', default: true, label: 'Social Links' },
        showPaymentIcons: { type: 'boolean', default: true, label: 'Payment Icons' },
      },
    },
    newsletter: {
      type: 'object',
      label: 'Newsletter',
      properties: {
        title: { type: 'string', default: 'Join the World of Aura', label: 'Title' },
        placeholder: { type: 'string', default: 'Enter your email', label: 'Input Placeholder' },
        buttonText: { type: 'string', default: 'Subscribe', label: 'Button Text' },
      },
    },
    collections: {
      type: 'object',
      label: 'Collections',
      properties: {
        layout: {
          type: 'string',
          default: 'alternating',
          label: 'Layout',
          enum: [
            { value: 'grid', label: 'Grid' },
            { value: 'alternating', label: 'Alternating' },
          ],
        },
        showDescription: { type: 'boolean', default: true, label: 'Show Description' },
      },
    },
    social: {
      type: 'object',
      label: 'Social Links',
      properties: {
        instagram: { type: 'string', format: 'uri', label: 'Instagram URL' },
        facebook: { type: 'string', format: 'uri', label: 'Facebook URL' },
        pinterest: { type: 'string', format: 'uri', label: 'Pinterest URL' },
        tiktok: { type: 'string', format: 'uri', label: 'TikTok URL' },
      },
    },
    seo: {
      type: 'object',
      label: 'SEO',
      properties: {
        titleTemplate: { type: 'string', default: '%s | Aura', label: 'Title Template' },
        description: {
          type: 'string',
          default: 'Discover timeless elegance.',
          label: 'Meta Description',
        },
        ogImage: { type: 'string', format: 'uri', label: 'OG Image URL' },
      },
    },
  },
};

export type ThemeSchema = typeof schema;
