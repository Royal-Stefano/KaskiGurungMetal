import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/workshopData';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { Reveal } from '../components/Reveal';

export function ServicesPage() {
  const [openIdx, setOpenIdx] = useState(0);

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div>
      {/* Concise Page Hero */}
      <section className="border-b border-[#F8F8F5]/14 bg-[#14161A] pt-36 pb-14 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            <span className="mw-lamp" />
            <span>
              <Link to="/" className="text-[#F8F8F5]/55 hover:text-white">
                Home
              </Link>{' '}
              / Capabilities
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            What we <span className="mw-amb">build.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F8F8F5]/70 sm:text-lg">
            Custom gates, roof trusses, stainless railings, and precision welding made in
            Pardi, Pokhara.
          </p>

          <div className="mt-10 grid gap-4 border-t border-[#F8F8F5]/14 pt-6 font-mono text-xs uppercase tracking-[0.1em] sm:grid-cols-3">
            <div>
              <span className="text-[#FFB000]">06 Services</span> — Gates to steelwork
            </div>
            <div>
              <span className="text-[#FFB000]">Certified Steel</span> — Thick &amp;
              rust-proof
            </div>
            <div>
              <span className="text-[#FFB000]">24h Quote</span> — Free Pokhara visit
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Hover-to-Expand Stack (Same smooth 0fr -> 1fr as Home) */}
      <section className="bg-[#101215] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal>
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
              Interactive List
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
              Hover any service to inspect.
            </h2>
          </Reveal>

          <div className="mt-10 divide-y divide-[#F8F8F5]/12 border-y border-[#F8F8F5]/12">
            {SERVICES.map((service, idx) => {
              const isOpen = idx === openIdx;
              return (
                <div
                  key={service.slug}
                  onMouseEnter={() => setOpenIdx(idx)}
                  className={`border-l-2 px-4 py-5 transition-all duration-300 sm:px-6 ${
                    isOpen
                      ? 'border-l-[#FFB000] bg-[#F8F8F5]/[0.04]'
                      : 'border-l-transparent hover:bg-[#F8F8F5]/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(idx)}
                    onFocus={() => setOpenIdx(idx)}
                    className="flex w-full flex-wrap items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-[#FFB000]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-2xl font-semibold transition-colors duration-300 sm:text-3xl ${
                          isOpen ? 'text-[#FFB000]' : 'text-[#F8F8F5]'
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-[3px] border border-[#F8F8F5]/18 px-2.5 py-1 font-mono text-[11px] uppercase text-[#F8F8F5]/75">
                        {service.leadTime}
                      </span>
                      <span className="rounded-[3px] border border-[#F8F8F5]/18 px-2.5 py-1 font-mono text-[11px] uppercase text-[#FFB000]">
                        {service.materials[0]}
                      </span>
                    </div>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`grid items-center gap-8 pt-6 pl-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:pl-10 lg:grid-cols-12 ${
                          isOpen ? 'translate-y-0' : 'translate-y-2'
                        }`}
                      >
                        <div className="lg:col-span-7">
                          <p className="text-sm leading-relaxed text-[#F8F8F5]/75 sm:text-base">
                            {service.summary}
                          </p>
                          <Link
                            to={`/services/${service.slug}`}
                            tabIndex={isOpen ? 0 : -1}
                            className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white transition-colors"
                          >
                            <span>View {service.shortTitle}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="overflow-hidden rounded-[4px] border border-[#F8F8F5]/14 lg:col-span-5">
                          <img
                            src={service.image}
                            alt={service.title}
                            className={`aspect-[16/10] w-full object-cover transition-all duration-[750ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isOpen ? 'scale-100 opacity-100' : 'scale-105 opacity-75'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual 6-Card Grid with Diagonal Cut & Spotlight */}
      <section className="mw-diag-cut border-t-2 border-[#FFB000] bg-[#14161A] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal>
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
              All Divisions
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Explore by category.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 70}>
                <article
                  onMouseMove={handleSpotlightMove}
                  className="mw-card-hover mw-spotlight flex h-full flex-col justify-between overflow-hidden rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215]"
                >
                  <div>
                    <div className="overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#FFB000]">
                        <span>0{idx + 1}</span>
                        <span className="text-[#F8F8F5]/55">{service.leadTime}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#F8F8F5]/65">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#F8F8F5]/12 p-5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="mw-plate-btn group inline-flex w-full items-center justify-between rounded-[4px] bg-[#F8F8F5] px-4 py-2.5 text-sm font-semibold text-[#14161A]"
                    >
                      <span>Open Details</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteCtaBand />
    </div>
  );
}
