import { useEffect, useId, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/workshopData';
import { LogoEmblem } from './LogoEmblem';

const NAV_LINKS = [
  { to: '/services', label: 'Capabilities' },
  { to: '/projects', label: 'Projects' },
  { to: '/studio', label: 'Blueprint Studio' },
  { to: '/about', label: 'Company' },
  { to: '/faqs', label: 'FAQ' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const mobileMenuId = useId();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 140 && y > lastY + 6) {
        setHiddenOnScroll(true);
      } else if (y < lastY - 6 || y <= 140) {
        setHiddenOnScroll(false);
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3.5 py-2.5 text-[14px] font-medium tracking-[0.005em] transition-colors ${
      isActive ? 'text-[#FFB000]' : 'text-[#F8F8F5]/80 hover:text-[#F8F8F5]'
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[84px] transition-all duration-300 ${
          hiddenOnScroll && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled || mobileOpen
            ? 'border-b border-[#F8F8F5]/14 bg-[#14161A]/95 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
          {/* Left: Brand */}
          <Link
            to="/"
            className="flex items-center gap-3.5 shrink-0 group"
            aria-label="Kaski Gurung Metal Workshop Home"
          >
            <LogoEmblem className="h-14 w-14 shrink-0" />
            <div className="flex flex-col">
              <span className="font-display text-[21px] font-semibold leading-none tracking-[-0.03em] text-[#F8F8F5]">
                Kaski Gurung
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8F8F5]/55">
                Metalworks • Est. 2001
              </span>
            </div>
          </Link>

          {/* Center: Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV_LINKS.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Plate CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/contact"
              className="mw-plate-btn group hidden h-[46px] items-center gap-3 rounded-[5px] bg-[#F8F8F5] pl-4 pr-1.5 text-[14px] font-semibold text-[#14161A] sm:inline-flex"
            >
              <span>Request a quote</span>
              <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[3px] bg-[#FFB000] text-[#14161A] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <button
              type="button"
              className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#F8F8F5]/20 bg-[#14161A]/80 text-[#F8F8F5] hover:border-[#FFB000] lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Industrial Mobile Drawer */}
      {mobileOpen && (
        <div
          id={mobileMenuId}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#14161A] px-6 pt-28 pb-8 text-[#F8F8F5] lg:hidden"
        >
          <nav aria-label="Mobile Primary" className="space-y-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/services', label: 'Capabilities' },
              { to: '/projects', label: 'Projects' },
              { to: '/about', label: 'Company' },
              { to: '/faqs', label: 'FAQ' },
              { to: '/contact', label: 'Contact' },
            ].map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-baseline gap-4 border-b border-[#F8F8F5]/12 py-3"
              >
                <span className="font-mono text-xs text-[#FFB000]">
                  0{idx + 1}
                </span>
                <span className="font-display text-3xl font-semibold tracking-[-0.04em]">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 space-y-4 border-t border-[#F8F8F5]/14 pt-6">
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-between rounded-[5px] bg-[#FFB000] px-5 py-3.5 text-sm font-semibold text-[#14161A]"
            >
              <span>Request a quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F8F8F5]/75">
              <span className="mw-lamp" />
              <span>Quote in 24 h • Free Pokhara site visit</span>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-[#F8F8F5]/75">
              <a href={COMPANY_INFO.phoneHref} className="underline">
                {COMPANY_INFO.phoneDisplay}
              </a>
              <a href={`mailto:${COMPANY_INFO.email}`} className="underline">
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
