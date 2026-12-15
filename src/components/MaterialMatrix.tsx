import { useState } from 'react';
import { Check, Shield, Sparkles, Wrench } from 'lucide-react';

interface MaterialSpec {
  id: string;
  name: string;
  badge: string;
  corrosion: string;
  corrosionPct: number;
  strength: string;
  strengthPct: number;
  maintenance: string;
  costTier: string;
  bestFor: string[];
  notes: string;
}

const MATERIAL_SPECS: MaterialSpec[] = [
  {
    id: 'ms',
    name: 'Mild Steel (IS 2062)',
    badge: 'Strong & Practical',
    corrosion: 'Good (With Primer)',
    corrosionPct: 72,
    strength: 'High Load',
    strengthPct: 90,
    maintenance: 'Repaint every 4–6 yrs',
    costTier: '₹ Standard',
    bestFor: ['Roof Trusses & Sheds', 'Window Grills', 'Main Gates'],
    notes:
      'Versatile structural steel smoothed and treated with anti-rust primer or 200°C powder coating.',
  },
  {
    id: 'gi',
    name: 'Galvanized Iron (GI)',
    badge: 'Monsoon-Ready',
    corrosion: 'Very High (Zinc)',
    corrosionPct: 88,
    strength: 'High Rigidity',
    strengthPct: 86,
    maintenance: 'Low Maintenance',
    costTier: '₹₹ Mid-Range',
    bestFor: ['Modern Slat Gates', 'Rooftop Canopies', 'Exterior Railings'],
    notes:
      'Zinc-coated steel sections that resist Pokhara’s heavy monsoon humidity far longer than bare steel.',
  },
  {
    id: 'wrought',
    name: 'Heavy Wrought Iron',
    badge: 'Heritage & Heavy',
    corrosion: 'High (200°C Cured)',
    corrosionPct: 84,
    strength: 'Maximum Impact',
    strengthPct: 98,
    maintenance: 'Low (Baked Coat)',
    costTier: '₹₹₹ Premium',
    bestFor: ['Maharaja Gates', 'Scrollwork Panels', 'Hotel Entrances'],
    notes:
      'Solid forged bars and heavy frames built for maximum security and classic architectural character.',
  },
  {
    id: 'ss304',
    name: 'Stainless Steel (SS 304)',
    badge: 'Zero-Rust',
    corrosion: 'Superior (Rust-Proof)',
    corrosionPct: 100,
    strength: 'High Tensile',
    strengthPct: 92,
    maintenance: 'Zero Repainting',
    costTier: '₹₹₹ Architectural',
    bestFor: ['Glass Balustrades', 'Stair Railings', 'Commercial Kitchens'],
    notes:
      'Argon TIG-welded and brushed or mirror-buffed for a sleek finish that never needs repainting.',
  },
];

export function MaterialMatrix() {
  const [selectedId, setSelectedId] = useState(MATERIAL_SPECS[0].id);
  const active =
    MATERIAL_SPECS.find((m) => m.id === selectedId) ?? MATERIAL_SPECS[0];

  return (
    <div className="rounded-[5px] border border-[#F8F8F5]/16 bg-[#14161A] p-6 text-[#F8F8F5] shadow-xl sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#F8F8F5]/12 pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            Material Guide
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            Compare metals &amp; rust resistance.
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select metal grade">
          {MATERIAL_SPECS.map((mat) => (
            <button
              key={mat.id}
              type="button"
              role="tab"
              aria-selected={mat.id === selectedId}
              onClick={() => setSelectedId(mat.id)}
              className={`rounded-[3px] border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                mat.id === selectedId
                  ? 'border-[#FFB000] bg-[#FFB000] text-[#14161A]'
                  : 'border-[#F8F8F5]/18 bg-[#101215] text-[#F8F8F5]/75 hover:border-[#F8F8F5]/45'
              }`}
            >
              {mat.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-[3px] bg-[#FFB000]/15 px-3 py-1 font-mono text-xs font-semibold text-[#FFB000]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {active.badge}
          </div>
          <h3 className="font-display text-2xl font-semibold">{active.name}</h3>
          <p className="text-sm leading-relaxed text-[#F8F8F5]/70 sm:text-base">
            {active.notes}
          </p>

          <div className="pt-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#F8F8F5]/50">
              Best Used For
            </div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {active.bestFor.map((use) => (
                <li
                  key={use}
                  className="flex items-center gap-2 rounded-[4px] border border-[#F8F8F5]/14 bg-[#101215] px-3 py-2 text-xs font-medium text-[#F8F8F5]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#FFB000]" aria-hidden="true" />
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="grid gap-4 rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs">
              <dt className="flex items-center gap-2 text-[#F8F8F5]/65">
                <Shield className="h-4 w-4 text-[#FFB000]" aria-hidden="true" />
                Rust Resistance
              </dt>
              <dd className="font-mono font-semibold text-[#F8F8F5]">
                {active.corrosion}
              </dd>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F8F8F5]/10">
              <div
                className="h-full bg-[#FFB000] transition-all duration-500"
                style={{ width: `${active.corrosionPct}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <dt className="flex items-center gap-2 text-[#F8F8F5]/65">
                <Wrench className="h-4 w-4 text-[#FFB000]" aria-hidden="true" />
                Strength Rating
              </dt>
              <dd className="font-mono font-semibold text-[#F8F8F5]">
                {active.strength}
              </dd>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F8F8F5]/10">
              <div
                className="h-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${active.strengthPct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#F8F8F5]/10 pt-3 text-xs">
            <dt className="text-[#F8F8F5]/60">Maintenance</dt>
            <dd className="font-mono font-semibold text-[#F8F8F5]">
              {active.maintenance}
            </dd>
          </div>
          <div className="flex items-center justify-between text-xs">
            <dt className="text-[#F8F8F5]/60">Price Level</dt>
            <dd className="font-mono font-semibold text-[#FFB000]">
              {active.costTier}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
