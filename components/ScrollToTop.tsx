import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from './LenisScrollProvider';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    // Scroll to top with Lenis smooth scroll
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  return null;
};

export default ScrollToTop;