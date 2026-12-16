import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COMPANY_INFO } from '../data/workshopData';

const QUICK_SIZES = ['Small (< 50 sq.ft)', 'Medium (50–150 sq.ft)', 'Commercial (150+ sq.ft)'];
const QUICK_MATERIALS = ['Mild Steel (IS 2062)', 'Galvanized Iron', 'Wrought Iron', 'SS 304'];
const QUICK_PRESETS = ['Main Gate', 'Roof Truss', 'SS 304 Railing', 'Spiral Stair'];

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
        <div
          className="absolute inset-0 bg-[#0D0F13]/88"
          style={{
            backgroundImage:
              'radial-gradient(circle at 75% 50%, rgba(255,176,0,0.08), transparent 55%), linear-gradient(to right, rgba(248,248,245,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,248,245,0.03) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 28px 28px, 28px 28px',
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
        {/* Left Editorial */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#FFB000]/30 bg-[#FFB000]/8 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFB000]">
            <span className="mw-lamp" />
            <span>Workshop Estimate · Pardi-17</span>
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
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

        {/* Right Progressive 0 / 3 Glossy Mini-Ticket Card */}
        <div className="relative overflow-hidden rounded-[10px] border border-white/15 bg-[#0D0F13]/85 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-8 lg:col-span-6">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
            aria-hidden="true"
          />
          {/* CAD Corner Registration Reticles */}
          <span className="pointer-events-none absolute left-2.5 top-2 font-mono text-[10px] text-[#FFB000]/45">
            ┌
          </span>
          <span className="pointer-events-none absolute right-2.5 top-2 font-mono text-[10px] text-[#FFB000]/45">
            ┐
          </span>
          <span className="pointer-events-none absolute bottom-2 left-2.5 font-mono text-[10px] text-[#FFB000]/45">
            └
          </span>
          <span className="pointer-events-none absolute bottom-2 right-2.5 font-mono text-[10px] text-[#FFB000]/45">
            ┘
          </span>

          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="mw-lamp" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F8F8F5]/85">
                Quick Quote
              </span>
              <span className="hidden rounded-[2px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#F8F8F5]/45 sm:inline">
                KG-QT
              </span>
            </div>
            <span className="rounded-[3px] bg-[#FFB000] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#14161A] shadow-[0_0_16px_rgba(255,176,0,0.3)]">
              {filledCount} / 3 READY
            </span>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="qt-part"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/60"
              >
                01 What do you need?
              </label>
              <input
                id="qt-part"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. Main Gate, Balcony Railing, Roof Truss"
                className="mt-2 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-3.5 py-2.5 text-sm text-[#F8F8F5] placeholder:text-[#F8F8F5]/35 shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setProjectName(preset)}
                    className={`rounded-[3px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      projectName === preset
                        ? 'border-[#FFB000]/60 bg-[#FFB000]/15 text-[#FFB000]'
                        : 'border-white/10 bg-white/[0.02] text-[#F8F8F5]/50 hover:border-white/25 hover:text-[#F8F8F5]'
                    }`}
                  >
                    + {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/60">
                02 Size
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {QUICK_SIZES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={size === item}
                    onClick={() => setSize(item)}
                    className={`rounded-[4px] border px-2.5 py-2 text-center font-mono text-[11px] transition-all ${
                      size === item
                        ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A] shadow-[0_0_16px_rgba(255,176,0,0.25)]'
                        : 'border-white/12 bg-white/[0.03] text-[#F8F8F5]/75 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/60">
                03 Preferred Material
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {QUICK_MATERIALS.map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    aria-pressed={material === mat}
                    onClick={() => setMaterial(mat)}
                    className={`rounded-[4px] border px-2.5 py-2 text-center font-mono text-[11px] transition-all ${
                      material === mat
                        ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A] shadow-[0_0_16px_rgba(255,176,0,0.25)]'
                        : 'border-white/12 bg-white/[0.03] text-[#F8F8F5]/75 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={handleStartQuote}
                className="mw-plate-btn inline-flex h-[46px] items-center justify-center rounded-[6px] bg-gradient-to-b from-white to-[#E6E6E0] px-6 text-sm font-semibold text-[#14161A] shadow-[0_10px_28px_rgba(255,176,0,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]"
              >
                <span>Start my quote</span>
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
