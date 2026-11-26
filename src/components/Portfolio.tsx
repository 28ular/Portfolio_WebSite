import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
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
import {
  fadeUpItem,
  springs,
  staggerContainer,
  TACTILE_BUTTON,
  VIEWPORT,
} from '../lib/motion';
import { ArrowUpRightIcon, FolderIcon, GitHubIcon } from './Icons';
import { SpotlightCard } from './SpotlightCard';

type PortfolioFilter = 'all' | 'published' | ProjectTag;
type PreviewLoadState = 'loading' | 'loaded' | 'error';

function assertNever(value: never): never {
  throw new Error(`Unhandled value: ${JSON.stringify(value)}`);
}

function WireframeSchematic({ pattern }: { readonly pattern: CoverPattern }) {
  switch (pattern) {
    case 'mesh':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 400"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" fill="none">
            <path d="M0 80 H640 M0 160 H640 M0 240 H640 M0 320 H640" />
            <path d="M128 0 V400 M256 0 V400 M384 0 V400 M512 0 V400" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" fill="none">
            <rect x="64" y="64" width="210" height="272" rx="14" />
            <path d="M64 114 H274" />
            <rect x="88" y="138" width="162" height="58" rx="8" />
            <rect x="88" y="212" width="162" height="36" rx="8" />
            <rect x="88" y="264" width="162" height="44" rx="8" stroke="#FD6F00" strokeOpacity="0.65" />
          </g>
          <g stroke="#FD6F00" fill="none" strokeWidth="1.25">
            <circle cx="458" cy="196" r="34" strokeOpacity="0.85" />
            <circle cx="458" cy="196" r="76" strokeOpacity="0.35" strokeDasharray="4 6" />
            <circle cx="458" cy="196" r="118" strokeOpacity="0.16" />
            <path d="M274 168 C338 168, 354 196, 424 196" strokeOpacity="0.7" />
            <path d="M458 162 L552 96" strokeOpacity="0.4" />
            <path d="M458 230 L560 304" strokeOpacity="0.4" />
          </g>
          <circle cx="458" cy="196" r="6" fill="#FD6F00" />
          <circle cx="552" cy="96" r="4" fill="#FD6F00" fillOpacity="0.75" />
          <circle cx="560" cy="304" r="4" fill="#FFFFFF" fillOpacity="0.45" />
        </svg>
      );
    case 'grid':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 400"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" fill="none">
            <path d="M0 80 H640 M0 160 H640 M0 240 H640 M0 320 H640" />
            <path d="M128 0 V400 M256 0 V400 M384 0 V400 M512 0 V400" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" fill="none">
            <rect x="56" y="52" width="528" height="296" rx="14" />
            <path d="M196 52 V348 M56 106 H584" />
            <rect x="224" y="132" width="168" height="96" rx="10" />
            <rect x="412" y="132" width="144" height="96" rx="10" />
            <rect x="224" y="248" width="332" height="72" rx="10" />
          </g>
          <g fill="#FD6F00">
            <rect x="82" y="132" width="84" height="10" rx="5" fillOpacity="0.85" />
            <rect x="82" y="158" width="66" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.16" />
            <rect x="82" y="180" width="76" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.16" />
            <rect x="246" y="196" width="112" height="8" rx="4" fillOpacity="0.8" />
            <rect x="246" y="278" width="210" height="10" rx="5" fillOpacity="0.55" />
            <circle cx="536" cy="79" r="5" />
          </g>
        </svg>
      );
    case 'topo':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 400"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" fill="none">
            <path d="M0 100 H640 M0 200 H640 M0 300 H640" />
            <path d="M160 0 V400 M320 0 V400 M480 0 V400" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.1" fill="none">
            <path d="M-20 290 C110 210, 190 260, 310 190 C420 125, 510 175, 660 95" />
            <path d="M-20 335 C120 250, 210 305, 345 230 C460 165, 535 215, 660 140" />
            <path d="M40 390 C175 305, 250 350, 390 275 C495 220, 560 250, 660 200" />
            <path d="M-20 220 C95 155, 165 180, 270 115 C375 50, 470 95, 640 25" strokeOpacity="0.1" />
          </g>
          <g stroke="#FD6F00" fill="none" strokeWidth="1.25">
            <circle cx="310" cy="190" r="24" strokeOpacity="0.85" />
            <circle cx="310" cy="190" r="54" strokeOpacity="0.3" strokeDasharray="4 6" />
            <path d="M310 148 V232 M268 190 H352" strokeOpacity="0.45" />
            <circle cx="480" cy="144" r="14" strokeOpacity="0.55" />
            <circle cx="176" cy="242" r="14" strokeOpacity="0.45" />
          </g>
          <circle cx="310" cy="190" r="5" fill="#FD6F00" />
          <circle cx="480" cy="144" r="3.5" fill="#FD6F00" />
          <circle cx="176" cy="242" r="3.5" fill="#FD6F00" />
        </svg>
      );
    case 'blocks':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 400"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" fill="none">
            <path d="M0 80 H640 M0 160 H640 M0 240 H640 M0 320 H640" />
            <path d="M128 0 V400 M256 0 V400 M384 0 V400 M512 0 V400" />
          </g>
          <g fill="none" strokeWidth="1.2">
            <rect x="76" y="68" width="212" height="120" rx="12" stroke="#FFFFFF" strokeOpacity="0.18" />
            <rect x="312" y="68" width="252" height="164" rx="12" stroke="#FD6F00" strokeOpacity="0.7" />
            <rect x="76" y="212" width="212" height="120" rx="12" stroke="#FFFFFF" strokeOpacity="0.14" />
            <rect x="312" y="256" width="252" height="76" rx="12" stroke="#FFFFFF" strokeOpacity="0.18" />
          </g>
          <g fill="#FD6F00">
            <rect x="340" y="100" width="92" height="10" rx="5" fillOpacity="0.9" />
            <rect x="340" y="126" width="184" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.18" />
            <rect x="340" y="148" width="144" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.12" />
            <rect x="340" y="180" width="110" height="24" rx="6" fillOpacity="0.22" stroke="#FD6F00" strokeOpacity="0.7" />
          </g>
        </svg>
      );
    case 'orbit':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 400"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" fill="none">
            <path d="M0 100 H640 M0 200 H640 M0 300 H640" />
            <path d="M160 0 V400 M320 0 V400 M480 0 V400" />
          </g>
          <g fill="none" strokeWidth="1.2">
            <circle cx="320" cy="200" r="88" stroke="#FFFFFF" strokeOpacity="0.16" />
            <ellipse cx="320" cy="200" rx="188" ry="68" transform="rotate(-18 320 200)" stroke="#FD6F00" strokeOpacity="0.6" />
            <ellipse cx="320" cy="200" rx="188" ry="68" transform="rotate(24 320 200)" stroke="#FFFFFF" strokeOpacity="0.18" />
          </g>
          <circle cx="320" cy="200" r="7" fill="#FD6F00" />
          <circle cx="176" cy="248" r="5" fill="#FD6F00" fillOpacity="0.8" />
          <circle cx="468" cy="152" r="5" fill="#FD6F00" fillOpacity="0.8" />
          <circle cx="432" cy="264" r="4" fill="#FFFFFF" fillOpacity="0.45" />
        </svg>
      );
    default:
      return assertNever(pattern);
  }
}

function ProjectVisual({
  src,
  alt,
  pattern,
}: {
  readonly src: string | undefined;
  readonly alt: string;
  readonly pattern: CoverPattern;
}) {
  const [loadState, setLoadState] = useState<PreviewLoadState>(src ? 'loading' : 'error');

  if (!src || loadState === 'error') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#101013]">
        <WireframeSchematic pattern={pattern} />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#101013]">
      {loadState === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[#18181E]"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoadState('loaded')}
        onError={() => setLoadState('error')}
        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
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
    <SpotlightCard layout variants={fadeUpItem}>
      <ProjectVisual
        key={project.previewUrl ?? project.id}
        src={project.previewUrl}
        alt={title}
        pattern={project.coverPattern}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
            {title}
          </h3>
          <span className="shrink-0 font-mono text-xs text-[#7D7D87]">{project.year}</span>
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          {summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-white/10 bg-[#0B0B0D] px-2.5 py-1 font-mono text-xs text-[#D4D4DC]"
            >
              {tag}
            </li>
          ))}
        </ul>

        {(githubHref || demoHref) && (
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            {githubHref && (
              <motion.a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                {...TACTILE_BUTTON}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/15 bg-[#0B0B0D] px-4 text-sm font-medium text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{t.portfolio.viewCode}</span>
              </motion.a>
            )}
            {demoHref && (
              <motion.a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                {...TACTILE_BUTTON}
                className="group/link inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#FD6F00] px-4 text-sm font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#FF821F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <span>{t.portfolio.liveDemo}</span>
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </motion.a>
            )}
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}

function DraftSlotCard({ project }: { readonly project: DraftProjectSlot }) {
  const { locale, t } = useLocale();

  return (
    <SpotlightCard layout variants={fadeUpItem} className="border-dashed">
      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center border-b border-white/10 bg-[#101013]">
        <span className="font-mono text-2xl font-bold tracking-widest text-[#FD6F00]/80">
          {project.slotCode}
        </span>
        <span className="mt-1 font-mono text-xs uppercase tracking-widest text-[#7D7D87]">
          {t.portfolio.badgeComingSoon}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-bold text-[#F5F5F7]">{project.title[locale]}</h3>
          <span className="font-mono text-xs text-[#7D7D87]">{project.year}</span>
        </div>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          {project.summary[locale]}
        </p>
        <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-[#7D7D87]">
          {t.portfolio.slotHint}
        </p>
      </div>
    </SpotlightCard>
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
      className="scroll-mt-20 border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={fadeUpItem}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FD6F00]">
              {t.portfolio.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              {t.portfolio.title}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg lg:col-span-5 lg:col-start-8">
            {t.portfolio.subtitle}
          </p>
        </motion.div>

        <div
          role="group"
          aria-label={t.portfolio.title}
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.value;
            return (
              <motion.button
                key={btn.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.value)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`relative min-h-10 cursor-pointer rounded-xl border px-3.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] sm:px-4 sm:text-sm ${
                  active
                    ? 'border-[#FD6F00] font-semibold text-[#0B0B0D]'
                    : 'border-white/10 bg-[#141418] text-[#D4D4DC] hover:border-white/25 hover:text-[#F5F5F7]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={springs.snappy}
                    className="absolute inset-0 rounded-[11px] bg-[#FD6F00]"
                  />
                )}
                <span className="relative z-10">{btn.label}</span>
              </motion.button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-12 flex flex-col items-center rounded-2xl border border-dashed border-white/15 bg-[#141418] px-6 py-16 text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#0B0B0D] text-[#FD6F00]">
              <FolderIcon className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-[#F5F5F7]">
              {t.portfolio.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {t.portfolio.emptyDescription}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {filter !== 'all' && (
                <motion.button
                  type="button"
                  onClick={() => setFilter('all')}
                  {...TACTILE_BUTTON}
                  className="min-h-11 cursor-pointer rounded-xl bg-[#FD6F00] px-5 text-sm font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#FF821F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                >
                  {t.portfolio.emptyReset}
                </motion.button>
              )}
              <motion.a
                href="#contactme"
                {...TACTILE_BUTTON}
                className="inline-flex min-h-11 items-center rounded-xl border border-white/15 bg-[#0B0B0D] px-5 text-sm font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                {t.portfolio.emptyCta}
              </motion.a>
            </div>
          </div>
        ) : (
          <motion.div
            key={filter}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={staggerContainer}
            className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10"
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
