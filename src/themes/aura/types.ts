import type { ThemeTokens } from './tokens';
import type { ThemeConfig } from './config';
import type { ThemeManifest } from './manifest';
import type { ThemeSchema } from './schema';
import type { ThemePreset } from './presets';
import type { SectionGroupValue } from './sections';

export interface ThemeData {
  store: {
    name: string;
    logo?: string;
    url: string;
    description?: string;
    email?: string;
    phone?: string;
    address?: string;
    nav: { label: string; href: string; children?: { label: string; href: string }[] }[];
    social: { instagram: string; facebook: string; pinterest: string; tiktok: string };
  };
  page: {
    title: string;
    description?: string;
    image?: string;
  };
  announcementBar?: {
    text: string;
    link?: { href: string; label: string };
  };
  hero?: {
    image?: string;
    headline?: string;
    subtext?: string;
    cta?: { label: string; href: string };
  };
  categories?: {
    title?: string;
    items: { name: string; href: string; image: string; count?: number }[];
  };
  collections?: {
    title?: string;
    items: { name: string; href: string; image: string; description?: string }[];
  };
  featuredProducts?: {
    title?: string;
    items: {
      id: string;
      name: string;
      href: string;
      image: string;
      price: number;
      comparePrice?: number;
      badge?: string;
    }[];
  };
  productGrid?: {
    title?: string;
    items: {
      id: string;
      name: string;
      href: string;
      image: string;
      price: number;
      comparePrice?: number;
    }[];
    total?: number;
    filters?: { label: string; options: { label: string; value: string }[] }[];
  };
  productGallery?: {
    images: string[];
  };
  relatedProducts?: {
    title?: string;
    items: { id: string; name: string; href: string; image: string; price: number }[];
  };
  reviews?: {
    items: { id: string; author: string; rating: number; content: string; date: string }[];
    averageRating?: number;
    total?: number;
  };
  newsletter?: {
    title?: string;
    description?: string;
    backgroundImage?: string;
  };
  search?: {
    query?: string;
    results?: { id: string; name: string; href: string; image: string; price: number }[];
    suggestions?: string[];
    recent?: string[];
  };
  cart?: {
    items: {
      id: string;
      name: string;
      image: string;
      price: number;
      quantity: number;
      size?: string;
      color?: string;
    }[];
    totals: { subtotal: number; shipping?: number; tax?: number; total: number };
  };
  checkout?: {
    steps: string[];
    currentStep: number;
  };
  breadcrumb?: {
    items: { label: string; href: string }[];
  };
  wishlist?: {
    items: {
      id: string;
      name: string;
      href: string;
      image: string;
      price: number;
    }[];
  };
  content?: {
    title?: string;
    body?: string;
    image?: string;
  };
}

export interface ThemePackage {
  data: ThemeData;
  config: ThemeConfig;
  tokens: ThemeTokens;
  manifest: ThemeManifest;
  schema: ThemeSchema;
  presets: ThemePreset[];
  sections: Record<string, SectionGroupValue>;
}

export type { ThemeTokens } from './tokens';
export type { ThemeConfig } from './config';
export type { ThemeManifest } from './manifest';
export type { ThemeSchema } from './schema';
export type { ThemePreset } from './presets';
