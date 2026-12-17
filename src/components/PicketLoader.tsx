import { useEffect, useState } from 'react';

export function PicketLoader() {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem('fenceways_concept_loaded') !== '1';
    } catch {
      return true;
    }
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(false);
      try {
        sessionStorage.setItem('fenceways_concept_loaded', '1');
      } catch {}
      return;
    }

    const t1 = window.setTimeout(() => setFading(true), 460);
    const t2 = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('fenceways_concept_loaded', '1');
      } catch {}
    }, 680);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#26333B] text-white transition-opacity duration-200 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#26333B] p-2 shadow-lg">
        <img
          src="/assets/aistudio/image_a853d85b.png"
          alt=""
          className="h-28 w-auto rounded-xl object-contain"
        />
      </div>
      <div className="mt-5 flex items-center gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-1.5 w-6 rounded-full bg-[#A4663E]"
            style={{
              animation: 'pulse 0.7s ease-in-out infinite',
              animationDelay: `${i * 80}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
