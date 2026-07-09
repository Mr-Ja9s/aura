import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import BreadcrumbSection from '../components/BreadcrumbSection';
import HeroSection from '../components/HeroSection';
import ProductGridSection from '../components/ProductGridSection';
import NewsletterSection from '../components/NewsletterSection';
import FooterSection from '../components/FooterSection';

interface CollectionProps {
  theme: ThemePackage;
}

function Collection({ theme }: CollectionProps) {
  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <BreadcrumbSection theme={theme} />
        <HeroSection theme={theme} />
        <ProductGridSection theme={theme} />
        {theme.data.newsletter && <NewsletterSection theme={theme} />}
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Collection);
