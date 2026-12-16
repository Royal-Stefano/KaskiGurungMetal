import { Link, useNavigate } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { GateConfigurator } from '../components/GateConfigurator';
import { MaterialMatrix } from '../components/MaterialMatrix';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { Reveal } from '../components/Reveal';
import { WorkshopMarquee } from '../components/WorkshopMarquee';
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
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-6xl">
            Design &amp; <span className="mw-amb">compare.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F8F8F5]/70 sm:text-lg">
            Configure live CAD gate elevations, compare IS 2062 &amp; SS 304
            material grades, and inspect workshop-to-site finishes.
          </p>

          <WorkshopMarquee
            items={[
              'Live CAD Elevation Preview',
              'Swing & Sliding Motion',
              'FT & MM Dual Dimensions',
              'IS 2062 & SS 304 Matrix',
              '200°C Powder Coat Finishes',
              'Instant NPR Budget Estimate',
              'Before & After Comparison',
              'One-Click CAD Spec Export',
            ]}
          />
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
