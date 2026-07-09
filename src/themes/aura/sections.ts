export const sections = {
  home: {
    label: 'Home Page Sections',
    sections: [
      { id: 'announcementBar', name: 'Announcement Bar', default: true },
      { id: 'header', name: 'Header', default: true },
      { id: 'hero', name: 'Hero', default: true },
      { id: 'categories', name: 'Categories', default: true },
      { id: 'collections', name: 'Collections', default: true },
      { id: 'featuredProducts', name: 'Featured Products', default: true },
      { id: 'newsletter', name: 'Newsletter', default: true },
      { id: 'footer', name: 'Footer', default: true },
    ],
  },
  product: {
    label: 'Product Page Sections',
    sections: [
      { id: 'header', name: 'Header', default: true },
      { id: 'breadcrumb', name: 'Breadcrumb', default: true },
      { id: 'productGallery', name: 'Product Gallery', default: true },
      { id: 'reviews', name: 'Reviews', default: true },
      { id: 'relatedProducts', name: 'Related Products', default: true },
      { id: 'newsletter', name: 'Newsletter', default: true },
      { id: 'footer', name: 'Footer', default: true },
    ],
  },
  category: {
    label: 'Category Page Sections',
    sections: [
      { id: 'header', name: 'Header', default: true },
      { id: 'breadcrumb', name: 'Breadcrumb', default: true },
      { id: 'hero', name: 'Hero', default: true },
      { id: 'productGrid', name: 'Product Grid', default: true },
      { id: 'newsletter', name: 'Newsletter', default: true },
      { id: 'footer', name: 'Footer', default: true },
    ],
  },
  collection: {
    label: 'Collection Page Sections',
    sections: [
      { id: 'header', name: 'Header', default: true },
      { id: 'breadcrumb', name: 'Breadcrumb', default: true },
      { id: 'hero', name: 'Hero', default: true },
      { id: 'productGrid', name: 'Product Grid', default: true },
      { id: 'newsletter', name: 'Newsletter', default: true },
      { id: 'footer', name: 'Footer', default: true },
    ],
  },
} as const;

export type SectionGroup = keyof typeof sections;
export type SectionGroupValue = (typeof sections)[SectionGroup];
export type SectionId = (typeof sections)[SectionGroup]['sections'][number]['id'];
