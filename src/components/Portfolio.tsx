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
import { ExternalLinkIcon, FolderIcon, GitHubIcon } from './Icons';

type PortfolioFilter = 'all' | 'published' | ProjectTag;
type PreviewLoadState = 'loading' | 'loaded' | 'error';

function assertNever(value: never): never {
  throw new Error(`Unhandled project status: ${JSON.stringify(value)}`);
}

function ProjectPreview({
  src,
  alt,
  fallbackText,
}: {
  readonly src: string | null;
  readonly alt: string;
  readonly fallbackText: string;
}) {
  const [loadState, setLoadState] = useState<PreviewLoadState>(src ? 'loading' : 'error');

  if (!src || loadState === 'error') {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-[#111115] text-[#8A8A96]">
        <FolderIcon className="h-7 w-7 text-[#FD6F00]/70" />
        <span className="font-mono text-xs">{fallbackText}</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#111115]">
      {loadState === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#16161A] via-[#202028] to-[#16161A]"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoadState('loaded')}
        onError={() => setLoadState('error')}
        className={`h-full w-full object-cover transition-opacity duration-200 ${
          loadState === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

function PublishedCard({ project }: { readonly project: PublishedProject }) {
  const { locale, t } = useLocale();
  const title = project.title[locale];
  const summary = project.summary[locale];
  const githubHref = getSafeExternalUrl(project.githubUrl ?? undefined);
  const demoHref = getSafeExternalUrl(project.demoUrl ?? undefined);

  return (
    <article className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#16161A] p-6 transition-colors duration-200 hover:border-[#FD6F00]/50">
      <ProjectPreview
        key={project.previewUrl ?? project.id}
        src={project.previewUrl}
        alt={title}
        fallbackText={t.portfolio.previewFallback}
      />

      <div className="mt-5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FD6F00]/30 bg-[#FD6F00]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#FFA35C]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FD6F00]" aria-hidden="true" />
          {t.portfolio.badgeLive}
        </span>
        <span className="font-mono text-xs text-[#8A8A96]">{project.year}</span>
      </div>

      <h3 className="mt-4 text-xl font-semibold text-[#F5F5F7]">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8A8B3]">{summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-white/10 bg-[#0E0E10] px-2.5 py-1 font-mono text-xs text-[#D4D4DC]"
          >
            {tag}
          </li>
        ))}
      </ul>

      {(githubHref || demoHref) && (
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-4">
          {githubHref && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#0E0E10] px-3.5 text-sm font-medium text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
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
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#FD6F00] px-3.5 text-sm font-semibold text-[#0E0E10] transition-colors duration-150 hover:bg-[#FF8524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <span>{t.portfolio.liveDemo}</span>
              <ExternalLinkIcon className="h-4 w-4" />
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
    <article className="flex flex-col rounded-2xl border border-dashed border-white/15 bg-[#141418] p-6 transition-colors duration-200 hover:border-[#FD6F00]/45">
      <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#0E0E10]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px]"
        />
        <span className="relative font-mono text-2xl font-bold tracking-widest text-[#FD6F00]/80">
          {project.slotCode}
        </span>
        <span className="relative mt-1 font-mono text-xs uppercase tracking-widest text-[#8A8A96]">
          {t.portfolio.badgeComingSoon}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs font-medium text-[#D4D4DC]">
          {t.portfolio.badgeComingSoon}
        </span>
        <span className="font-mono text-xs text-[#8A8A96]">{project.year}</span>
      </div>

      <h3 className="mt-4 text-xl font-semibold text-[#F5F5F7]">
        {project.title[locale]}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8A8B3]">
        {project.summary[locale]}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-white/10 bg-[#0E0E10] px-2.5 py-1 font-mono text-xs text-[#A8A8B3]"
          >
            {tag}
          </li>
        ))}
      </ul>

      <p className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-xs text-[#8A8A96]">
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
    { value: 'all', label: t.portfolio.filterAll },
    { value: 'published', label: t.portfolio.filterPublished },
    ...availableTags.map((tag) => ({ value: tag, label: tag })),
  ];

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-b border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FD6F00]">
            {t.portfolio.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
            {t.portfolio.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A8A8B3] sm:text-lg">
            {t.portfolio.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label={t.portfolio.title}
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.value;
            return (
              <button
                key={btn.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.value)}
                className={`min-h-10 cursor-pointer rounded-xl border px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
                  active
                    ? 'border-[#FD6F00] bg-[#FD6F00] text-[#0E0E10] font-semibold'
                    : 'border-white/10 bg-[#16161A] text-[#D4D4DC] hover:border-[#FD6F00]/50 hover:text-[#F5F5F7]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-white/15 bg-[#141418] px-6 py-14 text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FD6F00]/25 bg-[#FD6F00]/10 text-[#FD6F00]">
              <FolderIcon className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-[#F5F5F7]">
              {t.portfolio.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A8A8B3] sm:text-base">
              {t.portfolio.emptyDescription}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {filter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="min-h-11 cursor-pointer rounded-xl bg-[#FD6F00] px-5 text-sm font-semibold text-[#0E0E10] transition-colors duration-150 hover:bg-[#FF8524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                >
                  {t.portfolio.emptyReset}
                </button>
              )}
              <a
                href="#contactme"
                className="inline-flex min-h-11 items-center rounded-xl border border-white/15 bg-[#16161A] px-5 text-sm font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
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
