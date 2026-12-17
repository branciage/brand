import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { SHOWCASE_PROJECTS, type ShowcaseProject } from '../data/catalog';
import { GateRevealMedia, RevealHeadline } from '../components/RevealPrimitives';

const FILTERS: ('All' | 'Domestic' | 'Commercial & Security')[] = [
  'All',
  'Domestic',
  'Commercial & Security',
];

export default function OurWorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilterParam = searchParams.get('filter');
  const initialFilter: 'All' | 'Domestic' | 'Commercial & Security' =
    initialFilterParam === 'Domestic' || initialFilterParam === 'Commercial & Security'
      ? initialFilterParam
      : 'All';

  const [filter, setFilter] = useState<'All' | 'Domestic' | 'Commercial & Security'>(initialFilter);
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(null);

  const openProjectModal = useCallback(
    (project: ShowcaseProject) => {
      setActiveProject(project);
      const next = new URLSearchParams(searchParams);
      next.set('project', project.id);
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const closeProjectModal = useCallback(() => {
    setActiveProject(null);
    if (searchParams.has('project')) {
      const next = new URLSearchParams(searchParams);
      next.delete('project');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const projectId = searchParams.get('project');
    if (projectId) {
      const found = SHOWCASE_PROJECTS.find((p) => p.id === projectId);
      setActiveProject(found ?? null);
    } else {
      setActiveProject(null);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProjectModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, closeProjectModal]);

  const filteredProjects =
    filter === 'All'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="bg-[#F7F7F6] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E3E1] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <RevealHeadline
              as="h1"
              immediate
              lines={['Real Fenceways installations', 'across London, Cheshire & the UK']}
              className="font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-5xl"
            />
            <p className="mt-4 text-base leading-relaxed text-[#525860]">
              Browse genuine completed domestic and commercial projects without fabricated metrics or
              synthetic ratings.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by division">
            {FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFilter(tab);
                    const next = new URLSearchParams(searchParams);
                    if (tab === 'All') next.delete('filter');
                    else next.set('filter', tab);
                    setSearchParams(next, { replace: true });
                  }}
                  className={`min-h-[42px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-[#26333B] bg-[#26333B] text-white'
                      : 'border-[#E2E3E1] bg-white text-[#525860] hover:border-[#26333B]/40'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="card-tilt elev-rest flex flex-col justify-between rounded-3xl border border-[#E2E3E1] bg-white p-5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openProjectModal(project)}
                  className="block w-full rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-[#26333B]"
                >
                  <GateRevealMedia className="aspect-[16/11] rounded-2xl bg-[#EFEFEF]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full rounded-2xl object-cover"
                    />
                  </GateRevealMedia>
                </button>

                <div className="mt-4 flex flex-wrap items-center gap-x-2 text-xs font-semibold text-[#5B2F2C]">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#525860]">{project.location}</span>
                </div>
                <h2 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#26333B]">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#525860]">{project.summary}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#EFEFEF] pt-4 text-xs">
                <span className="font-medium text-[#525860]">{project.system}</span>
                <button
                  type="button"
                  onClick={() => openProjectModal(project)}
                  className="link-draw py-1 font-semibold text-[#26333B]"
                >
                  <span>Inspect</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Inspection Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B242A]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={closeProjectModal}
          data-testid="project-modal-backdrop"
        >
          <div
            className="elev-float max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E2E3E1] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#EFEFEF]">
              <img
                src={activeProject.image}
                alt={activeProject.imageAlt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={closeProjectModal}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#26333B] shadow-md hover:bg-white"
                aria-label="Close installation preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-[#5B2F2C]">
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#525860]">{activeProject.location}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#26333B]">{activeProject.system}</span>
              </div>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-[#26333B]"
              >
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#525860]">
                {activeProject.summary}
              </p>

              <ul className="mt-5 grid gap-2 border-t border-[#E2E3E1] pt-5 sm:grid-cols-2">
                {activeProject.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-[#181A1C]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#EFEFEF] pt-5">
                <Link
                  to={
                    activeProject.category === 'Commercial & Security'
                      ? '/estimate-your-fence?material=security_mesh'
                      : '/estimate-your-fence?material=slatted_timber'
                  }
                  onClick={closeProjectModal}
                  className="btn-latch inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#26333B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5B2F2C]"
                >
                  <span>Get an estimate for yours (3D)</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
