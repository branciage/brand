import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { VERIFIED_FAQS } from '../data/catalog';
import { EstimateForm } from '../components/EstimateForm';
import { RevealHeadline } from '../components/RevealPrimitives';

interface ContactRouteState {
  fenceType?: string;
  sector?: 'Domestic' | 'Commercial & High-Security';
  designSummary?: string;
}

export default function AboutContactPage() {
  const location = useLocation();
  const routeState = (location.state as ContactRouteState | null) ?? null;
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    if (location.hash === '#estimate-form') {
      const target = document.getElementById('estimate-form');
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      }
    }
  }, [location.hash]);

  return (
    <div className="bg-[#F7F7F6]">
      {/* Header Band */}
      <section className="border-b border-[#E2E3E1] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5B2F2C]">
                London · Manchester · Nationwide UK
              </span>
              <RevealHeadline
                as="h1"
                immediate
                lines={['Speak with Fenceways', 'in London or Manchester']}
                className="mt-2 font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-5xl"
              />
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525860]">
                {COMPANY_CONFIG.responseCommitment}. Every residential garden installation and
                commercial perimeter contract is handled by our own teams with a 10-year
                installation guarantee.
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-3xl border border-[#26333B]/15 bg-[#26333B] p-5 text-white lg:col-span-4">
              <div className="flex h-24 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#26333B] p-0.5">
                <img
                  src="/assets/aistudio/image_a853d85b.png"
                  alt="Fenceways London Manchester logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-xs">
                <p className="font-display text-sm font-bold text-white">
                  {COMPANY_CONFIG.legalName}
                </p>
                <p className="mt-1 font-mono text-white/70">Co. No. {COMPANY_CONFIG.companyNumber}</p>
                <p className="mt-2 text-white/80">{COMPANY_CONFIG.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices & Demo Enquiry Section */}
      <section id="estimate-form" className="scroll-mt-24 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Verified Office Details */}
            <div className="space-y-6 lg:col-span-5">
              {COMPANY_CONFIG.offices.map((office) => (
                <div
                  key={office.city}
                  className="elev-rest rounded-3xl border border-[#E2E3E1] bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold text-[#26333B]">
                      {office.city} Office
                    </h2>
                    <span className="rounded-full bg-[#F7F7F6] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#5B2F2C]">
                      {office.postcode}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#525860]">{office.address}</p>
                  <div className="mt-4 border-t border-[#EFEFEF] pt-3">
                    <a
                      href={office.phoneHref}
                      className="inline-flex items-center gap-2 font-mono text-base font-semibold text-[#26333B] hover:text-[#5B2F2C]"
                    >
                      <Phone className="h-4 w-4 text-[#5B2F2C]" aria-hidden="true" />
                      <span>{office.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              ))}

              <div className="rounded-3xl border border-[#E2E3E1] bg-white p-6 text-sm text-[#525860]">
                <div className="flex items-center gap-2.5 font-semibold text-[#26333B]">
                  <Mail className="h-4 w-4 text-[#5B2F2C]" aria-hidden="true" />
                  <a href={`mailto:${COMPANY_CONFIG.email}`} className="hover:text-[#5B2F2C]">
                    {COMPANY_CONFIG.email}
                  </a>
                </div>
                <div className="mt-3 flex items-center gap-2.5 text-xs">
                  <Clock className="h-4 w-4 text-[#5B2F2C]" aria-hidden="true" />
                  <span>{COMPANY_CONFIG.hours}</span>
                </div>
                <div className="mt-4 border-t border-[#EFEFEF] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#26333B]">
                    Coverage Regions
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {COMPANY_CONFIG.serviceRegions.map((area) => (
                      <li key={area} className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#5B2F2C]" aria-hidden="true" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E3E1] bg-[#EFEFEF] p-6">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#26333B]">
                  Verified Commitments
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-[#181A1C]">
                  {COMPANY_CONFIG.verifiedFacts.map((fact) => (
                    <li key={fact} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Interactive Demo Enquiry Form */}
            <div className="elev-rest rounded-3xl border border-[#E2E3E1] bg-white p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#26333B]">
                Enquiry Preview (Concept Demo)
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-[#525860]">
                Test how an enquiry flows from the 3D estimator without submitting personal data.
              </p>
              <EstimateForm
                initialFenceType={routeState?.fenceType}
                initialSector={routeState?.sector}
                initialDesignSummary={routeState?.designSummary}
                source="contact_page"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Verified FAQs */}
      <section className="border-t border-[#E2E3E1] bg-white py-14 sm:py-20" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <h2 id="faq-heading" className="font-display text-2xl font-bold text-[#26333B] sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-[#E2E3E1] overflow-hidden rounded-3xl border border-[#E2E3E1] bg-[#F7F7F6] px-5 sm:px-6">
            {VERIFIED_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold text-[#26333B] hover:text-[#5B2F2C]"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#5B2F2C]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-[#525860]">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
