import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenisScroll } from '../../lib/lenis';
import { Cursor } from '../primitives/Cursor';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { scrollTo } = useLenisScroll();

  useEffect(() => {
    scrollTo(0, { immediate: true });
  }, [location.pathname, scrollTo]);

  return (
    <div className="min-h-dvh flex flex-col ark-aurora-wash">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 pt-24 md:pt-28" tabIndex={-1}>
        {children}
      </main>

      <Footer />
      <Cursor />
    </div>
  );
};
