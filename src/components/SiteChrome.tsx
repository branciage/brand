import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mail, Menu, Phone, ShieldAlert, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface SiteChromeProps {
  children: ReactNode;
  scrollProgress: number;
  chatButton?: ReactNode;
}

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/domestic', label: 'Domestic', end: false },
  { to: '/commercial-security', label: 'Commercial & Security', end: false },
  { to: '/our-work', label: 'Our Work', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

const LOGO_SRC = '/assets/aistudio/image_a853d85b.png';

export function SiteChrome({ children, scrollProgress, chatButton }: SiteChromeProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isEstimatePage =
    location.pathname === '/estimate-your-fence' || location.pathname === '/design-your-fence';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const progressScale = Math.max(0.02, Math.min(1, scrollProgress));

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#F7F7F6] text-[#181A1C]">
      {/* Compact Sticky Header with Attached Logo */}
      <header
        className={`sticky top-0 z-40 border-b border-[#E2E3E1] transition-all duration-300 ${
          scrolled ? 'bg-white/95 shadow-sm backdrop-blur-sm' : 'bg-white'
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-8 lg:px-12 ${
            scrolled ? 'h-14' : 'h-16'
          }`}
        >
          {/* Fenceways Brand Lockup with Attached Logo */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26333B]"
            aria-label="Fenceways Concept Home"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#26333B] p-0.5 shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
              <img
                src={LOGO_SRC}
                alt="Fenceways emblem"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight text-[#26333B] sm:text-lg">
                Fenceways
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#525860]">
                London · Manchester
              </span>
            </span>
          </Link>

          {/* Compact Desktop Navigation */}
          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-7"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'font-semibold text-[#5B2F2C]'
                      : 'text-[#181A1C]/80 hover:text-[#26333B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#5B2F2C]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <Link
              to="/estimate-your-fence"
              className="btn-latch inline-flex min-h-[38px] shrink-0 items-center rounded-xl bg-[#26333B] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#5B2F2C]"
            >
              Get Estimate
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E3E1] bg-white text-[#26333B] transition-colors hover:bg-[#EFEFEF]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Thin Rosewood Reading Progress Line */}
        <div className="relative h-[2px] w-full bg-[#EFEFEF]" aria-hidden="true">
          <div
            className="h-full origin-left bg-[#5B2F2C] transition-transform duration-150"
            style={{ transform: `scaleX(${progressScale})` }}
          />
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E2E3E1] bg-white px-5 pb-6 pt-3 lg:hidden">
            <nav className="flex flex-col divide-y divide-[#EFEFEF]" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `py-3.5 text-sm font-medium ${
                      isActive ? 'font-semibold text-[#5B2F2C]' : 'text-[#181A1C]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/estimate-your-fence"
                className="mt-4 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#26333B] px-5 py-3 text-sm font-semibold text-white"
              >
                Get an estimate for yours (3D)
              </Link>
              <div className="mt-4 grid grid-cols-2 gap-3 pt-4 text-xs text-[#525860]">
                {COMPANY_CONFIG.offices.map((office) => (
                  <a
                    key={office.city}
                    href={office.phoneHref}
                    className="rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] p-3 font-medium text-[#26333B]"
                  >
                    <span className="block text-[10px] uppercase tracking-wider text-[#525860]">
                      {office.city}
                    </span>
                    <span className="mt-0.5 block font-mono font-semibold">
                      {office.phoneDisplay}
                    </span>
                  </a>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="relative flex-1">
        {children}
      </main>

      {/* Fenceways Rounded Slate Architectural Footer */}
      <footer className="relative z-30 border-t border-[#1B242A] bg-[#26333B] text-white">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10 lg:px-14">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Lockup + Official Attached Logo */}
            <div className="md:col-span-4">
              <div className="flex items-start gap-4">
                <div className="shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#26333B] p-1 shadow-sm">
                  <img
                    src={LOGO_SRC}
                    alt="Fenceways London Manchester logo"
                    className="h-28 w-auto rounded-xl object-contain"
                  />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    {COMPANY_CONFIG.name}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    {COMPANY_CONFIG.tagline}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-white/60">
                    {COMPANY_CONFIG.legalName} · Co. No. {COMPANY_CONFIG.companyNumber}
                  </p>
                </div>
              </div>
            </div>

            {/* Manchester & London Offices */}
            <div className="grid gap-6 sm:grid-cols-2 md:col-span-5">
              {COMPANY_CONFIG.offices.map((office) => (
                <div key={office.city} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D7A27C]">
                    {office.city} Office
                  </h3>
                  <p className="mt-2 text-sm text-white/90">{office.address}</p>
                  <p className="font-mono text-xs text-white/70">{office.postcode}</p>
                  <a
                    href={office.phoneHref}
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-white hover:text-[#D7A27C]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D7A27C]" aria-hidden="true" />
                    <span>{office.phoneDisplay}</span>
                  </a>
                </div>
              ))}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:col-span-2">
                <a
                  href={`mailto:${COMPANY_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#D7A27C]" aria-hidden="true" />
                  <span>{COMPANY_CONFIG.email}</span>
                </a>
                <p className="mt-1 text-xs text-white/65">
                  {COMPANY_CONFIG.hours} · {COMPANY_CONFIG.coverageSummary}
                </p>
              </div>
            </div>

            {/* Site Navigation */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-white/85 transition-colors hover:text-[#D7A27C]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/estimate-your-fence"
                    className="font-semibold text-[#D7A27C] hover:text-white"
                  >
                    Get an estimate for yours (3D)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Mandatory Concept Disclaimer Bar */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5 text-xs text-white/90">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#D7A27C]" aria-hidden="true" />
              <span className="font-medium">{COMPANY_CONFIG.disclaimer}</span>
            </div>
            <p className="text-xs text-white/65">
              10-year installation guarantee · In-house teams · Demo enquiry preview only
            </p>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Bottom Action Bar */}
      {!isEstimatePage && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2E3E1] bg-white/95 backdrop-blur-sm md:hidden">
          <div className="grid grid-cols-2 gap-2 p-2">
            <Link
              to="/contact"
              className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] text-xs font-semibold text-[#26333B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#5B2F2C]" aria-hidden="true" />
              <span>London &amp; MCR</span>
            </Link>
            <Link
              to="/estimate-your-fence"
              className="flex min-h-[42px] items-center justify-center rounded-xl bg-[#26333B] text-xs font-semibold text-white"
            >
              Get Estimate (3D)
            </Link>
          </div>
        </div>
      )}

      {chatButton}
    </div>
  );
}
