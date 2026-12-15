import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface ComparisonPair {
  id: string;
  label: string;
  beforeImage: string;
  beforeLabel: string;
  afterImage: string;
  afterLabel: string;
  caption: string;
}

const PAIRS: ComparisonPair[] = [
  {
    id: 'slat-gate',
    label: 'Luxury Slat Gate',
    beforeImage: '/images/raw-welded-slat-gate-construction-pokhara.jpg',
    beforeLabel: 'BEFORE • Raw Welded Frame',
    afterImage: '/images/finished-luxury-slat-gate-pokhara.jpg',
    afterLabel: 'AFTER • 200°C Powder Coated',
    caption: 'Raw welded hollow sections finished in our 200°C powder-coating oven.',
  },
  {
    id: 'rooftop-truss',
    label: 'Rooftop Truss',
    beforeImage: '/images/raw-rooftop-truss-construction-pokhara.jpg',
    beforeLabel: 'BEFORE • Steel Truss Assembly',
    afterImage: '/images/finished-rooftop-restaurant-truss-pokhara.jpg',
    afterLabel: 'AFTER • Completed Enclosure',
    caption: 'Clear-span rooftop steel structure erected and finished in Pokhara.',
  },
];

export function BeforeAfterSlider() {
  const [activePairIndex, setActivePairIndex] = useState(0);
  const [position, setPosition] = useState(50);

  const pair = PAIRS[activePairIndex];

  return (
    <div className="rounded-[5px] border border-[#F8F8F5]/16 bg-[#14161A] p-6 text-[#F8F8F5] shadow-xl sm:p-8">
      <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            Before &amp; After
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            From raw steel to finished gate.
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Select transformation">
          {PAIRS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={idx === activePairIndex}
              onClick={() => {
                setActivePairIndex(idx);
                setPosition(50);
              }}
              className={`rounded-[3px] border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                idx === activePairIndex
                  ? 'border-[#FFB000] bg-[#FFB000] text-[#14161A]'
                  : 'border-[#F8F8F5]/18 bg-[#101215] text-[#F8F8F5]/75 hover:border-[#F8F8F5]/45'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Comparison Frame */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#F8F8F5]/16 bg-[#101215] select-none">
        <img
          src={pair.afterImage}
          alt={pair.afterLabel}
          className="h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={pair.beforeImage}
            alt={pair.beforeLabel}
            className="h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute left-4 top-4 rounded-[3px] bg-[#14161A]/85 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F8F8F5] backdrop-blur-sm">
          {pair.beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-[3px] bg-[#FFB000] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#14161A]">
          {pair.afterLabel}
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FFB000] shadow-[0_0_12px_rgba(255,176,0,0.8)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[4px] border border-[#14161A] bg-[#FFB000] text-[#14161A] shadow-lg">
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`Before and after comparison slider for ${pair.label}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-4 flex items-center justify-between font-mono text-xs text-[#F8F8F5]/60">
        <span>{pair.caption}</span>
        <span className="text-[#FFB000]">{position}% SPLIT</span>
      </div>
    </div>
  );
}
