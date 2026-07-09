import type { ThemePackage } from '../src/themes/aura/types';
import { tokens } from '../src/themes/aura/tokens';
import { config } from '../src/themes/aura/config';
import { manifest } from '../src/themes/aura/manifest';
import { schema } from '../src/themes/aura/schema';
import { presets } from '../src/themes/aura/presets';
import { sections } from '../src/themes/aura/sections';

const mockTheme: ThemePackage = {
  tokens,
  config,
  manifest,
  schema,
  presets,
  sections,
  data: {
    store: {
      name: 'Aura',
      url: '/',
      logo: '/assets/logo.svg',
      description: 'Discover timeless elegance. Luxury fashion and lifestyle curated for the modern aesthetic.',
      email: 'hello@aurastore.com',
      phone: '+1 (555) 000-0000',
      address: '123 Fashion Avenue, New York, NY 10001',
      social: {
        instagram: '#',
        facebook: '#',
        pinterest: '#',
        tiktok: '#',
      },
      nav: [
        { label: 'New In', href: '/category/new-in' },
        { label: 'Clothing', href: '/category/clothing' },
        { label: 'Shoes', href: '/category/shoes' },
        { label: 'Accessories', href: '/category/accessories' },
        { label: 'Sale', href: '/category/sale' },
      ],
    },
    page: {
      title: 'Home',
      description: 'Discover timeless elegance.',
    },
    announcementBar: {
      text: 'Free shipping on orders over $200',
      link: { href: '/shipping', label: 'Learn more' },
    },
    hero: {
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80',
      headline: 'Timeless Elegance',
      subtext: 'Discover the new season collection — where craftsmanship meets contemporary design.',
      cta: { label: 'Explore Collection', href: '/collection/new-arrivals' },
    },
    categories: {
      title: 'Shop by Category',
      items: [
        {
          name: 'Clothing',
          href: '/category/clothing',
          image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80',
          count: 124,
        },
        {
          name: 'Shoes',
          href: '/category/shoes',
          image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
          count: 86,
        },
        {
          name: 'Accessories',
          href: '/category/accessories',
          image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80',
          count: 53,
        },
        {
          name: 'Jewelry',
          href: '/category/jewelry',
          image: 'https://images.unsplash.com/photo-1515562141589-685ac3e384a9?w=600&q=80',
          count: 41,
        },
      ],
    },
    collections: {
      title: 'Collections',
      items: [
        {
          name: 'Spring Edit',
          href: '/collection/spring-edit',
          image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80',
          description: 'Light layers and soft silhouettes for the new season.',
        },
        {
          name: 'Evening Collection',
          href: '/collection/evening',
          image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80',
          description: 'Curated pieces for timeless sophistication after dark.',
        },
      ],
    },
    featuredProducts: {
      title: 'Featured Products',
      items: [
        {
          id: '1',
          name: 'Oversized Wool Coat',
          href: '/product/oversized-wool-coat',
          image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&q=80',
          price: 890,
          badge: 'New',
        },
        {
          id: '2',
          name: 'Leather Crossbody Bag',
          href: '/product/leather-crossbody-bag',
          image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
          price: 450,
        },
        {
          id: '3',
          name: 'Silk Midi Dress',
          href: '/product/silk-midi-dress',
          image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
          price: 320,
          comparePrice: 420,
          badge: 'Sale',
        },
        {
          id: '4',
          name: 'Cashmere Turtleneck',
          href: '/product/cashmere-turtleneck',
          image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
          price: 280,
        },
      ],
    },
    productGrid: {
      title: 'All Products',
      total: 24,
      items: [
        {
          id: '1',
          name: 'Oversized Wool Coat',
          href: '/product/oversized-wool-coat',
          image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&q=80',
          price: 890,
          comparePrice: 1100,
        },
        {
          id: '2',
          name: 'Leather Crossbody Bag',
          href: '/product/leather-crossbody-bag',
          image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
          price: 450,
        },
        {
          id: '3',
          name: 'Silk Midi Dress',
          href: '/product/silk-midi-dress',
          image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
          price: 320,
        },
        {
          id: '4',
          name: 'Cashmere Turtleneck',
          href: '/product/cashmere-turtleneck',
          image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
          price: 280,
        },
        {
          id: '5',
          name: 'Tailored Blazer',
          href: '/product/tailored-blazer',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
          price: 680,
        },
        {
          id: '6',
          name: 'Wide Leg Trousers',
          href: '/product/wide-leg-trousers',
          image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80',
          price: 350,
        },
      ],
      filters: [
        {
          label: 'Category',
          options: [
            { label: 'Clothing', value: 'clothing' },
            { label: 'Shoes', value: 'shoes' },
            { label: 'Accessories', value: 'accessories' },
          ],
        },
        {
          label: 'Size',
          options: [
            { label: 'XS', value: 'xs' },
            { label: 'S', value: 's' },
            { label: 'M', value: 'm' },
            { label: 'L', value: 'l' },
            { label: 'XL', value: 'xl' },
          ],
        },
        {
          label: 'Price',
          options: [
            { label: 'Under $200', value: 'under-200' },
            { label: '$200 - $500', value: '200-500' },
            { label: 'Over $500', value: 'over-500' },
          ],
        },
      ],
    },
    productGallery: {
      images: [
        'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80',
        'https://images.unsplash.com/photo-1581044777550-4c0a0e1b3e9c?w=800&q=80',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
      ],
    },
    relatedProducts: {
      title: 'Complete the Look',
      items: [
        {
          id: '1',
          name: 'Cashmere Blend Scarf',
          href: '/product/cashmere-scarf',
          image: 'https://images.unsplash.com/photo-1584036570357-b7a6b1b0b1e0?w=400&q=80',
          price: 195,
        },
        {
          id: '2',
          name: 'Leather Belt',
          href: '/product/leather-belt',
          image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
          price: 150,
        },
        {
          id: '3',
          name: 'Wool Beanie',
          href: '/product/wool-beanie',
          image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&q=80',
          price: 85,
        },
        {
          id: '4',
          name: 'Leather Gloves',
          href: '/product/leather-gloves',
          image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&q=80',
          price: 120,
        },
      ],
    },
    reviews: {
      items: [
        {
          id: '1',
          author: 'Sarah M.',
          rating: 5,
          content: 'Absolutely stunning quality. The fabric feels luxurious and the fit is perfect.',
          date: '2 weeks ago',
        },
        {
          id: '2',
          author: 'James K.',
          rating: 4,
          content: 'Great design and comfortable. Runs slightly large, so size down.',
          date: '1 month ago',
        },
        {
          id: '3',
          author: 'Emma L.',
          rating: 5,
          content: 'Received so many compliments. Worth every penny.',
          date: '3 weeks ago',
        },
      ],
      averageRating: 4.7,
      total: 12,
    },
    newsletter: {
      title: 'Join the World of Aura',
      description: 'Be the first to know about new arrivals, exclusive drops, and curated edits.',
    },
    search: {
      suggestions: ['Oversized Coat', 'Leather Bag', 'Silk Dress', 'Cashmere Sweater'],
      recent: ['Summer Dress', 'Wool Scarf'],
    },
    cart: {
      items: [
        {
          id: '1',
          name: 'Oversized Wool Coat',
          image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=200&q=80',
          price: 890,
          quantity: 1,
          size: 'M',
          color: 'Black',
        },
        {
          id: '2',
          name: 'Silk Midi Dress',
          image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&q=80',
          price: 320,
          quantity: 1,
          size: 'S',
          color: 'Ivory',
        },
      ],
      totals: { subtotal: 1210, total: 1210 },
    },
    checkout: {
      steps: ['Information', 'Shipping', 'Payment'],
      currentStep: 0,
    },
    breadcrumb: {
      items: [
        { label: 'Home', href: '/' },
        { label: 'Clothing', href: '/category/clothing' },
      ],
    },
    wishlist: {
      items: [
        {
          id: '1',
          name: 'Oversized Wool Coat',
          href: '/product/oversized-wool-coat',
          image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&q=80',
          price: 890,
        },
        {
          id: '2',
          name: 'Leather Crossbody Bag',
          href: '/product/leather-crossbody-bag',
          image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
          price: 450,
        },
      ],
    },
    content: {
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80',
    },
  },
};

export default mockTheme;
