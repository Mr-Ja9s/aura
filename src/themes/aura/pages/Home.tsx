import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import HeroSection from '../components/HeroSection';
import CategoriesSection from '../components/CategoriesSection';
import CollectionsSection from '../components/CollectionsSection';
import FeaturedProductsSection from '../components/FeaturedProductsSection';
import NewsletterSection from '../components/NewsletterSection';
import FooterSection from '../components/FooterSection';

interface HomeProps {
  theme: ThemePackage;
}

function Home({ theme }: HomeProps) {
  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <HeroSection theme={theme} />
        <CategoriesSection theme={theme} />
        <CollectionsSection theme={theme} />
        <FeaturedProductsSection theme={theme} />
        {theme.data.newsletter && <NewsletterSection theme={theme} />}
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Home);
