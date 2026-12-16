import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  List,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/workshopData';
import { QuoteCtaBand } from '../components/QuoteCtaBand';
import { Reveal } from '../components/Reveal';

const CATEGORIES = [
  'All',
  'Gates & Fencing',
  'Steel Trusses & Canopies',
  'Custom Metal Furniture',
  'Staircases, Grills & Welding',
] as const;

const CLIENT_TYPES = [
  'All Sectors',
  'Residential',
  'Hospitality',
  'Commercial',
  'Industrial',
] as const;

const WORKSHOP_SERVICES = [
  'Custom Gates & Fencing',
  'Steel Roof Trusses & Canopies',
  'SS 304 Railings & Balustrades',
  'Spiral & Straight Staircases',
  'CNC Laser-Cut Gate Panels',
  'Custom Metal Furniture',
  'Collapsible Shutters & Grills',
  'Structural Steel Welding',
] as const;

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category');
  const validInitial = CATEGORIES.includes(
    initialCat as (typeof CATEGORIES)[number]
  )
    ? (initialCat as (typeof CATEGORIES)[number])
    : 'All';

  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>(validInitial);
  const [selectedSector, setSelectedSector] =
    useState<(typeof CLIENT_TYPES)[number]>('All Sectors');
  const [sortBy, setSortBy] = useState<'default' | 'fastest' | 'photos'>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [query, setQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (
      paramCat &&
      CATEGORIES.includes(paramCat as (typeof CATEGORIES)[number])
    ) {
      setSelectedCategory(paramCat as (typeof CATEGORIES)[number]);
    }
  }, [searchParams]);

  const handleSelectCategory = (cat: (typeof CATEGORIES)[number]) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const resetFilters = () => {
    handleSelectCategory('All');
    setSelectedSector('All Sectors');
    setSortBy('default');
    setQuery('');
  };

  const hasActiveFilter =
    selectedCategory !== 'All' ||
    selectedSector !== 'All Sectors' ||
    sortBy !== 'default' ||
    query.trim().length > 0;

  const openProjectModal = (project: ProjectItem) => {
    setModalPhotoIdx(0);
    setActiveProject(project);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PROJECTS.filter((p) => {
      const catMatch =
        selectedCategory === 'All' || p.category === selectedCategory;
      const sectorMatch =
        selectedSector === 'All Sectors' || p.clientType === selectedSector;
      const searchMatch =
        !q ||
        p.code.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.finish.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && sectorMatch && searchMatch;
    });

    if (sortBy === 'fastest') {
      return [...list].sort(
        (a, b) => parseInt(a.duration, 10) - parseInt(b.duration, 10)
      );
    }
    if (sortBy === 'photos') {
      return [...list].sort((a, b) => b.gallery.length - a.gallery.length);
    }
    return list;
  }, [selectedCategory, selectedSector, sortBy, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeProject]);

  const activePhotos = activeProject?.gallery?.length
    ? activeProject.gallery
    : activeProject
      ? [activeProject.image]
      : [];

  useEffect(() => {
    if (!activeProject || activePhotos.length <= 1) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setModalPhotoIdx((prev) => (prev + 1) % activePhotos.length);
      } else if (e.key === 'ArrowLeft') {
        setModalPhotoIdx(
          (prev) => (prev - 1 + activePhotos.length) % activePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProject, activePhotos.length]);

  return (
    <div>
      {/* Millwright Page Hero */}
      <section className="border-b border-[#F8F8F5]/14 bg-[#14161A] pt-36 pb-14 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            <span className="mw-lamp" />
            <span>
              <Link to="/" className="text-[#F8F8F5]/55 hover:text-white">
                Home
              </Link>{' '}
              / Commissions
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-6xl">
            Engineered across <span className="mw-amb">Pokhara.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F8F8F5]/70 sm:text-lg">
            Selected residential, hospitality, and structural steel commissions
            fabricated at our Pardi-17 workshop and installed across the Pokhara
            Valley.
          </p>

          <div className="mw-marquee-wrap mt-10 overflow-hidden border-t border-[#F8F8F5]/14 pt-6 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="mw-marquee-track items-center gap-8 font-mono text-xs uppercase tracking-[0.12em]">
              {[...WORKSHOP_SERVICES, ...WORKSHOP_SERVICES].map((service, idx) => (
                <div
                  key={`${service}-${idx}`}
                  className="flex shrink-0 items-center gap-8 whitespace-nowrap"
                >
                  <span className="text-[#F8F8F5]/85">{service}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFB000]" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Left Filter Sidebar + Right Content Grid */}
      <section className="bg-[#101215] py-14 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            {/* Left: Sticky Machined-Metal Filter Sidebar */}
            <aside
              aria-label="Project filters"
              className="relative w-full shrink-0 overflow-hidden rounded-[6px] border border-[#F8F8F5]/16 bg-gradient-to-b from-[#171A20] to-[#121418] p-5 lg:sticky lg:top-24 lg:w-72 xl:w-80"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFB000]/55 to-transparent"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between border-b border-[#F8F8F5]/10 pb-3.5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F8F5]">
                  <SlidersHorizontal
                    className="h-3.5 w-3.5 text-[#FFB000]"
                    aria-hidden="true"
                  />
                  <span>Filter &amp; Index</span>
                </div>
                <div className="flex items-center gap-2">
                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#FFB000] hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                  <span className="rounded-[3px] border border-[#F8F8F5]/12 bg-[#0C0E11] px-2 py-0.5 font-mono text-[10px] text-[#F8F8F5]/70">
                    <span className="font-semibold text-[#FFB000]">
                      {String(filtered.length).padStart(2, '0')}
                    </span>
                    /{String(PROJECTS.length).padStart(2, '0')}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-5">
                {/* Search */}
                <div>
                  <label
                    htmlFor="proj-search"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8F8F5]/45"
                  >
                    Search
                  </label>
                  <div className="relative mt-1.5">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#FFB000]/75"
                      aria-hidden="true"
                    />
                    <input
                      id="proj-search"
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Project, material, code..."
                      className="w-full rounded-[4px] border border-[#F8F8F5]/14 bg-[#0C0E11] py-2 pl-9 pr-8 font-mono text-xs text-[#F8F8F5] placeholder:text-[#F8F8F5]/35 transition-all focus:border-[#FFB000]/70 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
                    />
                    {query && (
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#F8F8F5]/45 hover:text-[#FFB000]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* 01 Discipline */}
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8F8F5]/45">
                    01 Discipline
                  </span>
                  <div
                    className="mt-2 space-y-1.5"
                    role="group"
                    aria-label="Filter projects by category"
                  >
                    {CATEGORIES.map((category) => {
                      const active = selectedCategory === category;
                      const count =
                        category === 'All'
                          ? PROJECTS.length
                          : PROJECTS.filter((p) => p.category === category)
                              .length;
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleSelectCategory(category)}
                          className={`flex w-full items-center justify-between rounded-[4px] border px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.05em] transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB000] ${
                            active
                              ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A] shadow-[0_0_18px_rgba(255,176,0,0.22)]'
                              : 'border-[#F8F8F5]/10 bg-[#0C0E11]/70 text-[#F8F8F5]/70 hover:border-[#F8F8F5]/25 hover:text-[#F8F8F5]'
                          }`}
                        >
                          <span className="truncate pr-2">{category}</span>
                          <span
                            className={`shrink-0 rounded-[2px] px-1.5 py-0.5 text-[10px] ${
                              active
                                ? 'bg-[#14161A]/15 text-[#14161A]'
                                : 'bg-[#F8F8F5]/6 text-[#F8F8F5]/45'
                            }`}
                          >
                            {count < 10 ? `0${count}` : count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 02 Client Sector */}
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8F8F5]/45">
                    02 Client Sector
                  </span>
                  <div
                    className="mt-2 grid grid-cols-2 gap-1.5"
                    role="group"
                    aria-label="Filter by client sector"
                  >
                    {CLIENT_TYPES.map((sector) => {
                      const active = selectedSector === sector;
                      return (
                        <button
                          key={sector}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedSector(sector)}
                          className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB000] ${
                            sector === 'All Sectors' ? 'col-span-2' : ''
                          } ${
                            active
                              ? 'border-[#FFB000]/50 bg-[#FFB000]/12 font-semibold text-[#FFB000]'
                              : 'border-[#F8F8F5]/10 bg-[#0C0E11]/60 text-[#F8F8F5]/55 hover:border-[#F8F8F5]/25 hover:text-[#F8F8F5]'
                          }`}
                        >
                          {active && (
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB000] shadow-[0_0_6px_#FFB000]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="truncate">{sector}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 03 Sort Order */}
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8F8F5]/45">
                    03 Sort Order
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-1 rounded-[4px] border border-[#F8F8F5]/10 bg-[#0C0E11] p-1 font-mono text-[10px] uppercase">
                    {(
                      [
                        { id: 'default', label: 'Featured' },
                        { id: 'fastest', label: 'Fastest' },
                        { id: 'photos', label: 'Photos' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSortBy(opt.id)}
                        className={`rounded-[3px] py-1.5 text-center transition-colors ${
                          sortBy === opt.id
                            ? 'bg-[#F8F8F5]/14 font-semibold text-[#FFB000]'
                            : 'text-[#F8F8F5]/50 hover:text-[#F8F8F5]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Right: Content Cards Area */}
            <div className="min-w-0 flex-1">
              {/* Top Content Bar: Active Summary & View Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F8F8F5]/12 pb-4">
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#F8F8F5]/65">
                  <span className="text-[#FFB000]">{selectedCategory}</span>
                  <span className="mx-2 text-[#F8F8F5]/25">/</span>
                  <span>{selectedSector}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#F8F8F5]/50">
                    {String(filtered.length).padStart(2, '0')} Commissions
                  </span>
                  <div
                    className="flex items-center gap-0.5 rounded-[4px] border border-[#F8F8F5]/12 bg-[#14161A] p-0.5"
                    role="group"
                    aria-label="Toggle layout view"
                  >
                    <button
                      type="button"
                      aria-label="Grid view"
                      aria-pressed={viewMode === 'grid'}
                      onClick={() => setViewMode('grid')}
                      className={`rounded-[3px] p-1.5 transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-[#FFB000] text-[#14161A]'
                          : 'text-[#F8F8F5]/50 hover:text-[#F8F8F5]'
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="List view"
                      aria-pressed={viewMode === 'list'}
                      onClick={() => setViewMode('list')}
                      className={`rounded-[3px] p-1.5 transition-colors ${
                        viewMode === 'list'
                          ? 'bg-[#FFB000] text-[#14161A]'
                          : 'text-[#F8F8F5]/50 hover:text-[#F8F8F5]'
                      }`}
                    >
                      <List className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="mt-8 rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A] p-12 text-center">
                  <p className="font-display text-xl font-semibold text-[#F8F8F5]">
                    No matching commissions found.
                  </p>
                  <p className="mt-2 text-sm text-[#F8F8F5]/60">
                    Try clearing your search query or switching discipline and
                    sector filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 inline-flex items-center gap-2 rounded-[4px] border border-[#FFB000]/50 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#FFB000] hover:bg-[#FFB000] hover:text-[#14161A] transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Filters</span>
                  </button>
                </div>
              ) : viewMode === 'list' ? (
                <div className="mt-8 space-y-4">
              {filtered.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 35}>
                  <article className="mw-card-hover mw-spotlight group flex flex-col overflow-hidden rounded-[6px] border border-[#F8F8F5]/14 bg-[#14161A] sm:flex-row">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="relative aspect-[16/10] w-full shrink-0 overflow-hidden text-left sm:aspect-auto sm:w-72"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-[3px] border border-[#F8F8F5]/15 bg-[#14161A]/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#F8F8F5]/85 backdrop-blur-sm">
                        {project.code}
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                          <span className="text-[#FFB000]">
                            {project.category} · {project.clientType}
                          </span>
                          <span className="text-[#F8F8F5]/55">
                            {project.dimensions}
                          </span>
                        </div>
                        <h2 className="mt-1.5 font-display text-xl font-semibold text-[#F8F8F5] group-hover:text-[#FFB000] transition-colors">
                          {project.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#F8F8F5]/65">
                          {project.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.scope.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[3px] border border-[#F8F8F5]/10 bg-[#101215] px-2 py-0.5 font-mono text-[10px] text-[#F8F8F5]/65"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F8F8F5]/10 pt-3 font-mono text-xs text-[#F8F8F5]/55">
                        <div className="flex items-center gap-4">
                          <span className="inline-flex items-center gap-1">
                            <MapPin
                              className="h-3.5 w-3.5 text-[#FFB000]"
                              aria-hidden="true"
                            />
                            {project.location}
                          </span>
                          <span>{project.duration}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openProjectModal(project)}
                          className="rounded-[3px] border border-[#FFB000]/40 bg-[#FFB000]/10 px-3 py-1 text-[11px] uppercase tracking-wider text-[#FFB000] hover:bg-[#FFB000] hover:text-[#14161A] transition-colors"
                        >
                          Open Dossier
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
              {filtered.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 45}>
                  <article className="mw-card-hover mw-spotlight group flex h-full flex-col justify-between overflow-hidden rounded-[5px] border border-[#F8F8F5]/14 bg-[#14161A]">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="relative aspect-[4/3] w-full overflow-hidden text-left"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-[3px] border border-[#F8F8F5]/15 bg-[#14161A]/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#F8F8F5]/85 backdrop-blur-sm">
                        {project.code}
                      </span>
                      <span className="absolute bottom-3 right-3 rounded-[3px] bg-[#14161A]/88 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFB000] backdrop-blur-sm">
                        {project.gallery.length > 1
                          ? `${String(project.gallery.length).padStart(2, '0')} Photos · Dossier`
                          : 'View Dossier'}
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                          <span className="text-[#FFB000]">
                            {project.category}
                          </span>
                          <span className="text-[#F8F8F5]/45">
                            {project.clientType}
                          </span>
                        </div>
                        <h2 className="mt-1.5 font-display text-xl font-semibold text-[#F8F8F5] group-hover:text-[#FFB000] transition-colors">
                          {project.title}
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-[#F8F8F5]/65 line-clamp-2 sm:text-sm">
                          {project.description}
                        </p>
                        <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-[#F8F8F5]/55">
                          <Layers
                            className="h-3.5 w-3.5 shrink-0 text-[#FFB000]/80"
                            aria-hidden="true"
                          />
                          <span className="truncate">{project.material}</span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#F8F8F5]/12 pt-3 font-mono text-xs text-[#F8F8F5]/55">
                        <span className="inline-flex items-center gap-1">
                          <MapPin
                            className="h-3.5 w-3.5 text-[#FFB000]"
                            aria-hidden="true"
                          />
                          {project.location}
                        </span>
                        <span className="text-[#F8F8F5]/75">
                          {project.duration}
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Dossier & Multi-Photo Dialog */}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        onClose={() => setActiveProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveProject(null);
        }}
        className="m-auto max-h-[92svh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-[8px] border border-white/20 bg-[#14161A] p-0 text-[#F8F8F5] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {activeProject && (
          <div>
            <div className="relative bg-[#0E1013]">
              <img
                src={activePhotos[modalPhotoIdx] ?? activeProject.image}
                alt={`${activeProject.title} photo ${modalPhotoIdx + 1}`}
                className="h-56 w-full object-cover sm:h-72 lg:h-80"
              />
              <span className="absolute left-3 top-3 rounded-[3px] border border-[#F8F8F5]/15 bg-[#14161A]/85 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FFB000] backdrop-blur-sm">
                {activeProject.code} · {activeProject.clientType}
              </span>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
                className="absolute right-3 top-3 rounded-[4px] bg-[#14161A]/85 p-2 text-[#F8F8F5] hover:bg-[#FFB000] hover:text-[#14161A] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {activePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project photo"
                    onClick={() =>
                      setModalPhotoIdx(
                        (prev) =>
                          (prev - 1 + activePhotos.length) % activePhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#14161A]/85 text-[#F8F8F5] hover:bg-[#FFB000] hover:text-[#14161A] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB000]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project photo"
                    onClick={() =>
                      setModalPhotoIdx((prev) => (prev + 1) % activePhotos.length)
                    }
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#14161A]/85 text-[#F8F8F5] hover:bg-[#FFB000] hover:text-[#14161A] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB000]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div className="absolute bottom-3 left-3 rounded-[3px] bg-[#14161A]/85 px-2.5 py-1 font-mono text-xs text-[#FFB000]">
                    {String(modalPhotoIdx + 1).padStart(2, '0')} /{' '}
                    {String(activePhotos.length).padStart(2, '0')}
                  </div>
                </>
              )}
            </div>

            {activePhotos.length > 1 && (
              <div className="flex gap-2 overflow-x-auto border-b border-[#F8F8F5]/12 bg-[#101215] px-6 py-3">
                {activePhotos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setModalPhotoIdx(i)}
                    className={`h-12 w-16 shrink-0 overflow-hidden rounded-[3px] border-2 transition-all ${
                      i === modalPhotoIdx
                        ? 'border-[#FFB000]'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-wider text-[#FFB000]">
                {activeProject.category}
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold">
                {activeProject.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F8F5]/75 sm:text-base">
                {activeProject.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-[4px] border border-[#F8F8F5]/14 bg-[#101215] p-4 font-mono text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-[#F8F8F5]/50">Location</dt>
                  <dd className="mt-1 font-semibold text-[#F8F8F5]">
                    {activeProject.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#F8F8F5]/50">Material Grade</dt>
                  <dd className="mt-1 font-semibold text-[#F8F8F5]">
                    {activeProject.material}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#F8F8F5]/50">Surface Finish</dt>
                  <dd className="mt-1 font-semibold text-[#F8F8F5]">
                    {activeProject.finish}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#F8F8F5]/50">Dimensions · Lead</dt>
                  <dd className="mt-1 font-semibold text-[#FFB000]">
                    {activeProject.dimensions} ({activeProject.duration})
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#F8F8F5]/50">
                  Fabrication Scope
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.scope.map((item) => (
                    <span
                      key={item}
                      className="rounded-[3px] border border-[#F8F8F5]/14 bg-[#101215] px-2.5 py-1 font-mono text-[11px] text-[#F8F8F5]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#FFB000] px-5 py-2.5 text-sm font-semibold text-[#14161A] hover:brightness-95 transition-all"
                >
                  <span>Request Similar Build</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>

      <QuoteCtaBand />
    </div>
  );
}
