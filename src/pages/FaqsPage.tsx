import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { FAQS } from '../data/workshopData';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { Reveal } from '../components/Reveal';
import { WorkshopMarquee } from '../components/WorkshopMarquee';

const FAQ_CATEGORIES = [
  'All',
  'General',
  'Materials & Pricing',
  'Service Area',
  'Warranty & Repairs',
] as const;

export function FaqsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  return (
    <div>
      {/* Millwright Page Hero */}
      <section className="border-b border-[#F8F8F5]/14 bg-[#14161A] pt-36 pb-14 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            <span className="mw-lamp" />
            <span>
              <Link to="/" className="text-[#F8F8F5]/55 hover:text-white">
                Home
              </Link>{' '}
              / FAQ
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-6xl">
            Common <span className="mw-amb">questions.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F8F8F5]/70 sm:text-lg">
            Clear, practical answers on steel gauges, 200°C powder coating,
            Pokhara site visits, timelines, and structural warranties.
          </p>

          <WorkshopMarquee
            items={[
              'Free Pokhara Site Measurement',
              '24h Written NPR Estimate',
              '14G–16G Heavy-Gauge Steel',
              '200°C Anti-Rust Coating',
              'Pokhara Valley & Lekhnath',
              'On-Site Welding & Repairs',
              'Transparent Sq.Ft Pricing',
              'Structural Weld Warranty',
            ]}
          />
        </div>
      </section>

      {/* Search & Accordion */}
      <section className="bg-[#101215] py-16 text-[#F8F8F5]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F8F8F5]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions (e.g. Maharaja gate, Pokhara, rust)..."
              aria-label="Search frequently asked questions"
              className="w-full rounded-[4px] border border-[#F8F8F5]/20 bg-[#14161A] py-3 pl-10 pr-4 text-sm text-[#F8F8F5] placeholder:text-[#F8F8F5]/40 focus:border-[#FFB000] focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={`rounded-[3px] border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                  category === cat
                    ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A]'
                    : 'border-[#F8F8F5]/20 text-[#F8F8F5]/80 hover:border-[#F8F8F5]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <Reveal className="mt-8">
            {filtered.length > 0 ? (
              <FaqAccordion items={filtered} defaultOpenId={filtered[0].id} theme="dark" />
            ) : (
              <div className="rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-10 text-center text-sm text-[#F8F8F5]/65">
                No matching questions found. Use the quote form below to ask us directly.
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <QuoteCtaBand />
    </div>
  );
}
