import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

function useInViewportOnce(threshold = 0.01): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px 80px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduced, threshold]);

  return [ref, shown];
}

interface RevealHeadlineProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  immediate?: boolean;
}

export function RevealHeadline({
  lines,
  as = 'h2',
  id,
  className = '',
  immediate = false,
}: RevealHeadlineProps) {
  const [ref, inView] = useInViewportOnce(0.12);
  const revealed = immediate || inView;
  const Tag: ElementType = as;

  return (
    <div ref={ref}>
      <Tag id={id} className={className} style={{ textWrap: 'balance' }}>
        {lines.map((line, idx) => (
          <span key={idx} className="line-clip">
            <span
              className="line-clip-inner"
              data-revealed={revealed ? 'true' : 'false'}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

interface GateRevealMediaProps {
  children: ReactNode;
  className?: string;
}

export function GateRevealMedia({ children, className = '' }: GateRevealMediaProps) {
  const [ref, inView] = useInViewportOnce(0.12);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="gate-reveal h-full w-full" data-revealed={inView ? 'true' : 'false'}>
        <div className="gate-reveal-img h-full w-full">{children}</div>
      </div>
    </div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxFrame({ children, speed = 14, className = '' }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse || window.innerWidth < 1024) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height * 0.5 - window.innerHeight * 0.5;
      const norm = Math.max(-1, Math.min(1, center / Math.max(1, window.innerHeight)));
      el.style.transform = `translate3d(0, ${(norm * speed).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced, speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
