import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import CheckoutSection from '../components/CheckoutSection';
import FooterSection from '../components/FooterSection';

interface CheckoutProps {
  theme: ThemePackage;
}

function Checkout({ theme }: CheckoutProps) {
  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <CheckoutSection theme={theme} />
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Checkout);
