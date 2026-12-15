import { Link, useNavigate } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { GateConfigurator } from '../components/GateConfigurator';
import { MaterialMatrix } from '../components/MaterialMatrix';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { Reveal } from '../components/Reveal';
import type { EstimatePayload } from '../components/QuoteEstimator';

export function StudioPage() {
  const navigate = useNavigate();

  const handleApplyEstimate = (payload: EstimatePayload) => {
    navigate('/contact', { state: { estimate: payload } });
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
              / Blueprint Studio
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            Design &amp; <span className="mw-amb">compare.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F8F8F5]/70 sm:text-lg">
            Configure your gate size, compare metals, and see before-and-after
            workshop finishes.
          </p>
        </div>
      </section>

      <section className="bg-[#101215] py-16 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] space-y-14 px-5 sm:px-8 lg:px-14">
          <Reveal>
            <GateConfigurator onRequestQuote={handleApplyEstimate} />
          </Reveal>
          <Reveal delay={80}>
            <MaterialMatrix />
          </Reveal>
          <Reveal delay={120}>
            <BeforeAfterSlider />
          </Reveal>
        </div>
      </section>

      <QuoteCtaBand />
    </div>
  );
}
