import { Link } from 'react-router-dom';
import { Shield, Users, Wrench } from 'lucide-react';
import { COMPANY_INFO, MACHINERY } from '../data/workshopData';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { AnimatedCounter, Reveal } from '../components/Reveal';

const WORKSHOP_STANDARDS = [
  {
    id: 'std-safety',
    question: 'Workshop & Site Safety',
    answer:
      'Our team uses full safety gear, grounded welding machines, and secure scaffolding on every Pokhara installation.',
  },
  {
    id: 'std-sustainability',
    question: 'Long-Lasting Rust Protection',
    answer:
      'We recycle steel offcuts and bake powder-coat finishes at 200°C so gates and railings resist Pokhara rain for years.',
  },
  {
    id: 'std-community',
    question: 'Serving Pokhara Since 2001',
    answer:
      'Operating in Pardi, Pokhara-17 since 2058 B.S., we serve homeowners, hotels, schools, and builders across Kaski.',
  },
  {
    id: 'std-training',
    question: 'Skilled Local Craftsmen',
    answer:
      'Experienced fabricators handle every CNC laser cut, hydraulic bend, and stainless steel TIG weld in-house.',
  },
];

export function AboutPage() {
  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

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
              / Company
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            25 years in <span className="mw-amb">Pokhara.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F8F8F5]/70 sm:text-lg">
            Making strong gates, steel trusses, and stainless railings in Pardi,
            Pokhara-17 since {COMPANY_INFO.establishedBS} ({COMPANY_INFO.establishedAD}).
          </p>

          <div className="mt-10 grid gap-4 border-t border-[#F8F8F5]/14 pt-6 font-mono text-xs uppercase tracking-[0.1em] sm:grid-cols-3">
            <div>
              <span className="text-[#FFB000]">Est. 2058 B.S.</span> — Pardi, Pokhara-17
            </div>
            <div>
              <span className="text-[#FFB000]">4 Core Machines</span> — CNC, Press,
              Oven, TIG
            </div>
            <div>
              <span className="text-[#FFB000]">99+ Projects</span> — Homes &amp; Hotels
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#101215] py-20 text-[#F8F8F5]">
        <div className="mx-auto grid max-w-[1440px] items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <Reveal className="lg:col-span-6">
            <div className="relative h-64 overflow-hidden rounded-[5px] border border-[#F8F8F5]/14 sm:h-80 lg:h-full">
              <img
                src="/images/kaski-gurung-workshop-facility-pardi-pokhara.jpg"
                alt="Kaski Gurung Metal Workshop facility in Pardi, Pokhara"
                className="mw-ken-burns h-full w-full object-cover lg:absolute lg:inset-0"
              />
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
              Pardi, Pokhara-17
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Your local metal partner since 2001.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F8F8F5]/75 sm:text-base">
              We use thick, certified steel, clean welds, and 200°C baked paint so
              your gates, railings, and roof structures stay strong in Pokhara’s rain.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { target: 25, suffix: '+', label: 'Years in Pokhara' },
                { target: 99, suffix: '+', label: 'Completed builds' },
                { target: 3000, suffix: 'W', label: 'CNC laser cutter' },
                { target: 200, suffix: '°C', label: 'Baked paint oven' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  onMouseMove={handleSpotlightMove}
                  className="mw-card-hover mw-spotlight rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-4"
                >
                  <div className="font-display text-2xl font-semibold text-[#FFB000]">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-[#F8F8F5]/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mw-diag-cut border-t-2 border-[#FFB000] bg-[#14161A] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal>
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
              Workshop Equipment
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Our workshop machines.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MACHINERY.map((m, idx) => (
              <Reveal key={m.name} delay={idx * 70}>
                <div
                  onMouseMove={handleSpotlightMove}
                  className="mw-card-hover mw-spotlight h-full overflow-hidden rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215]"
                >
                  <img
                    src={m.image}
                    alt={m.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-5">
                    <div className="font-mono text-[11px] uppercase text-[#FFB000]">
                      0{idx + 1} • {m.type}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold">
                      {m.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#F8F8F5]/60">{m.spec}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative border-t border-[#F8F8F5]/14 bg-[#0B0D10] py-20 text-[#F8F8F5]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(255,176,0,0.06), transparent 60%), linear-gradient(to right, rgba(248,248,245,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,248,245,0.03) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 32px 32px, 32px 32px',
        }}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#F8F8F5]/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                <span className="mw-lamp" />
                <span>Workshop Guarantees</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                Built to structural standards.
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#F8F8F5]/45">
              Pardi-17 · Pokhara Engineering Protocol
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                code: '01 / MATERIAL',
                icon: Shield,
                title: 'Certified Heavy-Gauge Steel',
                desc: 'We fabricate exclusively with IS 2062 mild steel, heavy-wall RHS pipes, and structural I-beams—never thin substitutes.',
                tags: ['IS 2062 Steel', '14G–16G Wall', 'Load Tested'],
              },
              {
                code: '02 / JOINERY',
                icon: Wrench,
                title: 'All-Alloy Precision Welding',
                desc: 'Full-penetration TIG, MIG, and arc welding across mild steel, galvanized iron, wrought iron, SS 304, copper, and brass.',
                tags: ['TIG & MIG', 'SS 304', 'Ground Flush'],
              },
              {
                code: '03 / DELIVERY',
                icon: Users,
                title: 'Laser Site Measurement',
                desc: 'Complimentary on-site laser survey across Pokhara, in-house jigged fabrication, and clean anchor-bolted installation.',
                tags: ['Free Survey', '200°C Finish', 'Clean Install'],
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <div className="mw-card-hover mw-spotlight group relative flex h-full flex-col justify-between overflow-hidden rounded-[8px] border border-white/14 bg-gradient-to-b from-[#171A20] to-[#111318] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-300 group-hover:via-[#FFB000]"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#FFB000]/30 bg-[#FFB000]/10 text-[#FFB000] shadow-[0_0_20px_rgba(255,176,0,0.12)]">
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFB000]/85">
                        {item.code}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-[#F8F8F5] group-hover:text-[#FFB000] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F8F8F5]/65">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[3px] border border-white/10 bg-[#0B0D10] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F8F8F5]/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#F8F8F5]/14 bg-[#14161A] py-20 text-[#F8F8F5]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <Reveal className="lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
              Standards
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              How we work.
            </h2>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white"
            >
              <span>Visit our workshop</span>
            </Link>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7">
            <FaqAccordion items={WORKSHOP_STANDARDS} theme="dark" />
          </Reveal>
        </div>
      </section>

      <QuoteCtaBand />
    </div>
  );
}
