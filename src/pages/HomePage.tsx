import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  FAQS,
  INSIGHTS,
  MACHINERY,
  PROJECTS,
  SECTORS,
  SERVICES,
  TESTIMONIALS,
  type ProjectItem,
} from '../data/workshopData';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { AnimatedCounter, Reveal } from '../components/Reveal';

const FLOOR_STATIONS = [
  {
    id: 'cnc',
    num: '01',
    name: 'CNC Laser Gates',
    headlineLead: 'Custom laser-cut gates,',
    highlight: 'cut clean.',
    summary:
      'Clean mandala gates and privacy panels cut on our 3000W fiber laser in Pardi, Pokhara.',
    spec: 'Clean laser-cut patterns',
    lead: 'Custom designs & privacy panels',
    image: '/images/raycus-3000w-cnc-fiber-laser-pokhara.jpg',
    to: '/services/metal-fabrication',
  },
  {
    id: 'truss',
    num: '02',
    name: 'Steel & Trusses',
    headlineLead: 'Heavy roof trusses & sheds,',
    highlight: 'built strong.',
    summary:
      'Strong commercial steel frames, warehouse sheds, and rooftop enclosures built for Pokhara.',
    spec: 'Heavy roof & shed frames',
    lead: 'Warehouses, rooftops & halls',
    image: '/images/industrial-warehouse-peb-pokhara.jpg',
    to: '/services/steel-fabrication',
  },
  {
    id: 'maharaja',
    num: '03',
    name: 'Maharaja Gates',
    headlineLead: 'Grand Maharaja gates,',
    highlight: 'forged bold.',
    summary:
      'Heavy wrought-iron entrance gates with custom scrollwork and lasting security for homes and hotels.',
    spec: 'Strong wrought iron',
    lead: 'Grand home & hotel entrances',
    image: '/images/royal-maharaja-gate-pokhara.jpg',
    to: '/services/specialized-metal-products',
  },
  {
    id: 'welding',
    num: '04',
    name: 'Steel & Brass Welding',
    headlineLead: 'Stainless, copper & brass,',
    highlight: 'welded clean.',
    summary:
      'Clean Argon TIG and MIG welding for rust-free railings, balconies, and custom metal fittings.',
    spec: 'Clean TIG & MIG joints',
    lead: 'Stainless steel, copper & brass',
    image: '/images/argon-tig-mig-welding-pokhara.jpg',
    to: '/services/advanced-welding',
  },
  {
    id: 'coating',
    num: '05',
    name: 'Baked Paint Finish',
    headlineLead: '200°C powder-coated metal,',
    highlight: 'rain-proof.',
    summary:
      'Oven-baked finishes that seal every weld against Pokhara’s heavy monsoon rain and rust.',
    spec: '200°C oven cured',
    lead: 'Long-lasting rain & rust protection',
    image: '/images/powder-coating-oven-200c-pokhara.jpg',
    to: '/services/repair-renovate',
  },
];

const QUALITY_STANDARDS = [
  {
    id: 'is2062',
    label: 'Strong Certified Steel',
    detail: 'We use thick, certified steel pipes and beams—never thin, weak substitutes.',
  },
  {
    id: 'ss304',
    label: 'Rust-Free Stainless',
    detail: '304-grade stainless steel railings and glass balconies that never need repainting.',
  },
  {
    id: 'oven200',
    label: '200°C Baked Paint',
    detail: 'Oven-baked powder coating protects gates against Pokhara’s heavy monsoon rain.',
  },
  {
    id: 'warranty',
    label: 'Exact Site Fit',
    detail: 'We measure your site first and test-fit every gate in our workshop before delivery.',
  },
];

const PROCESS_STEPS = [
  {
    day: 'Day 1',
    step: '01 / 05',
    title: 'Free site visit',
    desc: 'We visit your site in Pokhara to take exact measurements and check pillar strength.',
    image: '/images/kaski-gurung-workshop-facility-pardi-pokhara.jpg',
  },
  {
    day: 'Day 2',
    step: '02 / 05',
    title: 'Design & clear price',
    desc: 'You pick the gate or railing design and get a clear NPR quote with steel thickness.',
    image: '/images/hydraulic-press-brake-160t-pokhara.jpg',
  },
  {
    day: 'Day 3–8',
    step: '03 / 05',
    title: 'Cutting & welding',
    desc: 'We cut patterns with our CNC laser, bend heavy steel, and weld every joint cleanly.',
    image: '/images/raycus-3000w-cnc-fiber-laser-pokhara.jpg',
  },
  {
    day: 'Day 9',
    step: '04 / 05',
    title: 'Rust-proof paint',
    desc: 'Seams are smoothed, primed against rust, and baked in our 200°C powder-coating oven.',
    image: '/images/powder-coating-oven-200c-pokhara.jpg',
  },
  {
    day: 'Final Day',
    step: '05 / 05',
    title: 'Installation & check',
    desc: 'Our team installs your gate or railing, tests hinges and locks, and cleans up.',
    image: '/images/finished-rooftop-restaurant-truss-pokhara.jpg',
  },
];

const INSPECTION_PINS = [
  {
    num: '01',
    feature: 'Frame straightness',
    nominal: '90° square',
    measured: '89.98°',
    dev: 'PASS',
    detail: 'Checked across diagonal corners on our flat welding jig before delivery.',
    x: '24%',
    y: '28%',
  },
  {
    num: '02',
    feature: 'Steel thickness',
    nominal: '14G / 16G',
    measured: '2.02 mm',
    dev: 'PASS',
    detail: 'Measured with a digital caliper on every main frame tube and plate.',
    x: '68%',
    y: '26%',
  },
  {
    num: '03',
    feature: 'Clean laser cuts',
    nominal: 'Smooth edge',
    measured: '±0.08 mm',
    dev: 'PASS',
    detail: 'Cut on our 3000W Raycus CNC fiber laser and deburred for smooth edges.',
    x: '48%',
    y: '52%',
  },
  {
    num: '04',
    feature: 'Baked paint finish',
    nominal: '200 °C',
    measured: '201 °C',
    dev: 'PASS',
    detail: 'Electrostatic powder-coat cured for 20 minutes in our 200°C oven.',
    x: '32%',
    y: '72%',
  },
  {
    num: '05',
    feature: 'Smooth gate hinges',
    nominal: 'No sag',
    measured: '0.25 mm',
    dev: 'PASS',
    detail: 'Heavy-duty ball-bearing hinges tested for smooth, silent one-hand swing.',
    x: '78%',
    y: '68%',
  },
];

function BentoProjectCard({
  project,
  featured = false,
  onSelect,
  onSpotlightMove,
}: {
  project: ProjectItem;
  featured?: boolean;
  onSelect: (p: ProjectItem) => void;
  onSpotlightMove: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const photos = project.gallery.length ? project.gallery : [project.image];

  useEffect(() => {
    if (!hovered || photos.length <= 1) {
      setPhotoIdx(0);
      return;
    }
    const timer = window.setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % photos.length);
    }, 1300);
    return () => window.clearInterval(timer);
  }, [hovered, photos.length]);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onSpotlightMove}
      className={`mw-card-hover mw-spotlight group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-[8px] border border-white/14 bg-[#14161A] text-left ${
        featured
          ? 'min-h-[380px] lg:col-span-6 lg:row-span-2 lg:min-h-[540px]'
          : 'min-h-[258px] lg:col-span-3'
      }`}
    >
      <img
        key={photos[photoIdx]}
        src={photos[photoIdx] ?? project.image}
        alt={project.title}
        loading="lazy"
        decoding="async"
        className="mw-photo-reveal absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[#090B0E]/30 transition-colors duration-500 group-hover:bg-[#090B0E]/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E]/95 via-[#090B0E]/70 via-40% to-transparent"
        aria-hidden="true"
      />

      {/* Top Metadata & Hover Gallery Dots */}
      <div className="relative z-10 mb-auto flex w-full items-center justify-between gap-2 p-4">
        <span className="rounded-[3px] border border-white/15 bg-[#0D0F13]/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#F8F8F5]/90 backdrop-blur-sm">
          {project.code}
        </span>

        {photos.length > 1 && (
          <div className="flex items-center gap-1 rounded-[3px] border border-white/12 bg-[#0D0F13]/80 px-2 py-1 backdrop-blur-sm">
            {photos.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === photoIdx ? 'w-4 bg-[#FFB000]' : 'w-1.5 bg-white/35'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Minimal Bottom Caption */}
      <div className={`relative z-10 ${featured ? 'p-6' : 'p-4 sm:p-5'}`}>
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-wider">
          <span className="truncate text-[#FFB000]">{project.category}</span>
          <span className="shrink-0 whitespace-nowrap text-[#F8F8F5]/65">
            {project.location}
          </span>
        </div>

        <h3
          className={`mt-1.5 font-display font-semibold leading-snug text-[#F8F8F5] transition-colors group-hover:text-[#FFB000] ${
            featured ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg'
          }`}
        >
          {project.title}
        </h3>

        {featured && (
          <div className="mt-2.5 flex items-end justify-between gap-4">
            <p className="line-clamp-2 max-w-md text-xs leading-relaxed text-[#F8F8F5]/75 sm:text-sm">
              {project.description}
            </p>
            <span className="shrink-0 whitespace-nowrap rounded-[3px] border border-[#FFB000]/35 bg-[#FFB000]/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FFB000]">
              {project.duration}
            </span>
          </div>
        )}
      </div>
    </button>
  );
}

export function HomePage() {
  const [stationIdx, setStationIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [activeStandardId, setActiveStandardId] = useState(QUALITY_STANDARDS[0].id);
  const [openCapIdx, setOpenCapIdx] = useState(0);
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [activeMachineIdx, setActiveMachineIdx] = useState(0);
  const [activePinIdx, setActivePinIdx] = useState(0);
  const [clientIdx, setClientIdx] = useState(0);
  const [reviewPaused, setReviewPaused] = useState(false);
  const [activeHomeProject, setActiveHomeProject] = useState<ProjectItem | null>(
    null
  );
  const [homePhotoIdx, setHomePhotoIdx] = useState(0);
  const homeDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = homeDialogRef.current;
    if (!dialog) return;
    if (activeHomeProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeHomeProject]);

  useEffect(() => {
    if (!activeHomeProject) return;
    const len = activeHomeProject.gallery.length || 1;
    if (len <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setHomePhotoIdx((prev) => (prev + 1) % len);
      } else if (e.key === 'ArrowLeft') {
        setHomePhotoIdx((prev) => (prev - 1 + len) % len);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeHomeProject]);

  useEffect(() => {
    if (reviewPaused) return;
    const reviewTimer = window.setTimeout(() => {
      setClientIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7500);
    return () => window.clearTimeout(reviewTimer);
  }, [reviewPaused, clientIdx]);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setStationIdx((prev) => (prev + 1) % FLOOR_STATIONS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const station = FLOOR_STATIONS[stationIdx];
  const activeStandard =
    QUALITY_STANDARDS.find((q) => q.id === activeStandardId) ?? QUALITY_STANDARDS[0];
  const activeProcess = PROCESS_STEPS[activeProcessIdx];
  const activeMachine = MACHINERY[activeMachineIdx];
  const activeClient = TESTIMONIALS[clientIdx];

  return (
    <div>
      {/* 1. HERO (.mwh) — Full-width 1-line H1 + Interactive Live Station Stage */}
      <section className="relative flex min-h-[min(100svh,980px)] flex-col justify-between overflow-hidden bg-[#14161A] pt-28 text-[#F8F8F5]">
        {/* Background Cross-Fade + Blueprint Grid + Radial Forge Glow */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            key={station.id}
            src={station.image}
            alt={station.name}
            className="mw-bg-zoom-pan h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(248,248,245,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,248,245,0.04) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div
            className="pointer-events-none absolute right-[-10%] top-[15%] h-[520px] w-[520px] rounded-full opacity-25 blur-[120px]"
            style={{ background: 'radial-gradient(circle, #FFB000 0%, transparent 70%)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14161A] via-[#14161A]/75 to-[#14161A]/85" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-8 sm:px-8 lg:px-14">
          {/* Unified 12-Col Aligned Grid: Left (Eyebrow + H1 + CTAs + Specs) | Right (Auto-Cycle + Station Card) */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                <span className="mw-lamp" />
                <span>
                  Pokhara Metal Workshop • Est. {COMPANY_INFO.establishedBS} (
                  {COMPANY_INFO.establishedAD})
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-[#F8F8F5] sm:text-6xl lg:text-[68px] xl:text-[76px]">
                <span className="block">Gates &amp; steel,</span>
                <span className="mt-2 block overflow-hidden">
                  <span key={station.id} className="mw-amb mw-slide-in inline-block">
                    {station.highlight}
                  </span>
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F8F8F5]/75 sm:text-[18px]">
                CNC gates, steel roof trusses, and stainless steel railings crafted in
                Pardi, Pokhara for homes, hotels, and businesses.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="mw-plate-btn group inline-flex h-[54px] items-center gap-3 rounded-[5px] bg-[#F8F8F5] pl-5 pr-2 text-[14px] font-semibold text-[#14161A]"
                >
                  <span>Request a quote</span>
                  <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[3px] bg-[#FFB000] text-[#14161A] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>

                <Link
                  to="/studio"
                  className="inline-flex h-[54px] items-center rounded-[5px] border border-[#F8F8F5]/25 px-6 text-[14px] font-semibold text-[#F8F8F5] hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
                >
                  Blueprint Studio
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#F8F8F5]/14 pt-6 font-mono text-xs">
                <div>
                  <div className="text-[#FFB000]">25+ Years</div>
                  <div className="mt-0.5 text-[#F8F8F5]/55">In Pokhara</div>
                </div>
                <div>
                  <div className="text-[#FFB000]">3000W CNC</div>
                  <div className="mt-0.5 text-[#F8F8F5]/55">Laser precision</div>
                </div>
                <div>
                  <div className="text-[#FFB000]">200°C Oven</div>
                  <div className="mt-0.5 text-[#F8F8F5]/55">Rust-proof coat</div>
                </div>
              </div>
            </div>

            {/* Right Column: Layered Industrial Station Stage */}
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setAutoCycle((prev) => !prev)}
                  className="rounded-[3px] border border-[#F8F8F5]/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F8F8F5]/70 hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
                >
                  {autoCycle ? 'Auto-Cycle: ON' : 'Auto-Cycle: PAUSED'}
                </button>
              </div>
              <div className="relative">
                {/* Ambient Glow Frame */}
                <div
                  className="pointer-events-none absolute -inset-3 rounded-[8px] opacity-30 blur-xl"
                  style={{
                    background:
                      'radial-gradient(circle at 70% 30%, rgba(255, 176, 0, 0.45), transparent 65%)',
                  }}
                />

                {/* Main Showcase Frame */}
                <div className="mw-card-hover relative overflow-hidden rounded-[6px] border border-[#F8F8F5]/20 bg-[#101215] p-2.5 shadow-2xl">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
                    <img
                      key={`card-${station.id}`}
                      src={station.image}
                      alt={station.name}
                      className="mw-ken-burns h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14161A] via-[#14161A]/25 to-transparent" />

                    {/* Top Bar: Live Station + Prev/Next Controls */}
                    <div className="absolute left-5 right-5 top-4 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 rounded-[3px] border border-[#F8F8F5]/15 bg-[#14161A]/85 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFB000] backdrop-blur-md">
                        <span className="mw-lamp" />
                        <span>Station {station.num} / 05</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label="Previous station"
                          onClick={() => {
                            setAutoCycle(false);
                            setStationIdx(
                              (prev) =>
                                (prev - 1 + FLOOR_STATIONS.length) %
                                FLOOR_STATIONS.length
                            );
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-[#F8F8F5]/20 bg-[#14161A]/85 text-[#F8F8F5] backdrop-blur-md hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next station"
                          onClick={() => {
                            setAutoCycle(false);
                            setStationIdx(
                              (prev) => (prev + 1) % FLOOR_STATIONS.length
                            );
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-[#F8F8F5]/20 bg-[#14161A]/85 text-[#F8F8F5] backdrop-blur-md hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
                        >
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div
                      key={`meta-${station.id}`}
                      className="mw-slide-in absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3"
                    >
                      <div>
                        <div className="font-display text-2xl font-semibold text-[#F8F8F5]">
                          {station.name}
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-[#F8F8F5]/80">
                          {station.spec} • {station.lead}
                        </div>
                      </div>
                      <Link
                        to={station.to}
                        className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#FFB000] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase text-[#14161A] shadow-lg hover:brightness-95 transition-all"
                      >
                        <span>Open Specs</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Bottom Telemetry Footer Strip inside Card */}
                  <div className="mt-2.5 grid grid-cols-3 divide-x divide-[#F8F8F5]/10 rounded-[3px] border border-[#F8F8F5]/10 bg-[#14161A] px-2 py-2.5 font-mono text-[11px]">
                    <div className="px-2">
                      <span className="block text-[9px] uppercase text-[#F8F8F5]/45">
                        Material
                      </span>
                      <span className="text-[#F8F8F5]">IS 2062 / SS 304</span>
                    </div>
                    <div className="px-3">
                      <span className="block text-[9px] uppercase text-[#F8F8F5]/45">
                        Coating
                      </span>
                      <span className="text-[#FFB000]">200°C Powder</span>
                    </div>
                    <div className="px-3 text-right">
                      <span className="block text-[9px] uppercase text-[#F8F8F5]/45">
                        Location
                      </span>
                      <span className="text-[#F8F8F5]">Pardi, Pokhara</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 5-Tab Floor Selector */}
        <div className="relative border-t border-[#F8F8F5]/14 bg-[#14161A]/90 backdrop-blur-sm">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-[#F8F8F5]/10 px-5 sm:grid-cols-5 sm:px-8 lg:px-14">
            {FLOOR_STATIONS.map((st, idx) => {
              const active = idx === stationIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setAutoCycle(false);
                    setStationIdx(idx);
                  }}
                  className={`relative flex flex-col items-start px-3 py-3.5 text-left transition-colors sm:px-4 sm:py-4 ${
                    idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                  } ${
                    active
                      ? 'bg-[#F8F8F5]/5 text-[#F8F8F5]'
                      : 'text-[#F8F8F5]/50 hover:text-[#F8F8F5]'
                  }`}
                >
                  {active && (
                    <span
                      key={`${st.id}-${autoCycle}`}
                      className={`absolute inset-x-0 top-0 h-[2px] bg-[#FFB000] ${
                        autoCycle ? 'mw-station-bar' : ''
                      }`}
                    />
                  )}
                  <span className="font-mono text-[11px] text-[#FFB000]">
                    {st.num}
                  </span>
                  <span className="mt-1 font-display text-sm font-semibold">
                    {st.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. PROOF / WHY KASKI GURUNG (.mwpf) */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#14161A] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                Pardi, Pokhara-17
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] sm:text-5xl">
                25 years of strong, rust-free metalwork made in Pokhara.
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-6 lg:col-span-5">
              {[
                { target: 25, suffix: '+', label: 'Years in Pokhara' },
                { target: 99, suffix: '+', label: 'Completed builds' },
                { target: 3000, suffix: 'W', label: 'CNC laser cutter' },
                { target: 200, suffix: '°C', label: 'Baked paint oven' },
              ].map((stat, idx) => (
                <Reveal
                  key={stat.label}
                  delay={idx * 90}
                  className="mw-card-hover rounded-[5px] border border-[#F8F8F5]/14 bg-[#F8F8F5]/[0.02] p-5"
                >
                  <div className="font-display text-3xl font-semibold text-[#F8F8F5] sm:text-4xl">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1.5 text-xs text-[#F8F8F5]/60">{stat.label}</div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-12 border-t border-[#F8F8F5]/12 pt-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mr-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F8F8F5]/55">
                Verified Standards:
              </span>
              {QUALITY_STANDARDS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  aria-pressed={q.id === activeStandardId}
                  onClick={() => setActiveStandardId(q.id)}
                  className={`rounded-[3px] border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                    q.id === activeStandardId
                      ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A]'
                      : 'border-[#F8F8F5]/20 text-[#F8F8F5]/80 hover:border-[#F8F8F5]/50'
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-[#F8F8F5]/75">{activeStandard.detail}</p>
          </div>
        </div>
      </section>

      {/* 3. CAPABILITIES (.mwcp) */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#101215] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                Services
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                What we build.
              </h2>
            </div>
            <Link
              to="/services"
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white"
            >
              All capabilities →
            </Link>
          </div>

          <div className="mt-10 divide-y divide-[#F8F8F5]/12 border-y border-[#F8F8F5]/12">
            {SERVICES.map((service, idx) => {
              const isOpen = idx === openCapIdx;
              return (
                <div
                  key={service.slug}
                  onMouseEnter={() => setOpenCapIdx(idx)}
                  className={`border-l-2 px-4 py-5 transition-all duration-300 sm:px-6 ${
                    isOpen
                      ? 'border-l-[#FFB000] bg-[#F8F8F5]/[0.04]'
                      : 'border-l-transparent hover:bg-[#F8F8F5]/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenCapIdx(idx)}
                    onFocus={() => setOpenCapIdx(idx)}
                    className="flex w-full flex-wrap items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-[#FFB000]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-2xl font-semibold transition-colors duration-300 sm:text-3xl ${
                          isOpen ? 'text-[#FFB000]' : 'text-[#F8F8F5]'
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-[3px] border border-[#F8F8F5]/18 px-2.5 py-1 font-mono text-[11px] uppercase text-[#F8F8F5]/75">
                        {service.leadTime}
                      </span>
                      <span className="rounded-[3px] border border-[#F8F8F5]/18 px-2.5 py-1 font-mono text-[11px] uppercase text-[#FFB000]">
                        {service.materials[0]}
                      </span>
                    </div>
                  </button>

                  {/* Smooth CSS Grid Intrinsic Height Transition (0fr -> 1fr) */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`grid items-center gap-8 pt-6 pl-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:pl-10 lg:grid-cols-12 ${
                          isOpen ? 'translate-y-0' : 'translate-y-2'
                        }`}
                      >
                        <div className="lg:col-span-7">
                          <p className="text-sm leading-relaxed text-[#F8F8F5]/75 sm:text-base">
                            {service.description}
                          </p>
                          <Link
                            to={`/services/${service.slug}`}
                            tabIndex={isOpen ? 0 : -1}
                            className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white transition-colors"
                          >
                            <span>Open {service.shortTitle}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="overflow-hidden rounded-[4px] border border-[#F8F8F5]/14 lg:col-span-5">
                          <img
                            src={service.image}
                            alt={service.title}
                            className={`aspect-[16/10] w-full object-cover transition-all duration-[750ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isOpen ? 'scale-100 opacity-100' : 'scale-105 opacity-75'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROCESS (.mwpr) */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#14161A] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                How It Works
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                How your order is made.
              </h2>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span>{activeProcess.step}</span>
              <button
                type="button"
                aria-label="Previous process step"
                onClick={() =>
                  setActiveProcessIdx(
                    (prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#F8F8F5]/20 hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next process step"
                onClick={() =>
                  setActiveProcessIdx((prev) => (prev + 1) % PROCESS_STEPS.length)
                }
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#F8F8F5]/20 hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Active Step Stage */}
          <div className="mt-10 grid items-center gap-8 rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215] p-5 sm:p-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-[4px] lg:col-span-6">
              <img
                key={`proc-${activeProcess.step}`}
                src={activeProcess.image}
                alt={activeProcess.title}
                className="mw-ken-burns aspect-[16/10] w-full rounded-[4px] object-cover"
              />
            </div>
            <div key={`proc-txt-${activeProcess.step}`} className="mw-slide-in lg:col-span-6">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#FFB000]">
                <span className="mw-lamp" />
                <span>
                  {activeProcess.day} · Step {activeProcess.step}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold sm:text-4xl">
                {activeProcess.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F8F5]/75 sm:text-base">
                {activeProcess.desc}
              </p>
              <Link
                to="/studio"
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white"
              >
                <span>Configure in Blueprint Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-5">
            {PROCESS_STEPS.map((st, idx) => {
              const active = idx === activeProcessIdx;
              return (
                <button
                  key={st.step}
                  type="button"
                  onMouseEnter={() => setActiveProcessIdx(idx)}
                  onClick={() => setActiveProcessIdx(idx)}
                  className={`rounded-[5px] border p-4 text-left transition-all ${
                    active
                      ? 'border-[#FFB000] bg-[#FFB000]/10 shadow-[0_0_24px_-8px_rgba(255,176,0,0.4)]'
                      : 'border-[#F8F8F5]/14 bg-[#F8F8F5]/[0.02] hover:border-[#F8F8F5]/40'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#FFB000]">
                    <span>{st.day}</span>
                    <span className="text-[#F8F8F5]/50">{st.step}</span>
                  </div>
                  <div className="mt-1.5 font-display text-base font-semibold">
                    {st.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MACHINES STRIP (.mwm) */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#101215] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                Workshop Equipment
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Our workshop machines.
              </h2>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span>
                Machine 0{activeMachineIdx + 1} / 0{MACHINERY.length}
              </span>
              <button
                type="button"
                aria-label="Previous machine"
                onClick={() =>
                  setActiveMachineIdx(
                    (prev) => (prev - 1 + MACHINERY.length) % MACHINERY.length
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#F8F8F5]/20 hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next machine"
                onClick={() =>
                  setActiveMachineIdx((prev) => (prev + 1) % MACHINERY.length)
                }
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#F8F8F5]/20 hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MACHINERY.map((m, idx) => {
              const active = idx === activeMachineIdx;
              return (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setActiveMachineIdx(idx)}
                  className={`mw-card-hover overflow-hidden rounded-[5px] border text-left ${
                    active
                      ? 'border-[#FFB000] bg-[#14161A]'
                      : 'border-[#F8F8F5]/14 bg-[#14161A]'
                  }`}
                >
                  <img
                    src={m.image}
                    alt={m.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#FFB000]">
                      Machine 0{idx + 1} / 04 • {m.type}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold">
                      {m.name}
                    </h3>
                    <div className="mt-3 flex items-center justify-between border-t border-[#F8F8F5]/10 pt-2.5 font-mono text-[11px] text-[#F8F8F5]/65">
                      <span>{m.envelope}</span>
                      <span className="text-[#FFB000]">{m.tolerance}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[5px] border border-[#F8F8F5]/12 bg-[#14161A] px-5 py-3.5 font-mono text-xs">
            <span className="text-[#F8F8F5]/80">
              Active: <strong className="text-[#FFB000]">{activeMachine.name}</strong> —{' '}
              {activeMachine.spec} ({activeMachine.envelope}, {activeMachine.tolerance})
            </span>
            <Link to="/about" className="text-[#FFB000] hover:text-white">
              Full machine list →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SECTORS / INDUSTRIES (.mwi) */}
      <section className="mw-diag-cut border-t-2 border-[#FFB000] bg-[#14161A] py-20 text-[#F8F8F5]">
        <Reveal className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                Sectors
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Who we work with.
              </h2>
            </div>
            <Link
              to="/projects"
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white"
            >
              See sector builds →
            </Link>
          </div>

          <div className="mt-10 divide-y divide-[#F8F8F5]/12 border-y border-[#F8F8F5]/12">
            {SECTORS.map((sec, idx) => {
              const categoryMap: Record<string, string> = {
                residential: 'Gates & Fencing',
                hospitality: 'Steel Trusses & Canopies',
                commercial: 'Custom Metal Furniture',
                industrial: 'Steel Trusses & Canopies',
                institutional: 'Staircases, Grills & Welding',
                repairs: 'Staircases, Grills & Welding',
              };
              const targetCat = categoryMap[sec.id] ?? 'All';
              return (
                <Link
                  key={sec.id}
                  to={`/projects?category=${encodeURIComponent(targetCat)}`}
                  onMouseMove={handleSpotlightMove}
                  className="mw-spotlight group grid items-center gap-4 px-2 py-5 transition-colors hover:bg-[#F8F8F5]/[0.03] sm:grid-cols-12"
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-mono text-xs text-[#FFB000]">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-xl font-semibold group-hover:text-[#FFB000] transition-colors">
                      {sec.name}
                    </span>
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#FFB000] sm:col-span-2">
                    {sec.share} output
                  </div>
                  <div className="flex items-center justify-between gap-4 text-sm text-[#F8F8F5]/65 sm:col-span-5">
                    <span>{sec.parts}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#FFB000] opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 7. PROJECTS / RESULTS (.mwp) */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#101215] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                <span className="mw-lamp" />
                <span>Featured Projects</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Recent work in Pokhara.
              </h2>
            </div>

            <Link
              to="/projects"
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white"
            >
              All {PROJECTS.length} projects →
            </Link>
          </div>

          {/* Asymmetric Bento Grid + Hover Gallery */}
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {PROJECTS.slice(0, 5).map(
              (p, idx) => (
                <BentoProjectCard
                  key={p.id}
                  project={p}
                  featured={idx === 0}
                  onSelect={(proj) => {
                    setHomePhotoIdx(0);
                    setActiveHomeProject(proj);
                  }}
                  onSpotlightMove={handleSpotlightMove}
                />
              )
            )}
          </div>
        </div>
      </section>

      {/* 8. QUALITY / INSPECTION (.mwql) — Interactive Pin Diagram + Live IR-2058 Report */}
      <section className="mw-diag-cut border-t-2 border-[#FFB000] bg-[#14161A] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                Quality Check
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Checked before delivery.
              </h2>
            </div>
            <Link
              to="/studio"
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white"
            >
              Open Blueprint &amp; Material Tools →
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Advanced Laser-Target Inspection Viewport */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[5px] border border-[#F8F8F5]/20 bg-[#0E1013] p-2.5 shadow-2xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[3px]">
                  <img
                    src="/images/cnc-laser-mandala-gate-pokhara.jpg"
                    alt="Fig. 01 CNC Laser Mandala Gate Inspection"
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14161A]/85 via-transparent to-[#14161A]/35" />

                  {/* Subtle Technical Grid Overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(248,248,245,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,248,245,0.06) 1px, transparent 1px)',
                      backgroundSize: '36px 36px',
                    }}
                  />

                  {/* Gliding Crosshair Axes Locked to Active Pin */}
                  <div
                    className="pointer-events-none absolute inset-y-0 w-px bg-[#FFB000]/40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ left: INSPECTION_PINS[activePinIdx].x }}
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 h-px bg-[#FFB000]/40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ top: INSPECTION_PINS[activePinIdx].y }}
                  />

                  {/* Top Viewport HUD */}
                  <div className="absolute left-5 right-5 top-4 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-[3px] border border-[#F8F8F5]/15 bg-[#14161A]/90 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFB000] backdrop-blur-md">
                      <span className="mw-lamp" />
                      <span>QC Scan · Point {INSPECTION_PINS[activePinIdx].num} / 05</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous checkpoint"
                        onClick={() =>
                          setActivePinIdx(
                            (prev) =>
                              (prev - 1 + INSPECTION_PINS.length) %
                              INSPECTION_PINS.length
                          )
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-[#F8F8F5]/20 bg-[#14161A]/90 text-[#F8F8F5] hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next checkpoint"
                        onClick={() =>
                          setActivePinIdx(
                            (prev) => (prev + 1) % INSPECTION_PINS.length
                          )
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-[#F8F8F5]/20 bg-[#14161A]/90 text-[#F8F8F5] hover:border-[#FFB000] hover:text-[#FFB000] transition-colors"
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Pins */}
                  {INSPECTION_PINS.map((pin, idx) => {
                    const active = idx === activePinIdx;
                    return (
                      <button
                        key={pin.num}
                        type="button"
                        onClick={() => setActivePinIdx(idx)}
                        aria-label={`Inspect ${pin.num} ${pin.feature}`}
                        style={{ left: pin.x, top: pin.y }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-[3px] px-2.5 py-1 font-mono text-xs font-bold shadow-lg transition-all duration-300 ${
                          active
                            ? 'z-10 scale-115 bg-[#FFB000] text-[#14161A] ring-4 ring-[#FFB000]/35'
                            : 'border border-[#F8F8F5]/45 bg-[#14161A]/90 text-[#F8F8F5] hover:border-[#FFB000]'
                        }`}
                      >
                        {pin.num}
                      </button>
                    );
                  })}

                  {/* Bottom Live Sensor Callout */}
                  <div
                    key={`qc-callout-${INSPECTION_PINS[activePinIdx].num}`}
                    className="mw-slide-in absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-[#F8F8F5]/15 bg-[#14161A]/90 px-4 py-2.5 backdrop-blur-md"
                  >
                    <div className="flex items-center gap-3">
                      <span className="rounded-[2px] bg-[#FFB000] px-2 py-0.5 font-mono text-[11px] font-bold text-[#14161A]">
                        {INSPECTION_PINS[activePinIdx].num}
                      </span>
                      <div>
                        <div className="font-display text-sm font-semibold text-[#F8F8F5]">
                          {INSPECTION_PINS[activePinIdx].feature}
                        </div>
                        <div className="text-[11px] text-[#F8F8F5]/65">
                          {INSPECTION_PINS[activePinIdx].detail}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      {INSPECTION_PINS[activePinIdx].measured} • PASS
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Digital QC Certificate Card (IR-2058) */}
            <div className="rounded-[5px] border border-[#F8F8F5]/16 bg-[#101215] p-6 shadow-2xl lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#F8F8F5]/12 pb-4">
                <div>
                  <div className="font-mono text-xs font-semibold text-[#FFB000]">
                    QC REPORT • IR-2058
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[#F8F8F5]/55">
                    Kaski Gurung Workshop • Pokhara
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-[3px] bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  5 / 5 PASSED
                </span>
              </div>

              {/* 3-Metric QC Strip */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-[4px] border border-[#F8F8F5]/10 bg-[#14161A] p-3 font-mono text-[11px]">
                <div>
                  <span className="block text-[9px] uppercase text-[#F8F8F5]/45">
                    Steel Gauge
                  </span>
                  <span className="text-[#F8F8F5]">14G / 16G</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase text-[#F8F8F5]/45">
                    Laser Cut
                  </span>
                  <span className="text-[#FFB000]">±0.08 mm</span>
                </div>
                <div className="text-right">
                  <span className="block text-[9px] uppercase text-[#F8F8F5]/45">
                    Oven Bake
                  </span>
                  <span className="text-emerald-400">200 °C</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-4 border-b border-[#F8F8F5]/12 pb-2 font-mono text-[10px] uppercase tracking-wider text-[#F8F8F5]/45">
                <span className="col-span-2">Checkpoint</span>
                <span>Target</span>
                <span className="text-right">Result</span>
              </div>

              <div className="divide-y divide-[#F8F8F5]/10 font-mono text-xs">
                {INSPECTION_PINS.map((pin, idx) => {
                  const active = idx === activePinIdx;
                  return (
                    <button
                      key={pin.num}
                      type="button"
                      onClick={() => setActivePinIdx(idx)}
                      className={`grid w-full grid-cols-4 items-center px-2 py-3 text-left transition-all ${
                        active
                          ? 'border-l-2 border-[#FFB000] bg-[#FFB000]/12 text-[#FFB000]'
                          : 'border-l-2 border-transparent text-[#F8F8F5]/80 hover:bg-[#F8F8F5]/[0.03]'
                      }`}
                    >
                      <span className="col-span-2 font-medium">
                        {pin.num} {pin.feature}
                      </span>
                      <span className="text-[#F8F8F5]/55">{pin.nominal}</span>
                      <span className="text-right font-semibold">{pin.measured}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Checkpoint Detail Footer */}
              <div className="mt-5 rounded-[4px] border border-[#F8F8F5]/12 bg-[#14161A] p-3.5 text-xs text-[#F8F8F5]/75">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#FFB000]">
                  Inspection Note ({INSPECTION_PINS[activePinIdx].num}):
                </span>
                <p className="mt-1 leading-relaxed">
                  {INSPECTION_PINS[activePinIdx].detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CLIENT WORDS — Modern Dark-Surface Interactive Showcase */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#101215] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                <span className="mw-lamp" />
                <span>Customer Reviews</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Trusted across <span className="mw-amb">Pokhara.</span>
              </h2>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <div className="hidden items-center gap-1.5 rounded-[4px] border border-white/12 bg-[#14161A] px-3 py-1.5 sm:flex">
                <Star className="h-3.5 w-3.5 fill-[#FFB000] text-[#FFB000]" aria-hidden="true" />
                <span className="font-semibold text-[#F8F8F5]">5.0</span>
                <span className="text-[#F8F8F5]/45">· Verified Clients</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous client quote"
                  onClick={() =>
                    setClientIdx(
                      (prev) =>
                        (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-white/14 bg-[#14161A] text-[#F8F8F5] transition-colors hover:border-[#FFB000] hover:bg-[#FFB000] hover:text-[#14161A]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next client quote"
                  onClick={() =>
                    setClientIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-white/14 bg-[#14161A] text-[#F8F8F5] transition-colors hover:border-[#FFB000] hover:bg-[#FFB000] hover:text-[#14161A]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div
            onMouseEnter={() => setReviewPaused(true)}
            onMouseLeave={() => setReviewPaused(false)}
            className="mt-10 grid items-stretch gap-6 lg:grid-cols-12"
          >
            {/* Left: Matched Project Photo (matches right content height on lg+) */}
            <div className="group relative h-64 overflow-hidden rounded-[8px] border border-white/14 bg-[#14161A] sm:h-72 lg:col-span-5 lg:h-auto">
              <img
                key={`img-${activeClient.id}`}
                src={activeClient.image}
                alt={activeClient.project}
                className="mw-photo-reveal h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:absolute lg:inset-0"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0D10]/95 via-[#0B0D10]/65 to-transparent p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFB000]">
                  Completed Project
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-[#F8F8F5]">
                  {activeClient.project}
                </div>
              </div>
            </div>

            {/* Right: Active Quote + Interactive 2x2 Client Cards */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              <div
                onMouseMove={handleSpotlightMove}
                className="mw-spotlight relative overflow-hidden rounded-[8px] border border-white/14 bg-[#14161A] p-6 sm:p-8"
              >
                {!reviewPaused && (
                  <div
                    key={`prog-${activeClient.id}`}
                    className="mw-station-progress pointer-events-none absolute left-0 top-0 h-[2px] bg-[#FFB000]"
                    style={{ animationDuration: '7500ms' }}
                    aria-hidden="true"
                  />
                )}

                <div key={`quote-${activeClient.id}`} className="mw-slide-in">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${activeClient.rating} out of 5 stars`}
                    >
                      {Array.from({ length: activeClient.rating }).map(
                        (_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="h-4 w-4 fill-[#FFB000] text-[#FFB000]"
                            aria-hidden="true"
                          />
                        )
                      )}
                    </div>
                    <Quote
                      className="h-6 w-6 text-[#FFB000]/30"
                      aria-hidden="true"
                    />
                  </div>

                  <blockquote className="mt-5 font-display text-xl font-semibold leading-[1.35] text-[#F8F8F5] sm:text-2xl">
                    “{activeClient.quote}”
                  </blockquote>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <div>
                      <div className="font-display text-base font-semibold text-[#F8F8F5]">
                        {activeClient.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#FFB000]">
                        {activeClient.role}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#F8F8F5]/45">
                      0{clientIdx + 1} / 0{TESTIMONIALS.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2x2 Client Selector Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                {TESTIMONIALS.map((t, idx) => {
                  const active = idx === clientIdx;
                  const initials = t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setClientIdx(idx)}
                      className={`flex items-center gap-3.5 rounded-[6px] border p-3.5 text-left transition-all duration-300 ${
                        active
                          ? '-translate-y-0.5 border-[#FFB000] bg-[#FFB000]/10'
                          : 'border-white/10 bg-[#14161A] hover:border-white/25'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] font-mono text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#FFB000] text-[#14161A]'
                            : 'border border-white/12 bg-[#0D0F13] text-[#F8F8F5]/70'
                        }`}
                      >
                        {initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-display text-sm font-semibold text-[#F8F8F5]">
                          {t.name}
                        </div>
                        <div className="truncate font-mono text-[10px] uppercase tracking-wider text-[#F8F8F5]/50">
                          {t.project}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. INSIGHTS / NOTES FROM THE SHOP FLOOR (.mwin) */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#14161A] py-20 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                Guides
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Helpful metal guides.
              </h2>
            </div>
            <Link
              to="/insights"
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000] hover:text-white"
            >
              All insights →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INSIGHTS.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 70}>
                <Link
                  to={`/insights/${post.id}`}
                  onMouseMove={handleSpotlightMove}
                  className="mw-card-hover mw-spotlight group flex h-full flex-col justify-between rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215] p-6"
                >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase">
                    <span className="rounded-[3px] border border-[#F8F8F5]/20 px-2 py-0.5 text-[#FFB000]">
                      {post.category}
                    </span>
                    <span className="text-[#F8F8F5]/45">{post.date}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug group-hover:text-[#FFB000] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F8F8F5]/65">
                    {post.summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#F8F8F5]/10 pt-3 font-mono text-[11px] text-[#F8F8F5]/50">
                  <span>{post.readTime}</span>
                  <span className="text-[#FFB000]">Read →</span>
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ (.mwfq) */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#101215] py-20 text-[#F8F8F5]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
                FAQ
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Common questions.
              </h2>
            </div>
            <img
              src="/images/argon-tig-mig-welding-pokhara.jpg"
              alt="Precision TIG welding at Kaski Gurung"
              className="aspect-[4/3] w-full rounded-[4px] border border-[#F8F8F5]/14 object-cover"
            />
            <div className="flex items-center justify-between rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-4 text-sm">
              <span className="text-[#F8F8F5]/75">Still have a question?</span>
              <Link
                to="/contact"
                className="font-mono text-xs uppercase tracking-wider text-[#FFB000] hover:text-white"
              >
                Ask an engineer →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={FAQS} theme="dark" />
          </div>
        </div>
      </section>

      {/* Engineering Dossier Modal from Bento Grid */}
      <dialog
        ref={homeDialogRef}
        data-lenis-prevent
        onClose={() => setActiveHomeProject(null)}
        onClick={(e) => {
          if (e.target === homeDialogRef.current) setActiveHomeProject(null);
        }}
        className="m-auto max-h-[92svh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-[8px] border border-white/20 bg-[#14161A] p-0 text-[#F8F8F5] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {activeHomeProject && (() => {
          const modalPhotos = activeHomeProject.gallery.length
            ? activeHomeProject.gallery
            : [activeHomeProject.image];
          return (
            <div>
              <div className="relative bg-[#0E1013]">
                <img
                  key={modalPhotos[homePhotoIdx] ?? activeHomeProject.image}
                  src={modalPhotos[homePhotoIdx] ?? activeHomeProject.image}
                  alt={`${activeHomeProject.title} photo ${homePhotoIdx + 1}`}
                  className="mw-photo-reveal h-56 w-full object-cover sm:h-72 lg:h-80"
                />
                <span className="absolute left-3 top-3 rounded-[3px] border border-white/15 bg-[#14161A]/85 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FFB000] backdrop-blur-sm">
                  {activeHomeProject.code} · {activeHomeProject.clientType}
                </span>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setActiveHomeProject(null)}
                  className="absolute right-3 top-3 rounded-[4px] bg-[#14161A]/85 p-2 text-[#F8F8F5] transition-colors hover:bg-[#FFB000] hover:text-[#14161A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB000]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
                {modalPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setHomePhotoIdx(
                          (prev) =>
                            (prev - 1 + modalPhotos.length) % modalPhotos.length
                        )
                      }
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#14161A]/85 text-[#F8F8F5] transition-colors hover:bg-[#FFB000] hover:text-[#14161A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB000]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() =>
                        setHomePhotoIdx((prev) => (prev + 1) % modalPhotos.length)
                      }
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#14161A]/85 text-[#F8F8F5] transition-colors hover:bg-[#FFB000] hover:text-[#14161A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB000]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="absolute bottom-3 left-3 rounded-[3px] bg-[#14161A]/85 px-2.5 py-1 font-mono text-xs text-[#FFB000]">
                      {String(homePhotoIdx + 1).padStart(2, '0')} /{' '}
                      {String(modalPhotos.length).padStart(2, '0')}
                    </div>
                  </>
                )}
              </div>

              {modalPhotos.length > 1 && (
                <div className="flex gap-2 overflow-x-auto border-b border-white/10 bg-[#101215] px-6 py-2.5">
                  {modalPhotos.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setHomePhotoIdx(i)}
                      className={`h-11 w-16 shrink-0 overflow-hidden rounded-[3px] border-2 transition-all focus:outline-none ${
                        i === homePhotoIdx
                          ? 'border-[#FFB000]'
                          : 'border-transparent opacity-55 hover:opacity-100'
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="p-5 sm:p-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[#FFB000]">
                  {activeHomeProject.category}
                </span>
                <h2 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                  {activeHomeProject.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#F8F8F5]/75">
                  {activeHomeProject.description}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-3 rounded-[4px] border border-white/14 bg-[#101215] p-3.5 font-mono text-xs sm:grid-cols-4">
                  <div>
                    <dt className="text-[#F8F8F5]/50">Location</dt>
                    <dd className="mt-1 font-semibold">{activeHomeProject.location}</dd>
                  </div>
                  <div>
                    <dt className="text-[#F8F8F5]/50">Material</dt>
                    <dd className="mt-1 font-semibold">{activeHomeProject.material}</dd>
                  </div>
                  <div>
                    <dt className="text-[#F8F8F5]/50">Finish</dt>
                    <dd className="mt-1 font-semibold">{activeHomeProject.finish}</dd>
                  </div>
                  <div>
                    <dt className="text-[#F8F8F5]/50">Lead Time</dt>
                    <dd className="mt-1 font-semibold text-[#FFB000]">
                      {activeHomeProject.duration}
                    </dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-wrap justify-end gap-3">
                  <Link
                    to="/projects"
                    onClick={() => setActiveHomeProject(null)}
                    className="rounded-[4px] border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F8F8F5]/80 hover:border-[#FFB000] hover:text-[#FFB000]"
                  >
                    Browse All Projects
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setActiveHomeProject(null)}
                    className="rounded-[4px] bg-[#FFB000] px-5 py-2 text-sm font-semibold text-[#14161A] hover:brightness-95"
                  >
                    Request Similar Build
                  </Link>
                </div>
              </div>
            </div>
          );
        })()}
      </dialog>

      {/* 12. QUOTE CTA BAND (.mwqt) */}
      <QuoteCtaBand />
    </div>
  );
}
