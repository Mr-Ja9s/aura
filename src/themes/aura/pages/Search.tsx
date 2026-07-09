import { memo } from 'react';
import type { ThemePackage } from '../types';

import AnnouncementBarSection from '../components/AnnouncementBarSection';
import HeaderSection from '../components/HeaderSection';
import SearchSection from '../components/SearchSection';
import FooterSection from '../components/FooterSection';

interface SearchProps {
  theme: ThemePackage;
}

function Search({ theme }: SearchProps) {
  return (
    <>
      <AnnouncementBarSection theme={theme} />
      <HeaderSection theme={theme} />
      <main id="main-content">
        <SearchSection theme={theme} />
      </main>
      <FooterSection theme={theme} />
    </>
  );
}

export default memo(Search);
