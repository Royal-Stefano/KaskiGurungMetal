import { useMemo, useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  Layers,
  Moon,
  Play,
  ShieldCheck,
  Square,
  Sun,
} from 'lucide-react';
import type { EstimatePayload } from './QuoteEstimator';

interface GateConfiguratorProps {
  onRequestQuote?: (payload: EstimatePayload) => void;
}

const STYLES = [
  {
    id: 'cnc-mandala',
    name: 'CNC Laser Mandala Gate',
    ratePerSqFt: 1150,
    gauge: '14G MS Frame + 3mm CNC Plate',
    leadTime: '12 – 16 days',
    weightFactor: 4.1,
  },
  {
    id: 'modern-slat',
    name: 'Modern Horizontal Slat Gate',
    ratePerSqFt: 920,
    gauge: '16G Galvanized RHS Louvers',
    leadTime: '8 – 12 days',
    weightFactor: 3.6,
  },
  {
    id: 'royal-maharaja',
    name: 'Royal Maharaja Scroll Gate',
    ratePerSqFt: 1350,
    gauge: 'Heavy Wrought Iron + 14G Frame',
    leadTime: '15 – 22 days',
    weightFactor: 5.2,
  },
  {
    id: 'ss-balustrade',
    name: 'SS 304 & Glass Balustrade',
    ratePerSqFt: 1450,
    gauge: 'SS 304 Brushed + 10mm Glass Ready',
    leadTime: '6 – 10 days',
    weightFactor: 2.9,
  },
] as const;

const OPENINGS = [
  { id: 'swing', label: 'Double Swing', addCost: 0 },
  { id: 'sliding', label: 'Sliding Track', addCost: 8500 },
  { id: 'motorized', label: 'Auto Sliding (+Motor)', addCost: 48000 },
] as const;

const FINISHES = [
  {
    id: 'charcoal',
    name: 'Matte Charcoal (200°C)',
    hex: '#262930',
    highlight: '#3D424D',
    accent: '#FFB000',
  },
  {
    id: 'obsidian',
    name: 'Obsidian Black',
    hex: '#121316',
    highlight: '#2A2D34',
    accent: '#D4D4D8',
  },
  {
    id: 'bronze',
    name: 'Forge Antique Bronze',
    hex: '#4A3222',
    highlight: '#7C5438',
    accent: '#FFB000',
  },
  {
    id: 'stainless',
    name: 'Brushed SS 304 Silver',
    hex: '#94A3B8',
    highlight: '#E2E8F0',
    accent: '#F8FAFC',
  },
] as const;

export function GateConfigurator({ onRequestQuote }: GateConfiguratorProps) {
  const [styleId, setStyleId] = useState<string>(STYLES[0].id);
  const [openingId, setOpeningId] = useState<string>(OPENINGS[0].id);
  const [finishId, setFinishId] = useState<string>(FINISHES[0].id);
  const [widthFt, setWidthFt] = useState(12);
  const [heightFt, setHeightFt] = useState(6);
  const [viewMode, setViewMode] = useState<'rendered' | 'wireframe'>('rendered');
  const [lighting, setLighting] = useState<'night' | 'day'>('night');
  const [unit, setUnit] = useState<'ft' | 'mm'>('ft');
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedStyle = useMemo(
    () => STYLES.find((s) => s.id === styleId) ?? STYLES[0],
    [styleId]
  );
  const selectedOpening = useMemo(
    () => OPENINGS.find((o) => o.id === openingId) ?? OPENINGS[0],
    [openingId]
  );
  const selectedFinish = useMemo(
    () => FINISHES.find((f) => f.id === finishId) ?? FINISHES[0],
    [finishId]
  );

  const areaSqFt = widthFt * heightFt;
  const widthMm = Math.round(widthFt * 304.8);
  const heightMm = Math.round(heightFt * 304.8);
  const areaSqM = (areaSqFt * 0.092903).toFixed(2);
  const estWeightKg = Math.round(areaSqFt * selectedStyle.weightFactor);
  const pillarSpec = estWeightKg > 300 ? '14" × 14" RCC + Anchor Plate' : '12" × 12" RCC Pillar';
  const baseMinNpr = Math.round((areaSqFt * selectedStyle.ratePerSqFt * 0.92) / 100) * 100;
  const baseMaxNpr = Math.round((areaSqFt * selectedStyle.ratePerSqFt * 1.12) / 100) * 100;
  const minNpr = baseMinNpr + selectedOpening.addCost;
  const maxNpr = baseMaxNpr + selectedOpening.addCost;

  const formatNpr = (val: number) => `NPR ${val.toLocaleString('en-NP')}`;

  const handleCopySpec = () => {
    const specText = [
      `KASKI GURUNG METAL WORKSHOP — CAD SPEC`,
      `Style: ${selectedStyle.name}`,
      `Opening: ${selectedOpening.label}`,
      `Finish: ${selectedFinish.name}`,
      `Dimensions: ${widthFt} ft × ${heightFt} ft (${widthMm} mm × ${heightMm} mm) · ${areaSqFt} sq.ft`,
      `Gauge: ${selectedStyle.gauge} | Est. Weight: ~${estWeightKg} kg | Pillar: ${pillarSpec}`,
      `Estimate: ${formatNpr(minNpr)} – ${formatNpr(maxNpr)} (${selectedStyle.leadTime})`,
    ].join('\n');
    navigator.clipboard?.writeText(specText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = () => {
    onRequestQuote?.({
      serviceType: `${selectedStyle.name} (${selectedOpening.label})`,
      material: selectedStyle.gauge,
      quantity: areaSqFt,
      unitLabel: `sq. ft. (${widthFt}ft × ${heightFt}ft)`,
      finish: selectedFinish.name,
      minNpr,
      maxNpr,
      estimatedDays: selectedStyle.leadTime,
    });
  };

  const isWireframe = viewMode === 'wireframe';

  return (
    <div
      id="configurator"
      className="overflow-hidden rounded-[5px] border border-[#F8F8F5]/16 bg-[#14161A] text-[#F8F8F5] shadow-2xl"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left: Realistic CAD & Rendered Elevation Stage */}
        <div
          className={`relative flex flex-col justify-between p-6 transition-colors duration-500 sm:p-8 lg:col-span-7 ${
            lighting === 'day' ? 'bg-[#1D222B]' : 'bg-[#0E1013]'
          }`}
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(248,248,245,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,248,245,0.035) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        >
          {/* Top CAD Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F8F8F5]/12 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="mw-lamp" />
              <Compass className="h-4 w-4 text-[#FFB000]" aria-hidden="true" />
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F8F8F5]">
                  CAD Elevation Studio
                </span>
                <span className="ml-2.5 hidden font-mono text-[10px] uppercase tracking-widest text-[#F8F8F5]/40 sm:inline">
                  ELV-A01 · 1:25
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {styleId !== 'ss-balustrade' && (
                <button
                  type="button"
                  onClick={() => setIsGateOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    isGateOpen
                      ? 'border-[#FFB000] bg-[#FFB000]/15 text-[#FFB000]'
                      : 'border-[#F8F8F5]/16 bg-[#14161A] text-[#F8F8F5]/75 hover:border-[#FFB000]/50 hover:text-white'
                  }`}
                >
                  {isGateOpen ? (
                    <Square className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  )}
                  <span>{isGateOpen ? 'Close Gate' : 'Simulate Open'}</span>
                </button>
              )}

              <div className="flex rounded-[3px] border border-[#F8F8F5]/16 bg-[#14161A] p-0.5 font-mono text-[10px] uppercase">
                <button
                  type="button"
                  onClick={() => setUnit('ft')}
                  className={`rounded-[2px] px-2 py-1 transition-colors ${
                    unit === 'ft'
                      ? 'bg-[#F8F8F5]/16 font-semibold text-[#FFB000]'
                      : 'text-[#F8F8F5]/55 hover:text-white'
                  }`}
                >
                  FT
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('mm')}
                  className={`rounded-[2px] px-2 py-1 transition-colors ${
                    unit === 'mm'
                      ? 'bg-[#F8F8F5]/16 font-semibold text-[#FFB000]'
                      : 'text-[#F8F8F5]/55 hover:text-white'
                  }`}
                >
                  MM
                </button>
              </div>

              <div className="flex rounded-[3px] border border-[#F8F8F5]/16 bg-[#14161A] p-0.5 font-mono text-[10px] uppercase">
                <button
                  type="button"
                  onClick={() => setViewMode('rendered')}
                  className={`rounded-[2px] px-2.5 py-1 transition-colors ${
                    !isWireframe
                      ? 'bg-[#FFB000] font-semibold text-[#14161A]'
                      : 'text-[#F8F8F5]/65 hover:text-white'
                  }`}
                >
                  3D Finish
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('wireframe')}
                  className={`rounded-[2px] px-2.5 py-1 transition-colors ${
                    isWireframe
                      ? 'bg-[#FFB000] font-semibold text-[#14161A]'
                      : 'text-[#F8F8F5]/65 hover:text-white'
                  }`}
                >
                  CAD Wireframe
                </button>
              </div>

              <button
                type="button"
                aria-label="Copy CAD specification"
                onClick={handleCopySpec}
                className="inline-flex h-7 items-center gap-1 rounded-[3px] border border-[#F8F8F5]/16 bg-[#14161A] px-2 font-mono text-[10px] uppercase text-[#F8F8F5]/75 hover:border-[#FFB000] hover:text-[#FFB000]"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Spec'}</span>
              </button>

              <button
                type="button"
                aria-label="Toggle stage lighting"
                onClick={() => setLighting((prev) => (prev === 'night' ? 'day' : 'night'))}
                className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-[#F8F8F5]/16 bg-[#14161A] text-[#FFB000] hover:border-[#FFB000]"
              >
                {lighting === 'night' ? (
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Live SVG Elevation Canvas */}
          <div className="relative my-6 flex items-center justify-center py-4">
            {/* CAD Corner Fiducials */}
            <span className="pointer-events-none absolute left-0 top-0 font-mono text-[10px] text-[#FFB000]/45">
              +
            </span>
            <span className="pointer-events-none absolute right-0 top-0 font-mono text-[10px] text-[#FFB000]/45">
              +
            </span>
            <span className="pointer-events-none absolute bottom-0 left-0 font-mono text-[10px] text-[#FFB000]/45">
              +
            </span>
            <span className="pointer-events-none absolute bottom-0 right-0 font-mono text-[10px] text-[#FFB000]/45">
              +
            </span>
            <svg
              viewBox="0 0 480 265"
              className="w-full max-w-xl drop-shadow-[0_24px_36px_rgba(0,0,0,0.6)]"
              role="img"
              aria-label={`Architectural elevation preview of ${selectedStyle.name}, ${widthFt} feet wide by ${heightFt} feet tall`}
            >
              <defs>
                <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={selectedFinish.highlight} />
                  <stop offset="55%" stopColor={selectedFinish.hex} />
                  <stop offset="100%" stopColor="#0B0C0E" />
                </linearGradient>
                <linearGradient id="pillarGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#353840" />
                  <stop offset="100%" stopColor="#202227" />
                </linearGradient>
                <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(186,230,253,0.32)" />
                  <stop offset="100%" stopColor="rgba(148,163,184,0.08)" />
                </linearGradient>
              </defs>

              {/* Sky / Ambient Backdrop Glow */}
              {!isWireframe && (
                <ellipse
                  cx="240"
                  cy="205"
                  rx="200"
                  ry="24"
                  fill="rgba(255, 176, 0, 0.08)"
                />
              )}

              {/* Concrete Pillars with Caps */}
              <rect
                x="34"
                y="34"
                width="26"
                height="174"
                fill={isWireframe ? 'none' : 'url(#pillarGrad)'}
                stroke={isWireframe ? '#FFB000' : '#4B505B'}
                strokeWidth="1.2"
                rx="1"
              />
              <rect
                x="420"
                y="34"
                width="26"
                height="174"
                fill={isWireframe ? 'none' : 'url(#pillarGrad)'}
                stroke={isWireframe ? '#FFB000' : '#4B505B'}
                strokeWidth="1.2"
                rx="1"
              />
              <rect
                x="30"
                y="26"
                width="34"
                height="8"
                fill={isWireframe ? 'none' : '#454A54'}
                stroke={isWireframe ? '#FFB000' : '#5E6470'}
                strokeWidth="1"
              />
              <rect
                x="416"
                y="26"
                width="34"
                height="8"
                fill={isWireframe ? 'none' : '#454A54'}
                stroke={isWireframe ? '#FFB000' : '#5E6470'}
                strokeWidth="1"
              />

              {/* Ground Datum Line */}
              <line x1="12" y1="208" x2="468" y2="208" stroke="#6A6E72" strokeWidth="1.5" />

              {/* Gate / Balustrade Structure */}
              {styleId === 'ss-balustrade' ? (
                <g>
                  <rect
                    x="62"
                    y="72"
                    width="356"
                    height="9"
                    fill={isWireframe ? 'none' : 'url(#metalGrad)'}
                    stroke={isWireframe ? '#FFB000' : selectedFinish.accent}
                    strokeWidth="1.2"
                  />
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i}>
                      <rect
                        x={70 + i * 88}
                        y="86"
                        width="78"
                        height="112"
                        fill={isWireframe ? 'none' : 'url(#glassGrad)'}
                        stroke={isWireframe ? '#38BDF8' : 'rgba(226,232,240,0.55)'}
                        strokeWidth="1.2"
                      />
                      <rect
                        x={64 + i * 88}
                        y="81"
                        width="6"
                        height="127"
                        fill={isWireframe ? 'none' : 'url(#metalGrad)'}
                        stroke={isWireframe ? '#FFB000' : 'none'}
                      />
                    </g>
                  ))}
                  <rect
                    x="412"
                    y="81"
                    width="6"
                    height="127"
                    fill={isWireframe ? 'none' : 'url(#metalGrad)'}
                    stroke={isWireframe ? '#FFB000' : 'none'}
                  />
                </g>
              ) : (
                <g
                  style={{
                    transform:
                      isGateOpen && openingId !== 'swing'
                        ? 'translateX(145px)'
                        : isGateOpen && openingId === 'swing'
                          ? 'scaleY(0.96)'
                          : 'none',
                    transformOrigin: '240px 124px',
                    transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                    opacity: isGateOpen && openingId === 'swing' ? 0.32 : 1,
                  }}
                >
                  {/* Left & Right Gate Leaves */}
                  <rect
                    x="64"
                    y="48"
                    width="173"
                    height="152"
                    fill={isWireframe ? 'none' : 'url(#metalGrad)'}
                    stroke={isWireframe ? '#FFB000' : selectedFinish.accent}
                    strokeWidth="1.8"
                  />
                  <rect
                    x="243"
                    y="48"
                    width="173"
                    height="152"
                    fill={isWireframe ? 'none' : 'url(#metalGrad)'}
                    stroke={isWireframe ? '#FFB000' : selectedFinish.accent}
                    strokeWidth="1.8"
                  />

                  {/* Heavy Bearing Hinges */}
                  {[62, 184].map((hy) => (
                    <g key={hy}>
                      <rect x="60" y={hy} width="7" height="14" fill="#FFB000" rx="1" />
                      <rect x="413" y={hy} width="7" height="14" fill="#FFB000" rx="1" />
                    </g>
                  ))}

                  {/* Center Lockbox */}
                  <rect
                    x="233"
                    y="112"
                    width="14"
                    height="32"
                    fill={isWireframe ? 'none' : '#14161A'}
                    stroke="#FFB000"
                    strokeWidth="1.2"
                  />

                  {/* Style Details */}
                  {styleId === 'modern-slat' &&
                    Array.from({ length: 8 }).map((_, idx) => (
                      <g key={idx}>
                        <rect
                          x="72"
                          y={58 + idx * 17}
                          width="157"
                          height="10"
                          fill={isWireframe ? 'none' : 'rgba(255,255,255,0.1)'}
                          stroke={isWireframe ? '#FFB000' : 'rgba(255,255,255,0.15)'}
                          strokeWidth="0.7"
                        />
                        <rect
                          x="251"
                          y={58 + idx * 17}
                          width="157"
                          height="10"
                          fill={isWireframe ? 'none' : 'rgba(255,255,255,0.1)'}
                          stroke={isWireframe ? '#FFB000' : 'rgba(255,255,255,0.15)'}
                          strokeWidth="0.7"
                        />
                      </g>
                    ))}

                  {styleId === 'cnc-mandala' && (
                    <g
                      stroke={isWireframe ? '#FFB000' : selectedFinish.accent}
                      strokeWidth="1.4"
                      fill="none"
                    >
                      <circle cx="150" cy="124" r="48" opacity="0.9" />
                      <circle cx="150" cy="124" r="32" opacity="0.65" />
                      <polygon points="150,82 192,124 150,166 108,124" opacity="0.9" />
                      <circle cx="330" cy="124" r="48" opacity="0.9" />
                      <circle cx="330" cy="124" r="32" opacity="0.65" />
                      <polygon points="330,82 372,124 330,166 288,124" opacity="0.9" />
                    </g>
                  )}

                  {styleId === 'royal-maharaja' && (
                    <g
                      stroke={isWireframe ? '#FFB000' : selectedFinish.accent}
                      strokeWidth="1.6"
                      fill="none"
                    >
                      <path d="M64 48 Q150 20 237 48" strokeWidth="2.4" />
                      <path d="M243 48 Q330 20 416 48" strokeWidth="2.4" />
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <g key={idx}>
                          <line
                            x1={86 + idx * 25}
                            y1="54"
                            x2={86 + idx * 25}
                            y2="194"
                            opacity="0.75"
                          />
                          <line
                            x1={266 + idx * 25}
                            y1="54"
                            x2={266 + idx * 25}
                            y2="194"
                            opacity="0.75"
                          />
                        </g>
                      ))}
                      <circle cx="150" cy="124" r="24" strokeWidth="2" />
                      <circle cx="330" cy="124" r="24" strokeWidth="2" />
                    </g>
                  )}

                  {/* Sliding Track & Motor */}
                  {openingId !== 'swing' && (
                    <line
                      x1="44"
                      y1="205"
                      x2="454"
                      y2="205"
                      stroke="#FFB000"
                      strokeWidth="2.5"
                      strokeDasharray="6 3"
                    />
                  )}
                  {openingId === 'motorized' && (
                    <g>
                      <rect x="386" y="176" width="28" height="26" rx="2" fill="#FFB000" />
                      <text
                        x="400"
                        y="192"
                        textAnchor="middle"
                        fill="#14161A"
                        fontSize="8"
                        fontWeight="bold"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        MTR
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* Dimension Lines (Width & Height) */}
              <line x1="64" y1="230" x2="416" y2="230" stroke="#FFB000" strokeWidth="1" />
              <line x1="64" y1="224" x2="64" y2="236" stroke="#FFB000" strokeWidth="1" />
              <line x1="416" y1="224" x2="416" y2="236" stroke="#FFB000" strokeWidth="1" />
              <text
                x="240"
                y="246"
                textAnchor="middle"
                fill="#FFB000"
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {unit === 'ft'
                  ? `WIDTH: ${widthFt}.0 FT • AREA: ${areaSqFt} SQ.FT`
                  : `WIDTH: ${widthMm.toLocaleString()} MM • AREA: ${areaSqM} M²`}
              </text>

              <line x1="18" y1="48" x2="18" y2="200" stroke="#9CA3AF" strokeWidth="1" />
              <text
                x="14"
                y="124"
                textAnchor="middle"
                transform="rotate(-90 14 124)"
                fill="#D4D4D8"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {unit === 'ft' ? `${heightFt}.0 FT (H)` : `${heightMm} MM (H)`}
              </text>
            </svg>
          </div>

          {/* Engineering Telemetry Footer */}
          <div className="grid grid-cols-2 gap-4 border-t border-[#F8F8F5]/12 pt-4 font-mono text-xs sm:grid-cols-4">
            <div>
              <div className="text-[10px] uppercase text-[#F8F8F5]/45">Gauge Spec</div>
              <div className="mt-0.5 text-[#F8F8F5]">{selectedStyle.gauge}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-[#F8F8F5]/45">Est. Weight</div>
              <div className="mt-0.5 text-[#FFB000]">~{estWeightKg} kg</div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-[#F8F8F5]/45">Pillar Spec</div>
              <div className="mt-0.5 text-[#F8F8F5]">{pillarSpec}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-[#F8F8F5]/45">Lead Time</div>
              <div className="mt-0.5 text-emerald-400">{selectedStyle.leadTime}</div>
            </div>
          </div>
        </div>

        {/* Right: Industrial Control Panel */}
        <div className="flex flex-col justify-between border-t border-[#F8F8F5]/12 bg-[#14161A] p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
          <div className="space-y-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                Configure Your Build
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#F8F8F5]">
                Blueprint Studio
              </h2>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#F8F8F5]/65">
                01 Architectural Style
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {STYLES.map((s) => {
                  const active = styleId === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setStyleId(s.id);
                        if (s.id === 'ss-balustrade') setIsGateOpen(false);
                      }}
                      className={`rounded-[4px] border p-2.5 text-left transition-all ${
                        active
                          ? 'border-[#FFB000] bg-[#FFB000]/10 text-[#F8F8F5]'
                          : 'border-[#F8F8F5]/14 bg-[#101215] text-[#F8F8F5]/75 hover:border-[#F8F8F5]/35'
                      }`}
                    >
                      <div className="font-display text-xs font-semibold leading-snug">
                        {s.name}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-[#FFB000]">
                        NPR {s.ratePerSqFt}/sq.ft
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#F8F8F5]/65">
                02 Opening System
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {OPENINGS.map((op) => (
                  <button
                    key={op.id}
                    type="button"
                    aria-pressed={openingId === op.id}
                    onClick={() => setOpeningId(op.id)}
                    className={`rounded-[3px] border px-2 py-2 font-mono text-[11px] font-semibold transition-colors ${
                      openingId === op.id
                        ? 'border-[#FFB000] bg-[#FFB000] text-[#14161A]'
                        : 'border-[#F8F8F5]/16 bg-[#101215] text-[#F8F8F5]/75 hover:border-[#F8F8F5]/45'
                    }`}
                  >
                    {op.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#F8F8F5]/65">
                03 Finish: <strong className="text-[#FFB000]">{selectedFinish.name}</strong>
              </span>
              <div className="mt-2.5 flex items-center gap-3">
                {FINISHES.map((fin) => (
                  <button
                    key={fin.id}
                    type="button"
                    aria-label={fin.name}
                    aria-pressed={finishId === fin.id}
                    onClick={() => setFinishId(fin.id)}
                    className={`h-8 w-8 rounded-[4px] border-2 transition-transform ${
                      finishId === fin.id
                        ? 'scale-110 border-[#FFB000] ring-2 ring-[#FFB000]/30'
                        : 'border-[#F8F8F5]/25'
                    }`}
                    style={{ backgroundColor: fin.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between font-mono text-xs text-[#F8F8F5]/75">
                  <label htmlFor="cfg-width">Width</label>
                  <span className="text-[#FFB000]">
                    {widthFt} ft{' '}
                    <span className="text-[#F8F8F5]/45">({(widthFt * 0.3048).toFixed(1)}m)</span>
                  </span>
                </div>
                <input
                  id="cfg-width"
                  type="range"
                  min={6}
                  max={24}
                  value={widthFt}
                  onChange={(e) => setWidthFt(Number(e.target.value))}
                  className="mt-2 w-full accent-[#FFB000]"
                />
              </div>
              <div>
                <div className="flex justify-between font-mono text-xs text-[#F8F8F5]/75">
                  <label htmlFor="cfg-height">Height</label>
                  <span className="text-[#FFB000]">
                    {heightFt} ft{' '}
                    <span className="text-[#F8F8F5]/45">({(heightFt * 0.3048).toFixed(1)}m)</span>
                  </span>
                </div>
                <input
                  id="cfg-height"
                  type="range"
                  min={3}
                  max={10}
                  value={heightFt}
                  onChange={(e) => setHeightFt(Number(e.target.value))}
                  className="mt-2 w-full accent-[#FFB000]"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[#F8F8F5]/12 pt-5">
            <div className="mb-3 space-y-1 font-mono text-[11px] text-[#F8F8F5]/55">
              <div className="flex justify-between">
                <span>Fabrication &amp; Finish ({areaSqFt} sq.ft)</span>
                <span>{formatNpr(baseMinNpr)} – {formatNpr(baseMaxNpr)}</span>
              </div>
              {selectedOpening.addCost > 0 && (
                <div className="flex justify-between text-[#F8F8F5]/70">
                  <span>{selectedOpening.label} Hardware</span>
                  <span>+ {formatNpr(selectedOpening.addCost)}</span>
                </div>
              )}
            </div>

            <div className="flex items-baseline justify-between border-t border-[#F8F8F5]/10 pt-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#F8F8F5]/55">
                Estimated Price
              </span>
              <span className="font-display text-xl font-semibold text-[#FFB000]">
                {formatNpr(minNpr)} – {formatNpr(maxNpr)}
              </span>
            </div>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F8F8F5]/60">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Includes fabrication, rust-proof paint &amp; Pokhara installation
            </p>

            <button
              type="button"
              onClick={handleSend}
              className="mw-plate-btn group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-[5px] bg-[#F8F8F5] px-5 py-3 text-sm font-semibold text-[#14161A]"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Send Blueprint for Quote</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
