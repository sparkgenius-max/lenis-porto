import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

interface LenisContextType {
  lenis: Lenis | null;
}

const LenisContext = createContext<LenisContextType>({ lenis: null });

export const useLenis = () => {
  const context = useContext(LenisContext);
  if (!context) {
    throw new Error('useLenis must be used within a LenisProvider');
  }
  return context.lenis;
};

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    try {
      // Add CSS classes to HTML element
      document.documentElement.classList.add('lenis', 'lenis-smooth');
      
      // Initialize Lenis with updated options
      const lenisInstance = new Lenis({
        lerp: 0.1,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      });

      lenisRef.current = lenisInstance;
      setLenis(lenisInstance);

      // RAF for Lenis
      function raf(time: number) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      // Listen to scroll events for debugging
      lenisInstance.on('scroll', (e) => {
        // Uncomment for debugging
        // console.log('Scrolling:', e);
      });

      console.log('Lenis initialized successfully');

      // Cleanup function
      return () => {
        console.log('Cleaning up Lenis');
        document.documentElement.classList.remove('lenis', 'lenis-smooth');
        lenisInstance.destroy();
      };
    } catch (error) {
      console.error('Error initializing Lenis:', error);
    }
  }, []);

  return (
    <LenisContext.Provider value={{ lenis }}>
      {children}
    </LenisContext.Provider>
  );
};