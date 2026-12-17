import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Building2,
  Check,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
  Sliders,
  Users,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SHOWCASE_PROJECTS } from '../data/catalog';
import { MeasuringTapeStats } from '../components/MeasuringTapeStats';
import { PicketDivider } from '../components/PicketDivider';
import { EstimateForm } from '../components/EstimateForm';
import { GateRevealMedia, ParallaxFrame, RevealHeadline } from '../components/RevealPrimitives';
import builderPreviewImg from '../assets/builder-preview.png';

const HeroGateScene = lazy(() => import('../three/HeroGateScene'));

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'A proper phone chat first',
    detail:
      'Every domestic or commercial enquiry gets a direct call or reply within one working day to talk through boundaries, height, and access.',
  },
  {
    step: '02',
    title: 'On-site survey & levels check',
    detail:
      'A senior surveyor walks the line in person, checks slopes, soil conditions, and gate swing clearances before setting post depths.',
  },
  {
    step: '03',
    title: 'Clear written quotation',
    detail:
      'You receive an itemised written specification and quotation—including FSC-certified timber options or CHAS RAMS packs where needed.',
  },
  {
    step: '04',
    title: 'Built by our own crews',
    detail:
      'Our London and Manchester fitters fabricate and install every metre in-house without subcontracting, backed by our 10-year guarantee.',
  },
];

export default function HomePage() {
  const heroTriggerRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const [heroProgress, setHeroProgress] = useState(0);
  const [processProgress, setProcessProgress] = useState(0.25);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroTriggerRef.current) {
        ScrollTrigger.create({
          trigger: heroTriggerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => setHeroProgress(self.progress),
        });
      }

      if (processRef.current) {
        ScrollTrigger.create({
          trigger: processRef.current,
          start: 'top 76%',
          end: 'bottom 52%',
          scrub: true,
          onUpdate: (self) => setProcessProgress(Math.max(0.12, self.progress)),
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const [leadProject, smallProjectA, smallProjectB, wideProject] = SHOWCASE_PROJECTS.slice(0, 4);

  return (
    <div>
      {/* 1. ARCHITECTURAL 3D HERO WITH CLEAR DUAL-SECTOR SPLIT */}
      <section
        ref={heroTriggerRef}
        className="relative h-[165vh] min-h-[900px] bg-[#EFEFEF]"
        aria-label="Hero showcase"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <Suspense
            fallback={
              <div className="absolute inset-0 bg-[#EFEFEF]">
                <img
                  src="/fenceways/slatted-hero.jpg"
                  alt="Architectural slatted timber boundary fence"
                  className="h-full w-full object-cover opacity-90"
                />
              </div>
            }
          >
            <HeroGateScene scrollProgress={heroProgress} />
          </Suspense>

          {/* Architectural scrim preserving 3D gate visibility & crisp legibility */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[90%] bg-gradient-to-t from-[#F7F7F6] from-[58%] via-[#F7F7F6]/96 via-[80%] to-transparent md:h-[54%] md:from-0% md:via-[#F7F7F6]/85"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[60%] bg-gradient-to-r from-[#F7F7F6]/95 via-[#F7F7F6]/70 to-transparent md:block"
            aria-hidden="true"
          />

          <div
            className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-32 pt-20 transition-opacity duration-150 sm:px-8 sm:pb-24 md:pb-12 lg:px-12"
            style={{ opacity: Math.max(0, 1 - heroProgress * 1.7) }}
          >
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#26333B]/15 bg-white/95 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#26333B]">
                <span className="h-2 w-2 rounded-full bg-[#5B2F2C]" aria-hidden="true" />
                <span>Unofficial Concept Redesign · London, Manchester &amp; UK-Wide</span>
              </div>

              <RevealHeadline
                as="h1"
                immediate
                lines={['Precision fencing,', 'built by our own hands.']}
                className="font-display text-3xl font-bold leading-[1.03] text-[#26333B] sm:text-5xl lg:text-[3.5rem]"
              />

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#525860] sm:text-base">
                Hand-built slatted cedar and driveway gates for family gardens alongside 358 security
                mesh and steel palisade perimeters for commercial estates—every metre installed by
                in-house teams under our 10-year guarantee.
              </p>

              {/* TWO EXPLICIT SECTOR PATHS IN HERO */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Link
                  to="/domestic"
                  className="elev-rest card-tilt group flex items-center justify-between rounded-2xl border border-[#26333B]/15 bg-white p-4 text-left hover:border-[#5B2F2C]"
                  data-testid="hero-path-homes"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A4663E]">
                      <Home className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Homes</span>
                    </span>
                    <span className="mt-1 block font-display text-base font-bold text-[#26333B]">
                      Garden Fencing &amp; Gates
                    </span>
                    <span className="mt-0.5 block text-xs text-[#525860]">
                      Slatted timber, closeboard &amp; driveway gates
                    </span>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#5B2F2C] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/commercial-security"
                  className="elev-rest card-tilt group flex items-center justify-between rounded-2xl border border-[#26333B] bg-[#26333B] p-4 text-left text-white hover:bg-[#1B242A]"
                  data-testid="hero-path-commercial"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D7A27C]">
                      <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Commercial &amp; High-Security</span>
                    </span>
                    <span className="mt-1 block font-display text-base font-bold text-white">
                      Mesh, Palisade &amp; Access
                    </span>
                    <span className="mt-0.5 block text-xs text-white/75">
                      358 weldmesh, automated gates &amp; RAMS
                    </span>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#D7A27C] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#525860]">
                <Link
                  to="/estimate-your-fence"
                  className="link-draw font-semibold text-[#5B2F2C]"
                >
                  <span>Get an estimate for yours in 3D</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <span>Scroll to swing gate open</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LEAD WITH REAL FENCEWAYS PROJECT PHOTOGRAPHY */}
      <section className="bg-[#F7F7F6] pt-16 sm:pt-24" aria-labelledby="featured-work-heading">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E3E1] pb-7 sm:flex-row sm:items-end">
            <div>
              <RevealHeadline
                id="featured-work-heading"
                lines={['Completed Fenceways installations', 'across homes and commercial estates']}
                className="font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-4xl"
              />
            </div>
            <Link
              to="/our-work"
              className="link-draw min-h-[44px] py-2 text-sm font-semibold text-[#5B2F2C]"
            >
              <span>View all 9 real project photos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 2A. Lead Domestic Feature */}
          {leadProject && (
            <article className="elev-rest mt-10 grid items-stretch gap-8 rounded-3xl border border-[#E2E3E1] bg-white p-5 sm:p-8 lg:grid-cols-12">
              <GateRevealMedia className="rounded-2xl bg-[#EFEFEF] lg:col-span-7">
                <img
                  src={leadProject.image}
                  alt={leadProject.imageAlt}
                  className="h-full min-h-[260px] w-full rounded-2xl object-cover lg:max-h-[430px]"
                />
              </GateRevealMedia>

              <ParallaxFrame speed={10} className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-[#5B2F2C]">
                    <span>{leadProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#525860]">{leadProject.location}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-[1.12] text-[#26333B] sm:text-3xl">
                    {leadProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525860] sm:text-base">
                    {leadProject.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#E2E3E1] pt-4 text-xs text-[#181A1C]">
                    {leadProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E2E3E1] pt-4">
                  <Link
                    to={`/our-work?project=${leadProject.id}`}
                    className="link-draw min-h-[42px] py-2 text-sm font-semibold text-[#26333B]"
                  >
                    <span>Inspect installation</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </ParallaxFrame>
            </article>
          )}

          {/* 2B. Two Side-by-Side Real Photos (Gate Ironmongery & Commercial Data Centre) */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {[smallProjectA, smallProjectB].filter(Boolean).map((project) => (
              <article
                key={project.id}
                className="card-tilt elev-rest flex flex-col justify-between rounded-3xl border border-[#E2E3E1] bg-white p-5 sm:p-6"
              >
                <div>
                  <GateRevealMedia className="aspect-[16/10] rounded-2xl bg-[#EFEFEF]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full rounded-2xl object-cover"
                    />
                  </GateRevealMedia>

                  <div className="mt-5 flex flex-wrap items-center gap-x-2 text-xs font-semibold text-[#5B2F2C]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#525860]">{project.location}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-[1.15] text-[#26333B]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525860]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EFEFEF] pt-4 text-xs">
                  <span className="font-medium text-[#525860]">{project.system}</span>
                  <Link
                    to={`/our-work?project=${project.id}`}
                    className="link-draw py-1 font-semibold text-[#26333B]"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* 2C. Full-Width Commercial Steel Palisade Showcase */}
          {wideProject && (
            <article className="elev-hover relative z-20 -mb-16 mt-10 overflow-hidden rounded-3xl bg-[#26333B] sm:-mb-20">
              <GateRevealMedia className="aspect-[16/10] w-full sm:aspect-[21/9]">
                <img
                  src={wideProject.image}
                  alt={wideProject.imageAlt}
                  className="h-full w-full object-cover opacity-85"
                />
              </GateRevealMedia>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B242A]/95 via-[#1B242A]/40 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 -mt-32 flex flex-col justify-between gap-4 p-6 text-white sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:flex-row sm:items-end sm:p-10">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D7A27C]">
                    {wideProject.category} · {wideProject.location}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold leading-[1.1] text-white sm:text-3xl">
                    {wideProject.title}
                  </h3>
                  <p className="mt-2 hidden text-sm leading-relaxed text-white/80 sm:block">
                    {wideProject.summary}
                  </p>
                </div>
                <Link
                  to="/commercial-security"
                  className="btn-latch inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl bg-[#5B2F2C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#492523] sm:self-auto"
                >
                  <span>Explore Commercial &amp; Security</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* 3. VERIFIED FENCEWAYS METRICS TAPE */}
      <div className="bg-[#EFEFEF] pt-16 sm:pt-20">
        <MeasuringTapeStats />
      </div>

      {/* 4. GET AN ESTIMATE FOR YOURS — WITH REAL 3D BUILDER SCREENSHOT PREVIEW */}
      <section
        className="border-b border-[#E2E3E1] bg-white py-16 sm:py-24"
        aria-labelledby="builder-preview-heading"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B2F2C]">
                <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive 3D Fence Builder</span>
              </span>
              <RevealHeadline
                id="builder-preview-heading"
                lines={['Get an estimate', 'for your boundary']}
                className="mt-2 font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-4xl"
              />
              <p className="mt-4 text-base leading-relaxed text-[#525860]">
                Switch seamlessly between horizontal slatted timber, closeboard panels, 358 security
                mesh, or steel palisade. Choose heights from 1.2 m to 2.4 m, adjust perimeter length
                in metres, open a matched gate leaf in 3D, and send your layout to the demo form.
              </p>

              <ul className="mt-5 space-y-2 text-xs text-[#181A1C]">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#5B2F2C]" aria-hidden="true" />
                  <span>Calculates bay counts, post numbers &amp; gate hardware specs</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#5B2F2C]" aria-hidden="true" />
                  <span>Written quotation issued strictly after an on-site level survey</span>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/estimate-your-fence"
                  className="btn-latch inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#26333B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5B2F2C]"
                  data-testid="home-get-estimate-cta"
                >
                  <span>Get an estimate for yours</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Link
                to="/estimate-your-fence"
                className="elev-rest group block overflow-hidden rounded-3xl border border-[#E2E3E1] bg-[#EFEFEF]"
                aria-label="Open interactive 3D fence estimator"
              >
                <div className="flex items-center justify-between border-b border-[#E2E3E1] bg-[#F7F7F6] px-5 py-3 text-xs text-[#525860]">
                  <span className="font-mono font-semibold text-[#26333B]">
                    3D Builder · Slatted Timber &amp; Gate Preview
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 font-semibold text-[#5B2F2C] group-hover:bg-[#5B2F2C] group-hover:text-white">
                    Open tool
                  </span>
                </div>
                <div className="relative w-full overflow-hidden bg-[#EFEFEF]">
                  <img
                    src={builderPreviewImg}
                    alt="Interactive 3D Fence Builder showing slatted cedar fencing and bi-parting gates on lawn"
                    className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HUMAN CRAFTSMANSHIP & IN-HOUSE CREWS */}
      <section
        className="border-b border-[#E2E3E1] bg-[#F7F7F6] py-16 sm:py-24"
        aria-labelledby="human-craft-heading"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B2F2C]">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>In-House Craftsmen · No Subcontractors</span>
              </span>
              <RevealHeadline
                id="human-craft-heading"
                lines={['The people who measure your site', 'are the same crews who build it']}
                className="mt-2 font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-4xl"
              />
            </div>
            <p className="text-sm leading-relaxed text-[#525860] lg:col-span-5">
              Rather than passing work to agencies, Fenceways runs uniformed carpentry and steel
              erection crews from our London and Manchester yards—bringing laser levels, cut timber,
              and stainless fixings in our own vans.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Primary Team Photo */}
            <article className="elev-rest overflow-hidden rounded-3xl border border-[#E2E3E1] bg-white p-4 sm:p-5 lg:col-span-7">
              <GateRevealMedia className="aspect-[16/10] rounded-2xl bg-[#EFEFEF]">
                <img
                  src="/fenceways/slatted-gate.jpg"
                  alt="Two Fenceways craftsmen in branded hoodies fitting custom horizontal timber slats"
                  className="h-full w-full rounded-2xl object-cover"
                />
              </GateRevealMedia>
              <div className="mt-4 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#26333B]">
                    Tailored on-site carpentry
                  </h3>
                  <p className="mt-1 text-sm text-[#525860]">
                    Slats cut and spaced on site around sloping lawns, brickwork piers, and side gates.
                  </p>
                </div>
                <Link
                  to="/domestic"
                  className="link-draw shrink-0 text-xs font-semibold text-[#5B2F2C]"
                >
                  <span>Domestic teams</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Stacked Craftsman & London Fleet Photos */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <article className="elev-rest flex items-center gap-4 rounded-3xl border border-[#E2E3E1] bg-white p-4">
                <img
                  src="/fenceways/domestic-slatted.jpg"
                  alt="Fenceways installer in branded polo checking vertical alignment against red brickwork"
                  className="h-28 w-28 shrink-0 rounded-2xl object-cover sm:h-32 sm:w-36"
                />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A4663E]">
                    Post &amp; Plumb Precision
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#26333B]">
                    Clean footings, zero rush
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525860]">
                    Every post set deep in concrete with tidy brickwork junctions and left swept clean.
                  </p>
                </div>
              </article>

              <article className="elev-rest flex items-center gap-4 rounded-3xl border border-[#E2E3E1] bg-white p-4">
                <img
                  src="/fenceways/london-residential.jpg"
                  alt="Fenceways Mercedes Sprinter service van parked on a London terrace street"
                  className="h-28 w-28 shrink-0 rounded-2xl object-cover sm:h-32 sm:w-36"
                />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B2F2C]">
                    London &amp; Manchester Fleet
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#26333B]">
                    Direct from our two yards
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525860]">
                    Same-week site surveys across Greater London, Cheshire, and nationwide routes.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <PicketDivider topColor="#F7F7F6" bottomColor="#EFEFEF" />

      {/* 6. HOMES VS COMMERCIAL SPLIT OVERVIEW */}
      <section className="bg-[#EFEFEF] py-16 sm:py-24" aria-labelledby="sectors-heading">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <RevealHeadline
              id="sectors-heading"
              lines={['Dedicated teams for homes', 'and critical commercial sites']}
              className="font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-4xl"
            />
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="card-tilt elev-rest flex flex-col justify-between rounded-3xl border border-[#E2E3E1] bg-white p-7 lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A4663E]">
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Domestic Division</span>
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#26333B]">
                  Bespoke timber boundaries &amp; made-to-measure gates
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525860]">
                  Single and double-sided slatted timber, pressure-treated closeboard runs, and
                  custom garden or driveway gates fitted with stainless steel ironmongery and
                  FSC-certified timber options.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/domestic"
                  className="link-draw min-h-[42px] py-2 text-xs font-semibold text-[#26333B]"
                >
                  <span>Explore Domestic Fencing</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="card-tilt elev-rest flex flex-col justify-between rounded-3xl border border-[#26333B] bg-[#26333B] p-7 text-white lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D7A27C]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Commercial &amp; High-Security Division</span>
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  358 weldmesh, steel palisade, bollards &amp; schools
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Engineered perimeter security delivered nationwide under full RAMS, backed by
                  CHAS accreditation, £10m public liability, and £5m professional indemnity cover.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/commercial-security"
                  className="btn-latch inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#5B2F2C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#492523]"
                >
                  <span>Explore Commercial &amp; Security</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 4-STEP PROCESS DRAWN AS ARCHITECTURAL RAILS ON SCROLL */}
      <section
        ref={processRef}
        className="arch-grain border-y border-[#E2E3E1] bg-white py-16 sm:py-24"
        aria-labelledby="process-heading"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="max-w-xl">
            <RevealHeadline
              id="process-heading"
              lines={['How every installation runs', 'from first call to final sign-off']}
              className="font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-4xl"
            />
          </div>

          <div className="relative mt-12">
            <div
              className="pointer-events-none absolute left-6 right-6 top-4 hidden h-5 lg:block"
              aria-hidden="true"
            >
              <div className="relative h-[3px] w-full rounded-full bg-[#26333B]/15">
                <div
                  className="h-full rounded-full bg-[#5B2F2C] transition-[width] duration-150"
                  style={{ width: `${processProgress * 100}%` }}
                />
              </div>
              <div className="relative mt-3 h-[3px] w-full rounded-full bg-[#26333B]/10">
                <div
                  className="h-full rounded-full bg-[#26333B] transition-[width] duration-200"
                  style={{ width: `${Math.max(0, processProgress * 100 - 4)}%` }}
                />
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item, idx) => {
                const threshold = idx / (PROCESS_STEPS.length - 1);
                const active = processProgress >= threshold * 0.85;
                return (
                  <div key={item.step} className="relative">
                    <div
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 font-mono text-sm font-semibold transition-all duration-300 ${
                        active
                          ? 'elev-rest border-[#26333B] bg-[#26333B] text-white'
                          : 'border-[#E2E3E1] bg-[#F7F7F6] text-[#525860]'
                      }`}
                    >
                      <span>{item.step}</span>
                      <span
                        className={`absolute -top-1.5 h-1.5 w-3 rounded-full transition-colors duration-300 ${
                          active ? 'bg-[#5B2F2C]' : 'bg-transparent'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#26333B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525860]">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. LONDON & MANCHESTER HUBS + DEMO ENQUIRY FORM */}
      <section className="bg-[#F7F7F6] py-16 sm:py-24" aria-labelledby="home-cta-heading">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <RevealHeadline
                id="home-cta-heading"
                lines={['London & Manchester offices,', 'nationwide UK delivery']}
                className="font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-4xl"
              />
              <p className="mt-4 text-base leading-relaxed text-[#525860]">
                Every site receives an in-person visit prior to quoting. Try the interactive demo
                enquiry form or check verified office lines below.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#E2E3E1] pt-6">
                {COMPANY_CONFIG.offices.map((office) => (
                  <div key={office.city} className="rounded-2xl border border-[#E2E3E1] bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#5B2F2C]">
                        {office.city}
                      </span>
                      <span className="font-mono text-xs text-[#525860]">{office.postcode}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#181A1C]">{office.address}</p>
                    <a
                      href={office.phoneHref}
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#26333B] hover:text-[#5B2F2C]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#5B2F2C]" aria-hidden="true" />
                      <span>{office.phoneDisplay}</span>
                    </a>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-[#E2E3E1] pt-5">
                <ul className="grid grid-cols-1 gap-2 text-xs text-[#525860] sm:grid-cols-2">
                  {COMPANY_CONFIG.serviceRegions.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="elev-rest rounded-3xl border border-[#E2E3E1] bg-white p-6 sm:p-8 lg:col-span-7">
              <EstimateForm source="home_cta" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
