import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/workshopData';

const QUICK_SIZES = ['Small (< 50 sq.ft)', 'Medium (50–150 sq.ft)', 'Commercial (150+ sq.ft)'];
const QUICK_MATERIALS = ['Mild Steel (IS 2062)', 'Galvanized Iron', 'Wrought Iron', 'SS 304'];

export function QuoteCtaBand() {
  const [projectName, setProjectName] = useState('');
  const [size, setSize] = useState(QUICK_SIZES[1]);
  const [material, setMaterial] = useState(QUICK_MATERIALS[0]);
  const navigate = useNavigate();

  const filledCount =
    (projectName.trim() ? 1 : 0) + (size ? 1 : 0) + (material ? 1 : 0);

  const handleStartQuote = () => {
    navigate('/contact', {
      state: {
        estimate: {
          serviceType: projectName.trim() || 'Custom Metal Fabrication',
          material,
          quantity: 1,
          unitLabel: size,
          finish: '200°C Powder Coat / Anti-Rust Primer',
          minNpr: 0,
          maxNpr: 0,
          estimatedDays: 'Confirmed on site visit',
        },
      },
    });
  };

  return (
    <section className="relative overflow-hidden border-t border-[#F8F8F5]/14 bg-[#14161A] py-20 text-[#F8F8F5]">
      <div className="absolute inset-0">
        <img
          src="/images/kaski-gurung-workshop-facility-pardi-pokhara.jpg"
          alt="Kaski Gurung workshop floor"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#14161A]/85" />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
        {/* Left Editorial */}
        <div className="lg:col-span-6">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            Free Quote
          </div>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl">
            Get your price in <span className="mw-amb">24 hours.</span>
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F8F8F5]/70">
            Tell us what you need for your home or building. Our Pardi, Pokhara team
            will reply with a clear price and timeline.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-[#F8F8F5]/85">
            {[
              'Clear NPR quote within 24 hours',
              'Free measurement visit in Pokhara',
              'Strong steel and rust-proof paint',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="mw-lamp" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Progressive 0 / 3 Mini-Ticket Card */}
        <div className="rounded-[5px] border border-[#F8F8F5]/16 bg-[#14161A]/95 p-6 shadow-2xl sm:p-8 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-[#F8F8F5]/12 pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#F8F8F5]/70">
              Quick Quote
            </span>
            <span className="rounded-[3px] bg-[#FFB000] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#14161A]">
              {filledCount} / 3 READY
            </span>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="qt-part"
                className="block font-mono text-xs uppercase tracking-[0.1em] text-[#F8F8F5]/65"
              >
                01 What do you need?
              </label>
              <input
                id="qt-part"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. Main Gate, Balcony Railing, Roof Truss"
                className="mt-2 w-full rounded-[4px] border border-[#F8F8F5]/20 bg-[#F8F8F5]/5 px-3.5 py-2.5 text-sm text-[#F8F8F5] placeholder:text-[#F8F8F5]/35 focus:border-[#FFB000] focus:outline-none"
              />
            </div>

            <div>
              <span className="block font-mono text-xs uppercase tracking-[0.1em] text-[#F8F8F5]/65">
                02 Size
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_SIZES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={size === item}
                    onClick={() => setSize(item)}
                    className={`rounded-[3px] border px-3 py-1.5 font-mono text-xs transition-colors ${
                      size === item
                        ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A]'
                        : 'border-[#F8F8F5]/20 text-[#F8F8F5]/80 hover:border-[#F8F8F5]/50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-xs uppercase tracking-[0.1em] text-[#F8F8F5]/65">
                03 Preferred Material
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_MATERIALS.map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    aria-pressed={material === mat}
                    onClick={() => setMaterial(mat)}
                    className={`rounded-[3px] border px-3 py-1.5 font-mono text-xs transition-colors ${
                      material === mat
                        ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A]'
                        : 'border-[#F8F8F5]/20 text-[#F8F8F5]/80 hover:border-[#F8F8F5]/50'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F8F8F5]/12 pt-5">
              <button
                type="button"
                onClick={handleStartQuote}
                className="group inline-flex h-[48px] items-center gap-3 rounded-[5px] bg-[#F8F8F5] pl-4 pr-1.5 text-sm font-semibold text-[#14161A] hover:bg-[#FFB000] transition-colors"
              >
                <span>Start my quote</span>
                <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[3px] bg-[#FFB000] text-[#14161A]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="font-mono text-xs text-[#F8F8F5]/65 hover:text-[#FFB000] transition-colors"
              >
                Or call {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
