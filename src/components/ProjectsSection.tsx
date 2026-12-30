import { ArrowRight, ExternalLink, Github, Globe } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import {
  PORTFOLIO_DATA,
  resolveProjectLiveUrl,
  type FeaturedProject,
} from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { GitHubRepository } from '../hooks/useGitHubRepos';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import type { PortfolioCopy } from '../i18n/translations';
import { Carousel } from './Carousel';
import { resolveTechIconKey, TechBrandIcon } from './TechBrandIcon';

interface ProjectsSectionProps {
  repos: GitHubRepository[];
  onViewAll: () => void;
}

const MAX_CAROUSEL_ITEMS = 7;

export function isRealHttpUrl(url?: string): url is string {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}

export function isRepoUrl(url?: string): url is string {
  if (!isRealHttpUrl(url)) return false;
  try {
    const parsed = new URL(url.trim());
    const segments = parsed.pathname.split('/').filter(Boolean);
    return segments.length >= 2;
  } catch {
    return false;
  }
}

export function buildCombinedProjects(
  repos: GitHubRepository[],
  t: PortfolioCopy
): FeaturedProject[] {
  const matchedRepoIds = new Set<number>();

  const normalizeMatch = (value: string) => value.toLowerCase().replace(/[\s\-_]+/g, '');

  const enrichedFeatured = PORTFOLIO_DATA.featuredProjects.map((project, orderIndex) => {
    const localized = t.projects.featured[project.id];
    const match = project.repoMatchKey
      ? repos.find((r) => normalizeMatch(r.name).includes(normalizeMatch(project.repoMatchKey!)))
      : undefined;

    if (match) {
      matchedRepoIds.add(match.id);
    }

    const parsedTime = match?.updated_at ? Date.parse(match.updated_at) : 0;
    const technologies =
      match?.language && !project.technologies.some((tech) => tech.toLowerCase() === match.language!.toLowerCase())
        ? [match.language, ...project.technologies]
        : project.technologies;

    return {
      orderIndex,
      updatedAtMs: Number.isFinite(parsedTime) ? parsedTime : 0,
      project: {
        ...project,
        name: localized?.name ?? project.name,
        description: localized?.description ?? (match?.description || project.description),
        technologies,
        highlights: localized?.highlights ?? project.highlights,
        githubUrl: match ? match.html_url : project.githubUrl,
        liveUrl: resolveProjectLiveUrl({
          candidates: [project.id, project.name, project.repoMatchKey, match?.name],
          manualLiveUrl: project.liveUrl,
          githubHomepage: match?.homepage,
        }),
      } satisfies FeaturedProject,
    };
  });

  const extraRepos = repos
    .filter((repo) => !matchedRepoIds.has(repo.id))
    .map((repo, idx) => {
      const parsedTime = repo.updated_at ? Date.parse(repo.updated_at) : 0;
      return {
        orderIndex: enrichedFeatured.length + idx,
        updatedAtMs: Number.isFinite(parsedTime) ? parsedTime : 0,
        project: {
          id: `gh-${repo.id}`,
          name: repo.name.replace(/[-_]+/g, ' '),
          category: 'Open Source',
          description: repo.description || t.projects.openSourceFallbackDesc,
          technologies: repo.language ? [repo.language] : [],
          liveUrl: resolveProjectLiveUrl({
            candidates: [repo.name, repo.name.replace(/[-_]+/g, ' ')],
            githubHomepage: repo.homepage,
          }),
          githubUrl: repo.html_url,
          previewType: 'github',
        } satisfies FeaturedProject,
      };
    })
    .sort((a, b) => b.updatedAtMs - a.updatedAtMs || a.orderIndex - b.orderIndex);

  return [...enrichedFeatured, ...extraRepos].map((entry) => entry.project);
}

function getProjectInitials(name: string): string {
  const words = name
    .trim()
    .split(/[\s\-_]+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function getMonogramTone(previewType: FeaturedProject['previewType']): string {
  if (previewType === 'bca') return 'bg-sky-500/15 text-sky-200 border-sky-400/30';
  if (previewType === 'giftkart') return 'bg-pink-500/15 text-pink-200 border-pink-400/30';
  if (previewType === 'mobileboi') return 'bg-cyan-500/15 text-cyan-200 border-cyan-400/30';
  if (previewType === 'mycampus') return 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30';
  if (previewType === 'sana') return 'bg-violet-500/18 text-violet-100 border-violet-400/35';
  if (previewType === 'billkart') return 'bg-amber-500/15 text-amber-200 border-amber-400/30';
  if (previewType === 'shobdokotha') return 'bg-rose-500/15 text-rose-200 border-rose-400/30';
  if (previewType === 'portfolio') return 'bg-purple-500/18 text-purple-100 border-purple-400/35';
  return 'bg-indigo-500/15 text-indigo-200 border-indigo-400/30';
}

function getCoverGradient(previewType: FeaturedProject['previewType']): string {
  if (previewType === 'bca') return 'from-[#0B1E3D] via-[#13295A] to-[#1A1344]';
  if (previewType === 'giftkart') return 'from-[#2A1038] via-[#40184D] to-[#19113B]';
  if (previewType === 'mobileboi') return 'from-[#092538] via-[#103852] to-[#14143B]';
  if (previewType === 'mycampus') return 'from-[#0B2A26] via-[#123D37] to-[#141538]';
  if (previewType === 'sana') return 'from-[#22104B] via-[#35176A] to-[#110C30]';
  if (previewType === 'billkart') return 'from-[#2F1F0D] via-[#3D2712] to-[#191133]';
  if (previewType === 'shobdokotha') return 'from-[#331026] via-[#471631] to-[#170F33]';
  if (previewType === 'portfolio') return 'from-[#1F124C] via-[#2C1666] to-[#100C2E]';
  return 'from-[#121636] via-[#1B1D4A] to-[#0D0A28]';
}

function getCoverGlow(previewType: FeaturedProject['previewType']): string {
  if (previewType === 'bca') return 'bg-sky-400/25';
  if (previewType === 'giftkart') return 'bg-fuchsia-400/25';
  if (previewType === 'mobileboi') return 'bg-cyan-400/25';
  if (previewType === 'mycampus') return 'bg-emerald-400/22';
  if (previewType === 'sana') return 'bg-violet-400/30';
  if (previewType === 'billkart') return 'bg-amber-400/22';
  if (previewType === 'shobdokotha') return 'bg-rose-400/25';
  if (previewType === 'portfolio') return 'bg-purple-400/30';
  return 'bg-indigo-400/22';
}

export function ProjectLogo({
  project,
  size = 'row',
}: {
  project: FeaturedProject;
  size?: 'row' | 'modal' | 'cover';
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const dimensionClass =
    size === 'cover'
      ? 'w-11 h-11 sm:w-14 sm:h-14 rounded-xl text-base sm:text-xl'
      : size === 'modal'
        ? 'w-10 h-10 rounded-xl text-sm'
        : 'w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[10px]';

  if (project.logoUrl && !imgFailed) {
    return (
      <div
        className={`${dimensionClass} shrink-0 overflow-hidden bg-white/[0.06] border border-white/15 flex items-center justify-center ${
          size === 'cover' ? 'p-1.5 shadow-lg shadow-black/40 backdrop-blur-md' : 'p-1'
        }`}
      >
        <img
          src={project.logoUrl}
          alt={`${project.name} logo`}
          onError={() => setImgFailed(true)}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${dimensionClass} shrink-0 border font-display font-bold tracking-tight flex items-center justify-center select-none ${
        size === 'cover' ? 'shadow-xl shadow-black/40 backdrop-blur-md' : ''
      } ${getMonogramTone(project.previewType)}`}
    >
      {getProjectInitials(project.name)}
    </div>
  );
}

function ProjectCoverVisual({
  project,
  categoryLabel,
}: {
  project: FeaturedProject;
  categoryLabel: string;
}) {
  const [shotFailed, setShotFailed] = useState(false);
  const screenshot = project.screenshots?.find((src) => Boolean(src.trim()));

  if (screenshot && !shotFailed) {
    return (
      <div className="relative w-[31%] sm:w-[34%] h-full overflow-hidden bg-[#0A071E] shrink-0">
        <img
          src={screenshot}
          alt={`${project.name} preview`}
          onError={() => setShotFailed(true)}
          draggable={false}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#110B2E] to-transparent"
        />
        {isRealHttpUrl(project.liveUrl) && (
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 text-[9px] font-medium text-emerald-300 bg-black/50 backdrop-blur-sm border border-emerald-400/25 px-1.5 py-0.5 rounded">
            <Globe className="w-2.5 h-2.5" aria-hidden="true" />
            <span>Live</span>
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-[31%] sm:w-[34%] h-full overflow-hidden shrink-0 bg-gradient-to-br ${getCoverGradient(
        project.previewType
      )} flex flex-col items-center justify-center px-2`}
    >
      {/* Soft ambient radial spotlight matching each project's identity */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute w-28 h-28 rounded-full blur-2xl ${getCoverGlow(
          project.previewType
        )}`}
      />
      {/* Subtle architectural grid lines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Centered official logo or crisp monogram */}
      <div className="relative z-10 flex items-center justify-center">
        <ProjectLogo project={project} size="cover" />
      </div>

      {/* Subtle Live badge tucked neatly at bottom */}
      {isRealHttpUrl(project.liveUrl) && (
        <span className="relative z-10 mt-2 inline-flex items-center gap-1 text-[9px] font-medium text-emerald-300 bg-black/35 backdrop-blur-sm border border-emerald-400/25 px-1.5 py-0.5 rounded">
          <Globe className="w-2.5 h-2.5" aria-hidden="true" />
          <span>Live</span>
        </span>
      )}

      {/* Smooth right edge blend into card body */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-[#110B2E] to-transparent"
      />
      <span className="sr-only">{categoryLabel}</span>
    </div>
  );
}

function ProjectCarouselCard({
  project,
  categoryLabel,
  liveLabel,
  githubLabel,
}: {
  project: FeaturedProject;
  categoryLabel: string;
  liveLabel: string;
  githubLabel: string;
}) {
  const hasLiveUrl = isRealHttpUrl(project.liveUrl);
  const hasRepoUrl = isRepoUrl(project.githubUrl);

  const visibleTech = project.technologies.slice(0, 4);

  return (
    <article className="w-full h-full flex flex-row bg-[#110B2E] text-left select-none">
      <ProjectCoverVisual project={project} categoryLabel={categoryLabel} />

      <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5 px-2.5 sm:px-4 py-2 sm:py-2.5">
        {/* Category + Title */}
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-[9px] sm:text-[10px] font-semibold text-[#C084FC] leading-none truncate">
            {categoryLabel}
          </span>
          <h3 className="font-display font-bold text-[13.5px] sm:text-[16px] text-white leading-tight truncate">
            {project.name}
          </h3>
        </div>

        {/* Compact Description */}
        <p className="text-[10.5px] sm:text-[11.5px] text-[var(--text-muted)] leading-[1.28] line-clamp-2">
          {project.description}
        </p>

        {/* Technology Stack with Official Brand Icons */}
        {visibleTech.length > 0 && (
          <div className="flex flex-nowrap items-center gap-1 overflow-hidden">
            {visibleTech.map((tech) => {
              const iconKey = resolveTechIconKey(tech);
              return (
                <span
                  key={tech}
                  title={tech}
                  className="inline-flex items-center gap-1 px-1.5 py-[2px] rounded bg-white/[0.05] border border-white/10 text-[9px] sm:text-[10px] font-medium text-white/90 shrink-0"
                >
                  {iconKey && (
                    <TechBrandIcon name={iconKey} className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  )}
                  <span className="truncate max-w-[58px] sm:max-w-[74px]">{tech}</span>
                </span>
              );
            })}
          </div>
        )}

        {/* Direct Links snug right beneath tech row */}
        {(hasLiveUrl || hasRepoUrl) && (
          <div className="flex items-center gap-1.5 pt-0.5">
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-0 h-[26px] sm:h-[30px] px-2 rounded-md sm:rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] active:opacity-80 text-white text-[10px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{liveLabel}</span>
              </a>
            )}
            {hasRepoUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-0 h-[26px] sm:h-[30px] px-2 rounded-md sm:rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.11] active:opacity-80 text-white text-[10px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
              >
                <Github className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#C084FC] shrink-0" aria-hidden="true" />
                <span className="truncate">{githubLabel}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function useResponsiveAspectRatio(): number {
  const [ratio, setRatio] = useState(() => {
    if (typeof window === 'undefined') return 2.2;
    if (window.innerWidth >= 768) return 2.75;
    if (window.innerWidth >= 480) return 2.55;
    return 2.15;
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 768) setRatio(2.75);
      else if (window.innerWidth >= 480) setRatio(2.55);
      else setRatio(2.15);
    };
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return ratio;
}

export function ProjectsSection({
  repos,
  onViewAll,
}: ProjectsSectionProps) {
  const { language, t } = useLanguage();
  const labels = EXTRA_LABELS[language].projects;
  const prefersReducedMotion = useReducedMotion();
  const aspectRatio = useResponsiveAspectRatio();

  const combinedProjects = useMemo(
    () => buildCombinedProjects(repos, t),
    [repos, t]
  );

  const carouselProjects = useMemo(
    () => combinedProjects.slice(0, MAX_CAROUSEL_ITEMS),
    [combinedProjects]
  );

  const carouselItems = useMemo(
    () =>
      carouselProjects.map((project) => (
        <ProjectCarouselCard
          key={project.id}
          project={project}
          categoryLabel={t.projects.categories[project.category]}
          liveLabel={labels.livePreview}
          githubLabel="GitHub"
        />
      )),
    [carouselProjects, labels.livePreview, t.projects.categories]
  );

  return (
    <section id="projects" className="pt-2.5 pb-2 sm:pt-4 sm:pb-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-2 sm:gap-3">
        {/* Heading Row: Featured Projects (left) + View All → (flush right edge) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 min-w-0">
            <h2 className="font-display font-bold text-[18px] sm:text-2xl text-[var(--text-main)] leading-tight whitespace-nowrap">
              {t.projects.titlePrefix}{' '}
              <span className="text-purple-accent">{t.projects.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden min-[390px]:inline-block h-[2px] w-7 sm:w-12 rounded-full bg-gradient-to-r from-[#A855F7] to-[#60A5FA]/50 shrink-0"
            />
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="shrink-0 inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#C084FC] hover:text-white active:opacity-75 transition-colors cursor-pointer py-0.5 px-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            <span>{labels.viewAll}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </motion.div>

        {/* Compact Animated React Bits Carousel (no arrows, no modal popup, tight dots) */}
        <div className="w-full flex justify-center">
          <Carousel
            items={carouselItems}
            baseWidth={520}
            aspectRatio={aspectRatio}
            effect="tilt"
            indicator="dots"
            frame={false}
            arrows={false}
            loop
            autoplay
            autoplayDelay={3200}
            pauseOnHover
            theme="dark"
            peek={4}
            radius={16}
          />
        </div>
      </div>
    </section>
  );
}
