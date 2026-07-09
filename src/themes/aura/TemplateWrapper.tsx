import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import type { ThemePackage } from './types';

const Home = lazy(() => import('./pages/Home'));
const Category = lazy(() => import('./pages/Category'));
const Collection = lazy(() => import('./pages/Collection'));
const Product = lazy(() => import('./pages/Product'));
const Search = lazy(() => import('./pages/Search'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Refund = lazy(() => import('./pages/Refund'));
const Shipping = lazy(() => import('./pages/Shipping'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

interface TemplateWrapperProps {
  page: string;
  theme: ThemePackage;
}

const pages: Record<string, (theme: ThemePackage) => ReactNode> = {
  home: (t) => <Home theme={t} />,
  category: (t) => <Category theme={t} />,
  collection: (t) => <Collection theme={t} />,
  product: (t) => <Product theme={t} />,
  search: (t) => <Search theme={t} />,
  cart: (t) => <Cart theme={t} />,
  checkout: (t) => <Checkout theme={t} />,
  wishlist: (t) => <Wishlist theme={t} />,
  about: (t) => <About theme={t} />,
  contact: (t) => <Contact theme={t} />,
  privacy: (t) => <Privacy theme={t} />,
  refund: (t) => <Refund theme={t} />,
  shipping: (t) => <Shipping theme={t} />,
  terms: (t) => <Terms theme={t} />,
  notFound: (t) => <NotFound theme={t} />,
};

function PageFallback() {
  return <div style={{ minHeight: '100vh' }} />;
}

export default function TemplateWrapper({ page, theme }: TemplateWrapperProps) {
  const render = pages[page] ?? pages.notFound;
  return <Suspense fallback={<PageFallback />}>{render(theme)}</Suspense>;
}
