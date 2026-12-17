import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Check, Home } from 'lucide-react';
import { DOMESTIC_SERVICES } from '../data/catalog';
import { COMPANY_CONFIG } from '../config/company';
import { PicketDivider } from '../components/PicketDivider';
import { GateRevealMedia, RevealHeadline } from '../components/RevealPrimitives';

const FenceMini3D = lazy(() => import('../three/FenceMini3D'));

export default function FencesGatesPage() {
  const [inspecting3D, setInspecting3D] = useState<Record<string, boolean>>({});

  return (
    <div className="bg-[#F7F7F6]">
      <section className="border-b border-[#E2E3E1] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A4663E]">
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Domestic Division</span>
            </span>
            <RevealHeadline
              as="h1"
              immediate
              lines={['Garden fencing and gates', 'built to suit your home']}
              className="mt-2 font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-5xl"
            />
            <p className="mt-4 text-base leading-relaxed text-[#525860]">
              From horizontal slatted screening in Western red cedar to double-sided panels and
              custom stainless-hardware gates—every residential boundary is fabricated and fitted
              in-house under our 10-year installation guarantee.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/estimate-your-fence?material=slatted_timber"
                className="btn-latch inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#26333B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B2F2C]"
              >
                <span>Get an estimate for yours (3D)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/commercial-security"
                className="inline-flex min-h-[46px] items-center rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] px-5 py-2.5 text-sm font-semibold text-[#26333B] hover:border-[#26333B]/40"
              >
                Switch to Commercial &amp; Security
              </Link>
            </div>
          </div>
        </div>
      </section>

      {DOMESTIC_SERVICES.map((item, idx) => {
        const bgClass = idx % 2 === 0 ? 'bg-[#F7F7F6]' : 'bg-[#EFEFEF]';
        const reverse = idx % 2 === 1;
        const show3D = !!inspecting3D[item.id];

        return (
          <div key={item.id}>
            <section id={item.id} className={`${bgClass} py-14 sm:py-20`}>
              <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  <div className={`${reverse ? 'lg:order-2' : ''} lg:col-span-6`}>
                    <div className="elev-rest overflow-hidden rounded-3xl border border-[#E2E3E1] bg-white">
                      <div className="aspect-[16/11] w-full bg-[#EFEFEF]">
                        {show3D ? (
                          <Suspense
                            fallback={
                              <div className="flex h-full items-center justify-center text-xs text-[#26333B]">
                                Loading 3D section...
                              </div>
                            }
                          >
                            <FenceMini3D preset={item.miniPreset} title={item.title} />
                          </Suspense>
                        ) : (
                          <GateRevealMedia className="h-full w-full">
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              className="h-full w-full object-cover"
                            />
                          </GateRevealMedia>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E3E1] bg-[#F7F7F6] px-5 py-3">
                        <span className="text-xs font-medium text-[#525860]">{item.specBadge}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setInspecting3D((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#5B2F2C] hover:bg-[#5B2F2C] hover:text-white"
                        >
                          <Box className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{show3D ? 'Show Real Photo' : 'Preview 3D Structure'}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className={`${reverse ? 'lg:order-1' : ''} lg:col-span-6`}>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#A4663E]">
                      0{idx + 1} · {item.subtitle}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#26333B] sm:text-3xl">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#525860]">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#E2E3E1] pt-5">
                      {item.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm text-[#181A1C]">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5B2F2C]"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        to={`/estimate-your-fence?material=${item.miniPreset.material}&gate=${item.miniPreset.gate}`}
                        className="btn-latch inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#5B2F2C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#492523]"
                      >
                        <span>Configure in 3D</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/contact#estimate-form"
                        state={{
                          sector: 'Domestic',
                          fenceType: item.title,
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-[#26333B]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#26333B] hover:bg-[#EFEFEF]"
                      >
                        Demo Enquiry Form
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {idx < DOMESTIC_SERVICES.length - 1 && (
              <PicketDivider
                topColor={idx % 2 === 0 ? '#F7F7F6' : '#EFEFEF'}
                bottomColor={idx % 2 === 0 ? '#EFEFEF' : '#F7F7F6'}
              />
            )}
          </div>
        );
      })}

      {/* Guarantee Summary Banner */}
      <section className="border-t border-[#E2E3E1] bg-white py-14">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#E2E3E1] bg-[#F7F7F6] p-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-[#26333B]">
                {COMPANY_CONFIG.guaranteeHeadline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#525860]">
                {COMPANY_CONFIG.guaranteeDetail}
              </p>
            </div>
            <Link
              to="/our-work?filter=Domestic"
              className="btn-latch inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl bg-[#26333B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5B2F2C]"
            >
              <span>See Domestic Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
