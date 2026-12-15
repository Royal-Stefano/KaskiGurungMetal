import { Link } from 'react-router-dom';
import { ArrowUpRight, Shield, Users, Wrench } from 'lucide-react';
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
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <Reveal className="lg:col-span-6">
            <img
              src="/images/kaski-gurung-workshop-facility-pardi-pokhara.jpg"
              alt="Kaski Gurung Metal Workshop facility in Pardi, Pokhara"
              className="mw-ken-burns aspect-[4/3] w-full rounded-[5px] border border-[#F8F8F5]/14 object-cover"
            />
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

      <section className="border-t border-[#14161A]/14 bg-[#ECEDE8] py-20 text-[#14161A]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Shield,
                title: 'Strong Certified Steel',
                desc: 'We use thick steel pipes and beams—never thin substitutes.',
              },
              {
                icon: Wrench,
                title: 'All Metals Welded',
                desc: 'Mild steel, galvanized iron, wrought iron, stainless 304, copper, and brass.',
              },
              {
                icon: Users,
                title: 'Free Site Measurement',
                desc: 'We measure your site in Pokhara, build in our shop, and install cleanly.',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <div className="mw-card-hover h-full rounded-[5px] border border-[#14161A]/14 bg-[#F8F8F5] p-6">
                  <item.icon className="h-6 w-6 text-[#B86A00]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#14161A]/75">
                    {item.desc}
                  </p>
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
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
