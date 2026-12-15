import { Link } from 'react-router-dom';
import { COMPANY_INFO, SERVICES } from '../data/workshopData';
import { LogoEmblem } from './LogoEmblem';

export function Footer() {
  return (
    <footer className="border-t border-[#F8F8F5]/14 bg-[#14161A] text-[#F8F8F5]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Tagline */}
          <div className="lg:col-span-4">
            <Link to="/" className="mb-5 inline-flex items-center gap-3.5 group">
              <LogoEmblem variant="light" className="h-14 w-14 shrink-0" />
              <div className="flex flex-col">
                <span className="font-display text-[21px] font-semibold leading-none tracking-[-0.03em] text-[#F8F8F5]">
                  Kaski Gurung
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8F8F5]/55">
                  Metalworks • Est. 2001
                </span>
              </div>
            </Link>
            <div className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Strong metalwork.
              <br />
              <span className="text-[#F8F8F5]/55">Delivered on time.</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F8F8F5]/60">
              {COMPANY_INFO.name} — Pardi, Pokhara-17, Nepal. Serving homes and
              businesses since {COMPANY_INFO.establishedBS}.
            </p>
            <div className="mt-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000]">
              <span className="mw-lamp" />
              <span>Open Sun–Fri • 7:00 AM – 6:30 PM</span>
            </div>
          </div>

          {/* Directory Columns */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#F8F8F5]/50">
                Capabilities
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.slice(0, 5).map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="text-[#F8F8F5]/80 hover:text-[#FFB000] transition-colors"
                    >
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#F8F8F5]/50">
                Workshop
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/studio"
                    className="text-[#F8F8F5]/80 hover:text-[#FFB000] transition-colors"
                  >
                    Blueprint Studio
                  </Link>
                </li>
                <li>
                  <Link
                    to="/projects"
                    className="text-[#F8F8F5]/80 hover:text-[#FFB000] transition-colors"
                  >
                    All 12 Projects
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-[#F8F8F5]/80 hover:text-[#FFB000] transition-colors"
                  >
                    Machines &amp; Floor
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact#estimator"
                    className="text-[#F8F8F5]/80 hover:text-[#FFB000] transition-colors"
                  >
                    Cost Estimator
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#F8F8F5]/50">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/about"
                    className="text-[#F8F8F5]/80 hover:text-[#FFB000] transition-colors"
                  >
                    About Us (Est. 2001)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faqs"
                    className="text-[#F8F8F5]/80 hover:text-[#FFB000] transition-colors"
                  >
                    Questions &amp; Answers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-[#F8F8F5]/80 hover:text-[#FFB000] transition-colors"
                  >
                    Book Site Visit
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#F8F8F5]/50">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F8F5]/80">
                <li>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono hover:text-[#FFB000] transition-colors"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="break-all hover:text-[#FFB000] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="text-xs leading-relaxed text-[#F8F8F5]/55">
                  {COMPANY_INFO.address}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Spec Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F8F8F5]/14 pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F8F8F5]/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} • Pardi, Pokhara
          </p>
          <p>3000W CNC Fiber Laser • 160T Press Brake • 200°C Powder Coat • SS 304 TIG</p>
        </div>
      </div>
    </footer>
  );
}
