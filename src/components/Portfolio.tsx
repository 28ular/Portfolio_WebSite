import { useMemo, useState } from 'react';
import { getSafeExternalUrl } from '../data/profile';
import {
  PROJECTS,
  type DraftProjectSlot,
  type ProjectItem,
  type ProjectTag,
  type PublishedProject,
} from '../data/projects';
import { useLocale } from '../i18n/useLocale';
import { ArrowUpRightIcon, FolderIcon, GitHubIcon } from './Icons';

type PortfolioFilter = 'all' | 'published' | ProjectTag;

function assertNever(value: never): never {
  throw new Error(`Unhandled project status: ${JSON.stringify(value)}`);
}

function PublishedCard({ project }: { readonly project: PublishedProject }) {
  const { locale, t } = useLocale();
  const title = project.title[locale];
  const summary = project.summary[locale];
  const githubHref = getSafeExternalUrl(project.githubUrl);
  const demoHref = getSafeExternalUrl(project.demoUrl);

  return (
    <article className="flex flex-col rounded-[20px] border border-[#2A2A2A] bg-[#1A1A1A] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#FD6F00]">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[22px] font-bold text-[#FD6F00]">{title}</h3>
        <span className="shrink-0 text-xs font-medium text-gray-500">{project.year}</span>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-300 sm:text-[15px]">
        {summary}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-lg border border-[#2A2A2A] bg-[#121212] px-2.5 py-1 text-xs font-medium text-gray-300"
          >
            {tag}
          </li>
        ))}
      </ul>

      {(githubHref || demoHref) && (
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#2A2A2A] pt-5">
          {githubHref && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#2A2A2A] bg-[#121212] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#FD6F00] hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{t.portfolio.viewCode}</span>
            </a>
          )}
          {demoHref && (
            <a
              href={demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#FD6F00] px-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#e56400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <span>{t.portfolio.liveDemo}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

function DraftSlotCard({ project }: { readonly project: DraftProjectSlot }) {
  const { locale, t } = useLocale();

  return (
    <article className="flex flex-col rounded-[20px] border border-dashed border-[#2A2A2A] bg-[#171717] p-7">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[22px] font-bold text-white">{project.title[locale]}</h3>
        <span className="text-xs font-medium text-gray-500">{t.portfolio.badgeComingSoon}</span>
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">
        {project.summary[locale]}
      </p>
      <p className="mt-5 border-t border-[#2A2A2A] pt-4 text-xs text-gray-500">
        {t.portfolio.slotHint}
      </p>
    </article>
  );
}

function ProjectCard({ project }: { readonly project: ProjectItem }) {
  switch (project.status) {
    case 'published':
      return <PublishedCard project={project} />;
    case 'draft':
      return <DraftSlotCard project={project} />;
    default:
      return assertNever(project);
  }
}

export function Portfolio() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<PortfolioFilter>('all');

  const hasDraftSlots = useMemo(
    () => PROJECTS.some((item) => item.status === 'draft'),
    [],
  );

  const availableTags = useMemo(() => {
    const tagSet = new Set<ProjectTag>();
    for (const item of PROJECTS) {
      for (const tag of item.tags) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet);
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    if (filter === 'published') {
      return PROJECTS.filter((item) => item.status === 'published');
    }
    return PROJECTS.filter((item) => item.tags.includes(filter));
  }, [filter]);

  const filterButtons: readonly { readonly value: PortfolioFilter; readonly label: string }[] = [
    { value: 'all', label: `${t.portfolio.filterAll} (${PROJECTS.length})` },
    ...(hasDraftSlots ? [{ value: 'published' as const, label: t.portfolio.filterPublished }] : []),
    ...availableTags.map((tag) => ({ value: tag, label: tag })),
  ];

  return (
    <section id="portfolio" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-[42px]">
            {t.portfolio.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-400 sm:text-lg">
            {t.portfolio.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label={t.portfolio.title}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.value;
            return (
              <button
                key={btn.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.value)}
                className={`min-h-10 cursor-pointer rounded-[10px] border px-4 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] sm:text-sm ${
                  active
                    ? 'border-[#FD6F00] bg-[#FD6F00] text-white'
                    : 'border-[#2A2A2A] bg-[#1A1A1A] text-gray-300 hover:border-[#FD6F00] hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-[20px] border border-dashed border-[#2A2A2A] bg-[#1A1A1A] px-6 py-14 text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FD6F00]/10 text-[#FD6F00]">
              <FolderIcon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">{t.portfolio.emptyTitle}</h3>
            <p className="mt-2 max-w-md text-sm text-gray-400">{t.portfolio.emptyDescription}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {filter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="h-11 cursor-pointer rounded-[10px] bg-[#FD6F00] px-5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#e56400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                >
                  {t.portfolio.emptyReset}
                </button>
              )}
              <a
                href="#contactme"
                className="inline-flex h-11 items-center rounded-[10px] border border-[#2A2A2A] bg-[#121212] px-5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#FD6F00] hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                {t.portfolio.emptyCta}
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
