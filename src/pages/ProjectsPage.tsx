import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, Search, X } from 'lucide-react';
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

  const openProjectModal = (project: ProjectItem) => {
    setModalPhotoIdx(0);
    setActiveProject(project);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch =
        selectedCategory === 'All' || p.category === selectedCategory;
      const searchMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [selectedCategory, query]);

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
              / Projects
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            Engineered across <span className="mw-amb">Pokhara.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F8F8F5]/70 sm:text-lg">
            Selected residential, hospitality, and structural steel commissions
            fabricated at our Pardi-17 workshop and installed across the Pokhara Valley.
          </p>

          <div className="mt-10 grid gap-4 border-t border-[#F8F8F5]/14 pt-6 font-mono text-xs uppercase tracking-[0.1em] sm:grid-cols-3">
            <div>
              <span className="text-[#FFB000]">12 Featured Commissions</span> — Residential
              &amp; Commercial
            </div>
            <div>
              <span className="text-[#FFB000]">4 Core Disciplines</span> — Gates, Trusses,
              Furniture, Structural
            </div>
            <div>
              <span className="text-[#FFB000]">In-House Fabrication</span> — Pardi-17,
              Pokhara
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Project Grid */}
      <section className="bg-[#101215] py-16 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count =
                  category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectCategory(category)}
                    className={`rounded-[3px] border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                      active
                        ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A]'
                        : 'border-[#F8F8F5]/20 text-[#F8F8F5]/80 hover:border-[#F8F8F5]/50'
                    }`}
                  >
                    {category} ({count < 10 ? `0${count}` : count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F8F8F5]/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by project, material, or location..."
                aria-label="Search projects"
                className="w-full rounded-[4px] border border-[#F8F8F5]/20 bg-[#14161A] py-2 pl-9 pr-3 text-xs text-[#F8F8F5] placeholder:text-[#F8F8F5]/40 focus:border-[#FFB000] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 50}>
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
                    <span className="absolute bottom-3 right-3 rounded-[3px] bg-[#14161A]/85 px-2.5 py-1 font-mono text-[11px] uppercase text-[#FFB000] backdrop-blur-sm">
                      {project.gallery.length > 1
                        ? `${project.gallery.length} Photos · Specs`
                        : 'View Specs'}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#FFB000]">
                        {project.category}
                      </span>
                      <h2 className="mt-1.5 font-display text-xl font-semibold text-[#F8F8F5]">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[#F8F8F5]/65 line-clamp-2 sm:text-sm">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#F8F8F5]/12 pt-3 font-mono text-xs text-[#F8F8F5]/55">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#FFB000]" aria-hidden="true" />
                        {project.location}
                      </span>
                      <span>{project.duration}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Photo Project Gallery & Spec Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveProject(null);
        }}
        className="m-auto max-w-3xl rounded-[5px] border border-[#F8F8F5]/20 bg-[#14161A] p-0 text-[#F8F8F5] shadow-2xl backdrop:bg-black/80"
      >
        {activeProject && (
          <div>
            <div className="relative bg-[#0E1013]">
              <img
                src={activePhotos[modalPhotoIdx] ?? activeProject.image}
                alt={`${activeProject.title} photo ${modalPhotoIdx + 1}`}
                className="aspect-[16/10] w-full object-cover"
              />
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
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#14161A]/85 text-[#F8F8F5] hover:bg-[#FFB000] hover:text-[#14161A]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project photo"
                    onClick={() =>
                      setModalPhotoIdx((prev) => (prev + 1) % activePhotos.length)
                    }
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#14161A]/85 text-[#F8F8F5] hover:bg-[#FFB000] hover:text-[#14161A]"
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

              <dl className="mt-6 grid grid-cols-3 gap-4 rounded-[4px] border border-[#F8F8F5]/14 bg-[#101215] p-4 font-mono text-xs">
                <div>
                  <dt className="text-[#F8F8F5]/50">Location</dt>
                  <dd className="mt-1 font-semibold text-[#F8F8F5]">
                    {activeProject.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#F8F8F5]/50">Material</dt>
                  <dd className="mt-1 font-semibold text-[#F8F8F5]">
                    {activeProject.material}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#F8F8F5]/50">Lead Time</dt>
                  <dd className="mt-1 font-semibold text-[#FFB000]">
                    {activeProject.duration}
                  </dd>
                </div>
              </dl>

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
