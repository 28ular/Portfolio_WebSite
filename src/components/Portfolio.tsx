import { useMemo, useState } from 'react';
import { getSafeExternalUrl } from '../data/profile';
import {
  PROJECTS,
  type CoverPattern,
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
  throw new Error(`Unhandled value: ${JSON.stringify(value)}`);
}

function CoverPatternGraphic({ pattern }: { readonly pattern: CoverPattern }) {
  switch (pattern) {
    case 'mesh':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 180"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#FD6F00" strokeOpacity="0.22" fill="none" strokeWidth="1">
            <circle cx="248" cy="78" r="24" />
            <circle cx="248" cy="78" r="52" strokeDasharray="4 4" />
            <circle cx="248" cy="78" r="82" strokeOpacity="0.12" />
            <path d="M180 142 L248 78 L312 36" />
            <path d="M196 34 L248 78 L292 150" strokeOpacity="0.16" />
          </g>
          <g fill="#FD6F00">
            <circle cx="248" cy="78" r="3.5" fillOpacity="0.9" />
            <circle cx="196" cy="34" r="2.5" fillOpacity="0.55" />
            <circle cx="180" cy="142" r="2.5" fillOpacity="0.55" />
            <circle cx="292" cy="150" r="2.5" fillOpacity="0.45" />
          </g>
        </svg>
      );
    case 'grid':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 180"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" fill="none">
            <path d="M40 0 V180 M100 0 V180 M160 0 V180 M220 0 V180 M280 0 V180" />
            <path d="M0 45 H320 M0 90 H320 M0 135 H320" />
          </g>
          <g stroke="#FD6F00" fill="none">
            <rect x="176" y="32" width="112" height="68" rx="8" strokeOpacity="0.32" strokeWidth="1.25" />
            <rect x="188" y="46" width="52" height="8" rx="4" fill="#FD6F00" fillOpacity="0.28" stroke="none" />
            <rect x="188" y="62" width="84" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.12" stroke="none" />
            <rect x="188" y="76" width="68" height="6" rx="3" fill="#FD6F00" fillOpacity="0.18" stroke="none" />
            <path d="M164 120 H288" strokeOpacity="0.22" strokeDasharray="3 5" />
          </g>
        </svg>
      );
    case 'topo':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 180"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#FD6F00" fill="none" strokeWidth="1">
            <path d="M150 -10 C205 22, 190 78, 250 96 C295 110, 315 140, 330 165" strokeOpacity="0.24" />
            <path d="M175 -10 C230 28, 212 68, 268 84 C308 96, 322 122, 335 145" strokeOpacity="0.16" />
            <path d="M122 -10 C178 30, 168 92, 232 114 C276 129, 294 156, 306 190" strokeOpacity="0.14" />
            <circle cx="242" cy="72" r="14" strokeOpacity="0.35" />
            <path d="M242 52 V92 M222 72 H262" strokeOpacity="0.2" />
          </g>
          <circle cx="242" cy="72" r="3.5" fill="#FD6F00" fillOpacity="0.9" />
        </svg>
      );
    case 'blocks':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 180"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g fill="none" strokeWidth="1.15">
            <rect x="192" y="22" width="54" height="54" rx="10" stroke="#FD6F00" strokeOpacity="0.32" />
            <rect x="254" y="22" width="44" height="44" rx="10" stroke="#FFFFFF" strokeOpacity="0.12" />
            <rect x="166" y="84" width="64" height="48" rx="10" stroke="#FFFFFF" strokeOpacity="0.1" />
            <rect x="238" y="74" width="60" height="68" rx="10" stroke="#FD6F00" strokeOpacity="0.22" fill="#FD6F00" fillOpacity="0.06" />
            <path d="M204 49 H234 M204 59 H224" stroke="#FD6F00" strokeOpacity="0.45" />
          </g>
        </svg>
      );
    case 'orbit':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 180"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g fill="none" stroke="#FD6F00" strokeWidth="1">
            <ellipse cx="246" cy="84" rx="74" ry="28" transform="rotate(-22 246 84)" strokeOpacity="0.26" />
            <ellipse cx="246" cy="84" rx="74" ry="28" transform="rotate(28 246 84)" strokeOpacity="0.18" />
            <circle cx="246" cy="84" r="38" stroke="#FFFFFF" strokeOpacity="0.09" />
          </g>
          <circle cx="246" cy="84" r="4" fill="#FD6F00" fillOpacity="0.9" />
          <circle cx="188" cy="108" r="2.5" fill="#FD6F00" fillOpacity="0.6" />
          <circle cx="294" cy="54" r="2.5" fill="#FFFFFF" fillOpacity="0.45" />
        </svg>
      );
    default:
      return assertNever(pattern);
  }
}

function StylizedProjectCover({
  caseNumber,
  caseLabel,
  title,
  primaryTag,
  pattern,
}: {
  readonly caseNumber: string;
  readonly caseLabel: string;
  readonly title: string;
  readonly primaryTag: string | undefined;
  readonly pattern: CoverPattern;
}) {
  return (
    <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#121212] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(253,111,0,0.18),transparent_58%)] transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px]"
      />
      <CoverPatternGraphic pattern={pattern} />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#FD6F00]/35 bg-[#0E0E10]/85 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FD6F00]">
          {caseLabel} {caseNumber}
        </span>
        {primaryTag && (
          <span className="truncate rounded-md border border-white/10 bg-[#0E0E10]/80 px-2 py-1 font-mono text-[11px] text-[#A8A8B3]">
            {primaryTag}
          </span>
        )}
      </div>

      <div className="relative z-10 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-2 h-0.5 w-8 rounded-full bg-[#FD6F00]" aria-hidden="true" />
          <p className="truncate text-lg font-bold tracking-tight text-[#F5F5F7] sm:text-xl">
            {title}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="shrink-0 select-none font-mono text-4xl font-bold leading-none tracking-tighter text-white/[0.09] transition-colors duration-200 group-hover:text-[#FD6F00]/25"
        >
          {caseNumber}
        </span>
      </div>
    </div>
  );
}

function ProjectPreview({
  src,
  alt,
  caseNumber,
  caseLabel,
  primaryTag,
  pattern,
}: {
  readonly src: string | undefined;
  readonly alt: string;
  readonly caseNumber: string;
  readonly caseLabel: string;
  readonly primaryTag: string | undefined;
  readonly pattern: CoverPattern;
}) {
  const [loadState, setLoadState] = useState<PreviewLoadState>(src ? 'loading' : 'error');

  if (!src || loadState === 'error') {
    return (
      <StylizedProjectCover
        caseNumber={caseNumber}
        caseLabel={caseLabel}
        title={alt}
        primaryTag={primaryTag}
        pattern={pattern}
      />
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#121212]">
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
  const githubHref = getSafeExternalUrl(project.githubUrl);
  const demoHref = getSafeExternalUrl(project.demoUrl);

  return (
    <article className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#16161A] p-6 transition-colors duration-200 hover:border-[#FD6F00]/50">
      <ProjectPreview
        key={project.previewUrl ?? project.id}
        src={project.previewUrl}
        alt={title}
        caseNumber={project.caseNumber}
        caseLabel={t.portfolio.caseLabel}
        primaryTag={project.tags[0]}
        pattern={project.coverPattern}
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
                className={`min-h-10 cursor-pointer rounded-xl border px-3.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] sm:px-4 sm:text-sm ${
                  active
                    ? 'border-[#FD6F00] bg-[#FD6F00] font-semibold text-[#0E0E10]'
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
