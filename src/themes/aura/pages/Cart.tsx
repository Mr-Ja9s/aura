import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import CartSection from '../components/CartSection';
import FooterSection from '../components/FooterSection';

interface CartProps {
  theme: ThemePackage;
}

function Cart({ theme }: CartProps) {
  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <CartSection theme={theme} />
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Cart);
