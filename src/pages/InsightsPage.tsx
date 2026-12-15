import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { INSIGHTS } from '../data/workshopData';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { Reveal } from '../components/Reveal';

const CATEGORIES = ['All', 'Guide', 'Insight', 'Report'] as const;

export function InsightsPage() {
  const { id } = useParams<{ id: string }>();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const activeArticle = id ? INSIGHTS.find((item) => item.id === id) : null;

  if (activeArticle) {
    return (
      <div>
        <section className="border-b border-[#F8F8F5]/14 bg-[#14161A] pt-36 pb-14 text-[#F8F8F5]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
              <Link to="/" className="text-[#F8F8F5]/55 hover:text-white">
                Home
              </Link>{' '}
              /{' '}
              <Link to="/insights" className="text-[#F8F8F5]/55 hover:text-white">
                Insights
              </Link>{' '}
              / {activeArticle.category}
            </div>
            <h1 className="mt-4 max-w-4xl font-display text-3xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl">
              {activeArticle.title}
            </h1>
            <div className="mt-5 flex flex-wrap gap-4 font-mono text-xs text-[#F8F8F5]/60">
              <span>Written by Kaski Gurung Engineering</span>
              <span>•</span>
              <span>{activeArticle.date}</span>
              <span>•</span>
              <span className="text-[#FFB000]">{activeArticle.readTime}</span>
            </div>
          </div>
        </section>

        <section className="bg-[#101215] py-16 text-[#F8F8F5]">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
            <article className="space-y-6 lg:col-span-8">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="aspect-[16/9] w-full rounded-[5px] border border-[#F8F8F5]/14 object-cover"
              />
              <p className="border-l-2 border-[#FFB000] pl-4 text-lg leading-relaxed text-[#F8F8F5]/90">
                {activeArticle.summary}
              </p>
              <div className="space-y-4 text-base leading-relaxed text-[#F8F8F5]/75">
                {activeArticle.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="pt-6">
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FFB000] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All shop-floor notes</span>
                </Link>
              </div>
            </article>

            <aside className="space-y-4 lg:col-span-4">
              <div className="rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-6">
                <div className="font-mono text-xs uppercase tracking-wider text-[#FFB000]">
                  More Notes
                </div>
                <ul className="mt-4 space-y-3">
                  {INSIGHTS.filter((i) => i.id !== activeArticle.id).map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/insights/${item.id}`}
                        className="block rounded-[4px] border border-[#F8F8F5]/12 p-3 text-sm hover:border-[#FFB000] transition-colors"
                      >
                        <div className="font-mono text-[10px] uppercase text-[#FFB000]">
                          {item.category} • {item.readTime}
                        </div>
                        <div className="mt-1 font-semibold text-[#F8F8F5]">
                          {item.title}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <QuoteCtaBand />
      </div>
    );
  }

  const filtered =
    category === 'All'
      ? INSIGHTS
      : INSIGHTS.filter((i) => i.category === category);

  return (
    <div>
      <section className="border-b border-[#F8F8F5]/14 bg-[#14161A] pt-36 pb-14 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            <Link to="/" className="text-[#F8F8F5]/55 hover:text-white">
              Home
            </Link>{' '}
            / Insights
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            Helpful metal <span className="mw-amb">guides.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F8F8F5]/70 sm:text-lg">
            Simple tips on choosing steel, rust protection, and preparing gate pillars.
          </p>
        </div>
      </section>

      <section className="bg-[#101215] py-16 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? INSIGHTS.length
                  : INSIGHTS.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-[3px] border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                    category === cat
                      ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A]'
                      : 'border-[#F8F8F5]/20 text-[#F8F8F5]/80 hover:border-[#F8F8F5]/50'
                  }`}
                >
                  {cat} (0{count})
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 70}>
                <Link
                  to={`/insights/${post.id}`}
                  className="mw-card-hover group flex h-full flex-col justify-between overflow-hidden rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A]"
                >
                <div>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between font-mono text-xs uppercase">
                      <span className="text-[#FFB000]">{post.category}</span>
                      <span className="text-[#F8F8F5]/50">
                        {post.date} • {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-semibold group-hover:text-[#FFB000] transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#F8F8F5]/65">
                      {post.summary}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#F8F8F5]/12 px-6 py-4 font-mono text-xs uppercase text-[#FFB000]">
                  <span>Read guide</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteCtaBand />
    </div>
  );
}
