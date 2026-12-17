import { useEffect, useRef, useState } from 'react';
import { COMPANY_CONFIG } from '../config/company';

interface FactCard {
  metric: string;
  label: string;
  detail: string;
}

const VERIFIED_CARDS: FactCard[] = [
  {
    metric: '10 yr',
    label: 'Installation guarantee',
    detail: 'Covering workmanship and exterior fixings on every installation',
  },
  {
    metric: 'In-House',
    label: 'Our own teams',
    detail: 'Designed, fabricated and fitted solely by our London & Manchester crews',
  },
  {
    metric: 'FSC',
    label: 'Certified timber option',
    detail: 'Responsibly sourced timber where specified + stainless steel gate gear',
  },
  {
    metric: 'UK-Wide',
    label: 'London & Manchester',
    detail: 'Dedicated garden craftsmen & CHAS-accredited commercial teams',
  },
];

export function MeasuringTapeStats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActivated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-y border-[#E2E3E1] bg-[#EFEFEF] py-14 sm:py-16"
      aria-label="Verified Fenceways Standards"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <div
          className="relative mb-10 h-8 overflow-hidden rounded-xl border border-[#E2E3E1] bg-white px-1 shadow-2xs"
          aria-hidden="true"
        >
          <div
            className="flex h-full items-end justify-between px-2 transition-all duration-700 ease-out"
            style={{
              width: activated ? '100%' : '18%',
              opacity: activated ? 1 : 0.3,
            }}
          >
            {Array.from({ length: 49 }).map((_, idx) => {
              const isMajor = idx % 8 === 0;
              const isMedium = idx % 4 === 0 && !isMajor;
              return (
                <div key={idx} className="flex flex-col items-center">
                  {isMajor && (
                    <span className="mb-0.5 font-mono text-[9px] font-semibold text-[#5B2F2C]">
                      {(idx / 4).toFixed(0)} m
                    </span>
                  )}
                  <div
                    className={`w-[1px] ${
                      isMajor
                        ? 'h-3.5 bg-[#5B2F2C]'
                        : isMedium
                          ? 'h-2.5 bg-[#26333B]/60'
                          : 'h-1.5 bg-[#26333B]/25'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_CARDS.map((card, i) => (
            <div
              key={card.label}
              className="rounded-2xl border border-[#E2E3E1] bg-white p-5 transition-all duration-500"
              style={{
                transitionDelay: `${i * 75}ms`,
                opacity: activated ? 1 : 0,
                transform: activated ? 'translateY(0)' : 'translateY(10px)',
              }}
            >
              <div className="font-display text-3xl font-bold tracking-tight text-[#26333B] sm:text-4xl">
                {card.metric}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#5B2F2C]">{card.label}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525860]">{card.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 border-t border-[#E2E3E1] pt-5 text-xs text-[#525860]">
          {COMPANY_CONFIG.responseCommitment} · Commercial schemes backed by £10m public liability &amp;
          £5m professional indemnity insurance.
        </p>
      </div>
    </section>
  );
}
