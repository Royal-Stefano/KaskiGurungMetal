import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/workshopData';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { Reveal } from '../components/Reveal';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-36 text-center text-[#F8F8F5]">
        <h1 className="font-display text-3xl font-semibold">Service Not Found</h1>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-[5px] bg-[#FFB000] px-5 py-3 text-sm font-semibold text-[#14161A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Capabilities
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="border-b border-[#F8F8F5]/14 bg-[#14161A] pt-36 pb-14 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            <span className="mw-lamp" />
            <span>
              <Link to="/" className="text-[#F8F8F5]/55 hover:text-white">
                Home
              </Link>{' '}
              /{' '}
              <Link to="/services" className="text-[#F8F8F5]/55 hover:text-white">
                Capabilities
              </Link>{' '}
              / {service.shortTitle}
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F8F8F5]/70 sm:text-lg">
            {service.tagline}
          </p>
        </div>
      </section>

      <section className="bg-[#101215] py-16 text-[#F8F8F5]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-12 lg:col-span-8">
            <Reveal>
              <div className="overflow-hidden rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="mw-ken-burns aspect-[16/9] w-full object-cover"
                />
                <div className="p-6 sm:p-8">
                  <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000]">
                    Overview
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold">
                    What we deliver
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8F8F5]/75 sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-6 border-t border-[#F8F8F5]/12 pt-6 font-mono text-xs">
                    <div className="flex items-center gap-2 text-[#F8F8F5]/80">
                      <Clock className="h-4 w-4 text-[#FFB000]" aria-hidden="true" />
                      <span>Time: {service.leadTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#F8F8F5]/80">
                      <Layers className="h-4 w-4 text-[#FFB000]" aria-hidden="true" />
                      <span>Metals: {service.materials.join(' · ')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000]">
                  Key Benefits
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold">
                  Why choose us
                </h2>
              </Reveal>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.benefits.map((b, idx) => (
                  <Reveal key={b.title} delay={idx * 60}>
                    <div
                      onMouseMove={handleSpotlightMove}
                      className="mw-card-hover mw-spotlight h-full rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-5"
                    >
                      <div className="flex items-center gap-2 font-display text-base font-semibold">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#FFB000]"
                          aria-hidden="true"
                        />
                        {b.title}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#F8F8F5]/65 sm:text-sm">
                        {b.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal>
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000]">
                  Process
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold">
                  How we work
                </h2>
              </Reveal>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {service.process.map((step, idx) => (
                  <Reveal key={step.step} delay={idx * 80}>
                    <div className="mw-card-hover h-full rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-5">
                      <span className="font-mono text-xs font-bold text-[#FFB000]">
                        STEP {step.step}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#F8F8F5]/65 sm:text-sm">
                        {step.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal>
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000]">
                FAQ
              </div>
              <h2 className="mt-2 mb-6 font-display text-2xl font-semibold">
                Common questions
              </h2>
              <FaqAccordion
                theme="dark"
                items={service.faqs.map((f, i) => ({
                  id: `${service.slug}-faq-${i}`,
                  question: f.question,
                  answer: f.answer,
                }))}
              />
            </Reveal>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000]">
                  All Services
                </h3>
                <span className="mw-lamp" />
              </div>
              <ul className="mt-4 space-y-2">
                {SERVICES.map((item) => {
                  const active = item.slug === service.slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        to={`/services/${item.slug}`}
                        className={`flex items-center justify-between rounded-[4px] px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? 'bg-[#FFB000] font-semibold text-[#14161A]'
                            : 'border border-[#F8F8F5]/12 text-[#F8F8F5]/80 hover:border-[#FFB000]'
                        }`}
                      >
                        <span>{item.shortTitle}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FFB000]">
                Free Site Visit
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold">
                Get a quote for {service.shortTitle}
              </h3>
              <p className="mt-2 text-sm text-[#F8F8F5]/65">
                Call our Pardi workshop or send your dimensions for a quick price.
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  to="/contact"
                  className="mw-plate-btn inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#F8F8F5] px-4 py-3 text-sm font-semibold text-[#14161A]"
                >
                  <span>Request Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex w-full items-center justify-center rounded-[4px] border border-[#F8F8F5]/20 px-4 py-3 font-mono text-xs font-semibold text-[#F8F8F5] hover:border-[#FFB000] transition-colors"
                >
                  Call {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <QuoteCtaBand />
    </div>
  );
}
