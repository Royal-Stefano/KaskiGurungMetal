import { useMemo, useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';

export interface EstimatePayload {
  serviceType: string;
  material: string;
  quantity: number;
  unitLabel: string;
  finish: string;
  minNpr: number;
  maxNpr: number;
  estimatedDays: string;
}

interface QuoteEstimatorProps {
  onApplyEstimate?: (payload: EstimatePayload) => void;
}

const PROJECT_TYPES = [
  {
    id: 'maharaja-gate',
    label: 'Maharaja / Main Compound Gate',
    unit: 'sq. ft.',
    defaultQty: 72,
    minQty: 20,
    maxQty: 250,
    baseMinPerUnit: 850,
    baseMaxPerUnit: 1350,
    days: '12 – 20 days',
  },
  {
    id: 'security-grill',
    label: 'Window & Balcony Security Grills',
    unit: 'sq. ft.',
    defaultQty: 120,
    minQty: 15,
    maxQty: 600,
    baseMinPerUnit: 320,
    baseMaxPerUnit: 520,
    days: '5 – 10 days',
  },
  {
    id: 'stair-railing',
    label: 'Staircase / Balcony Railing',
    unit: 'running ft.',
    defaultQty: 35,
    minQty: 10,
    maxQty: 200,
    baseMinPerUnit: 1100,
    baseMaxPerUnit: 1850,
    days: '5 – 9 days',
  },
  {
    id: 'steel-truss',
    label: 'Structural Steel Truss / Shed',
    unit: 'sq. ft.',
    defaultQty: 400,
    minQty: 80,
    maxQty: 3000,
    baseMinPerUnit: 290,
    baseMaxPerUnit: 460,
    days: '10 – 25 days',
  },
  {
    id: 'repair-service',
    label: 'Gate / Grill Repair & Restoration',
    unit: 'hours',
    defaultQty: 4,
    minQty: 1,
    maxQty: 24,
    baseMinPerUnit: 1800,
    baseMaxPerUnit: 2800,
    days: '1 – 3 days',
  },
];

const MATERIALS = [
  { id: 'ms', label: 'Mild Steel (IS 2062)', multiplier: 1.0 },
  { id: 'gi', label: 'Galvanized Iron (GI)', multiplier: 1.18 },
  { id: 'wrought', label: 'Heavy Wrought Iron', multiplier: 1.32 },
  { id: 'ss304', label: 'Stainless Steel (SS 304)', multiplier: 1.65 },
];

const FINISHES = [
  { id: 'primer', label: 'Anti-Rust Primer', multiplier: 1.0 },
  { id: 'enamel', label: 'Primer + Weather Enamel', multiplier: 1.08 },
  { id: 'powder', label: '200°C Powder Coating', multiplier: 1.15 },
];

export function QuoteEstimator({ onApplyEstimate }: QuoteEstimatorProps) {
  const [selectedTypeId, setSelectedTypeId] = useState(PROJECT_TYPES[0].id);
  const [selectedMaterialId, setSelectedMaterialId] = useState(MATERIALS[0].id);
  const [selectedFinishId, setSelectedFinishId] = useState(FINISHES[2].id);
  const [quantity, setQuantity] = useState(PROJECT_TYPES[0].defaultQty);
  const [applied, setApplied] = useState(false);

  const projectType = useMemo(
    () => PROJECT_TYPES.find((t) => t.id === selectedTypeId) ?? PROJECT_TYPES[0],
    [selectedTypeId]
  );

  const material = useMemo(
    () => MATERIALS.find((m) => m.id === selectedMaterialId) ?? MATERIALS[0],
    [selectedMaterialId]
  );

  const finish = useMemo(
    () => FINISHES.find((f) => f.id === selectedFinishId) ?? FINISHES[2],
    [selectedFinishId]
  );

  const handleTypeChange = (id: string) => {
    setSelectedTypeId(id);
    const next = PROJECT_TYPES.find((t) => t.id === id);
    if (next) setQuantity(next.defaultQty);
    setApplied(false);
  };

  const estimate = useMemo(() => {
    const mult = material.multiplier * finish.multiplier;
    const minNpr =
      Math.round((projectType.baseMinPerUnit * quantity * mult) / 100) * 100;
    const maxNpr =
      Math.round((projectType.baseMaxPerUnit * quantity * mult) / 100) * 100;
    return { minNpr, maxNpr };
  }, [projectType, material, finish, quantity]);

  const formatNpr = (val: number) => `NPR ${val.toLocaleString('en-NP')}`;

  const handleApply = () => {
    setApplied(true);
    onApplyEstimate?.({
      serviceType: projectType.label,
      material: material.label,
      quantity,
      unitLabel: projectType.unit,
      finish: finish.label,
      minNpr: estimate.minNpr,
      maxNpr: estimate.maxNpr,
      estimatedDays: projectType.days,
    });
  };

  return (
    <div
      id="estimator"
      className="relative overflow-hidden rounded-[10px] border border-white/15 bg-[#0D0F13]/85 p-6 text-[#F8F8F5] shadow-[0_32px_90px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-8"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        aria-hidden="true"
      />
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

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#FFB000]/40 bg-[#FFB000]/10 text-[#FFB000]">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold sm:text-2xl">
              Instant Cost Estimator
            </h2>
            <p className="text-sm text-[#F8F8F5]/65">
              Estimate your NPR budget before booking a free Pokhara site visit.
            </p>
          </div>
        </div>
        <span className="rounded-[3px] border border-[#FFB000]/35 bg-[#FFB000]/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#FFB000]">
          Pokhara Rates
        </span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label
              htmlFor="est-project-type"
              className="block font-mono text-xs uppercase tracking-wider text-[#F8F8F5]/65"
            >
              01 What do you need?
            </label>
            <select
              id="est-project-type"
              value={selectedTypeId}
              onChange={(e) => handleTypeChange(e.target.value)}
              className="mt-2 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
            >
              {PROJECT_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="est-material"
                className="block font-mono text-xs uppercase tracking-wider text-[#F8F8F5]/65"
              >
                02 Metal Type
              </label>
              <select
                id="est-material"
                value={selectedMaterialId}
                onChange={(e) => {
                  setSelectedMaterialId(e.target.value);
                  setApplied(false);
                }}
                className="mt-2 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
              >
                {MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="est-finish"
                className="block font-mono text-xs uppercase tracking-wider text-[#F8F8F5]/65"
              >
                03 Paint / Finish
              </label>
              <select
                id="est-finish"
                value={selectedFinishId}
                onChange={(e) => {
                  setSelectedFinishId(e.target.value);
                  setApplied(false);
                }}
                className="mt-2 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
              >
                {FINISHES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between font-mono text-xs">
              <label
                htmlFor="est-quantity"
                className="uppercase tracking-wider text-[#F8F8F5]/65"
              >
                04 Approximate Size ({projectType.unit})
              </label>
              <span className="font-bold text-[#FFB000]">
                {quantity} {projectType.unit}
              </span>
            </div>
            <input
              id="est-quantity"
              type="range"
              min={projectType.minQty}
              max={projectType.maxQty}
              value={quantity}
              onChange={(e) => {
                setQuantity(Number(e.target.value));
                setApplied(false);
              }}
              style={{
                background: `linear-gradient(to right, #FFB000 ${((quantity - projectType.minQty) / Math.max(1, projectType.maxQty - projectType.minQty)) * 100}%, #242830 ${((quantity - projectType.minQty) / Math.max(1, projectType.maxQty - projectType.minQty)) * 100}%)`,
              }}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#FFB000] [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[2px] [&::-webkit-slider-thumb]:bg-[#FFB000] [&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(255,176,0,0.6)]"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-[#F8F8F5]/45">
              <span>
                {projectType.minQty} {projectType.unit}
              </span>
              <span>
                {projectType.maxQty} {projectType.unit}
              </span>
            </div>
          </div>
        </div>

        {/* Live Output Summary */}
        <div className="flex flex-col justify-between rounded-[7px] border border-white/12 bg-white/[0.03] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] lg:col-span-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFB000]">
              Estimated Budget
            </span>
            <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F8F8F5] sm:text-3xl">
              {formatNpr(estimate.minNpr)} – {formatNpr(estimate.maxNpr)}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#F8F8F5]/60">
              Includes workshop fabrication, anti-rust priming, and Pokhara
              installation.
            </p>

            <dl className="mt-5 space-y-2.5 border-t border-[#F8F8F5]/12 pt-4 font-mono text-xs">
              <div className="flex justify-between">
                <dt className="text-[#F8F8F5]/55">Metal</dt>
                <dd className="text-[#F8F8F5]">{material.label}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#F8F8F5]/55">Scale</dt>
                <dd className="text-[#F8F8F5]">
                  {quantity} {projectType.unit}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#F8F8F5]/55">Time</dt>
                <dd className="text-emerald-400">{projectType.days}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={handleApply}
            className="mw-plate-btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-gradient-to-b from-white to-[#E6E6E0] px-5 py-3 text-sm font-semibold text-[#14161A] shadow-[0_10px_28px_rgba(255,176,0,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]"
          >
            {applied ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>Attached to Quote Form Below</span>
              </>
            ) : (
              <span>Attach Estimate to Form</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
