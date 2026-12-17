import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteChrome } from './components/SiteChrome';
import { AskFencewaysChat } from './components/AskFencewaysChat';
import { PicketLoader } from './components/PicketLoader';
import HomePage from './pages/HomePage';
import FencesGatesPage from './pages/FencesGatesPage';
import CommercialSecurityPage from './pages/CommercialSecurityPage';
import DesignFencePage from './pages/DesignFencePage';
import OurWorkPage from './pages/OurWorkPage';
import AboutContactPage from './pages/AboutContactPage';

const SideFenceMargins = lazy(() => import('./three/SideFenceMargins'));

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAnimatingTransition, setIsAnimatingTransition] = useState(false);

  const isEstimatePage =
    location.pathname === '/estimate-your-fence' || location.pathname === '/design-your-fence';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setScrollProgress(0);
    setIsAnimatingTransition(true);
    const t = window.setTimeout(() => setIsAnimatingTransition(false), 260);
    return () => window.clearTimeout(t);
  }, [location.pathname]);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafId = 0;

    const updateScrollProgress = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = window.scrollY / max;
      setScrollProgress((prev) => (Math.abs(prev - next) > 0.002 ? next : prev));
    };

    if (!isTouch && !prefersReduced) {
      lenis = new Lenis({
        lerp: 0.14,
        smoothWheel: true,
        wheelMultiplier: 1,
      });

      lenis.on('scroll', () => {
        ScrollTrigger.update();
        updateScrollProgress();
      });

      const onRaf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(onRaf);
      };
      rafId = window.requestAnimationFrame(onRaf);

      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      updateScrollProgress();

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', updateScrollProgress);
        lenis?.destroy();
      };
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, [location.pathname]);

  return (
    <>
      <PicketLoader />

      {!isEstimatePage && (
        <Suspense fallback={null}>
          <SideFenceMargins scrollProgress={scrollProgress} />
        </Suspense>
      )}

      <SiteChrome scrollProgress={scrollProgress} chatButton={<AskFencewaysChat />}>
        <div
          key={location.pathname}
          className={`transition-opacity duration-200 ${
            isAnimatingTransition ? 'opacity-90' : 'opacity-100'
          }`}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/domestic" element={<FencesGatesPage />} />
            <Route path="/commercial-security" element={<CommercialSecurityPage />} />
            <Route path="/our-work" element={<OurWorkPage />} />
            <Route path="/contact" element={<AboutContactPage />} />
            <Route path="/estimate-your-fence" element={<DesignFencePage />} />

            {/* Clean backwards-compatible aliases */}
            <Route path="/fences-and-gates" element={<Navigate to="/domestic" replace />} />
            <Route path="/design-your-fence" element={<Navigate to="/estimate-your-fence" replace />} />
            <Route path="/about-contact" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
      </SiteChrome>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
