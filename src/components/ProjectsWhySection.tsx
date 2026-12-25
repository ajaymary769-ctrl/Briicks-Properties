import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BUILD_PROCESS_STEPS,
  HERO_MEDIA,
  PROJECTS,
  WHY_CHOOSE_POINTS,
} from '../data/briicksData';
import { SafeImage } from './SafeImage';
import {
  AccentSquare,
  ARCHITECTURAL_EASE,
  BuiltexButton,
  CornerBrackets,
  ParallaxImage,
  RevealBlock,
} from './MotionPrimitives';

interface ProjectsWhySectionProps {
  onStartProject: () => void;
}

const CATEGORIES = ['All', 'Residential', 'Turnkey & Interiors', 'Commercial'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const PROCESS_IMAGES = [
  HERO_MEDIA.background,
  HERO_MEDIA.structuralSite,
  HERO_MEDIA.commercialHub,
  HERO_MEDIA.turnkeyInterior,
];

function ProcessSpotlightRow({
  step,
  title,
  description,
  image,
  isActive,
  isPassed,
  onRegister,
}: {
  step: string;
  title: string;
  description: string;
  image: string;
  isActive: boolean;
  isPassed: boolean;
  onRegister: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div
      ref={onRegister}
      data-process-step={step}
      className={`border-b border-dashed border-[#C6C6CE] last:border-b-0 transition-colors duration-500 ${
        isActive
          ? 'bg-white'
          : isPassed
          ? 'bg-[#D4D4D8]/60'
          : 'bg-[#FAFAFC]'
      }`}
    >
      <div
        className={`max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-12 transition-opacity duration-500 ${
          isActive ? 'opacity-100' : isPassed ? 'opacity-55' : 'opacity-45'
        }`}
      >
        <div className="md:col-span-5 px-4 sm:px-8 py-6 md:py-12 md:border-r md:border-dashed border-[#C6C6CE] flex items-center md:items-start justify-between">
          <span
            className={`font-display font-normal tracking-[-0.03em] tabular-nums leading-none transition-colors duration-500 ${
              isActive ? 'text-[#1A1A1D]' : 'text-[#5A5A60]'
            }`}
            style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.6rem)' }}
          >
            [{step}]
          </span>
          {isActive && <AccentSquare className="md:hidden" />}
        </div>

        <div className="md:col-span-7 px-4 sm:px-8 lg:px-12 pb-10 md:py-12">
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-lg">
              <h3 className="font-display font-medium text-2xl sm:text-[28px] tracking-[-0.02em] text-[#1A1A1D] leading-tight">
                {title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#56565C] leading-relaxed">
                {description}
              </p>
            </div>
            {isActive && <AccentSquare className="hidden md:inline-block mt-2" />}
          </div>

          <div
            data-cursor="View"
            className="mt-6 w-full sm:w-[300px] lg:w-[340px] h-[175px] sm:h-[190px] bg-[#141316] overflow-hidden"
          >
            <ParallaxImage
              shiftPercent={7}
              scaleFrom={1.03}
              scaleTo={1.0}
              parallaxName={`process-img-${step}`}
              className="w-full h-full"
            >
              <SafeImage
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
            </ParallaxImage>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsWhySection({ onStartProject }: ProjectsWhySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [featuredId, setFeaturedId] = useState<string>(PROJECTS[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [activeProcessIdx, setActiveProcessIdx] = useState<number>(0);
  const processRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const updateActiveProcess = () => {
      const targetLine = window.innerHeight * 0.48;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      processRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetLine);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveProcessIdx((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    window.addEventListener('scroll', updateActiveProcess, { passive: true });
    updateActiveProcess();
    return () => window.removeEventListener('scroll', updateActiveProcess);
  }, []);

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const activeIndex = Math.max(
    0,
    visibleProjects.findIndex((p) => p.id === featuredId)
  );
  const activeProject = visibleProjects[activeIndex] ?? visibleProjects[0];

  const handleCategoryChange = (category: CategoryFilter) => {
    setSelectedCategory(category);
    const nextList =
      category === 'All'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === category);
    if (nextList.length > 0) {
      setFeaturedId(nextList[0].id);
    }
  };

  const handleStepProject = (delta: number) => {
    if (visibleProjects.length <= 1) return;
    const nextIdx = (activeIndex + delta + visibleProjects.length) % visibleProjects.length;
    setFeaturedId(visibleProjects[nextIdx].id);
  };

  return (
    <section id="projects" className="scroll-mt-20 bg-white">
      {/* Part 1: Homes We've Built — Interactive Split Gallery Showcase */}
      <div className="bg-white border-b border-[#DCDCE0]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-22">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <RevealBlock yOffset={10} className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
                <AccentSquare />
                <span>Our Projects</span>
              </RevealBlock>
              <h2
                className="mt-3 font-display font-medium tracking-[-0.03em] leading-[1.1] text-[#1A1A1D]"
                style={{ fontSize: 'clamp(1.9rem, 3.3vw, 3rem)', textWrap: 'balance' }}
              >
                Homes We&apos;ve Built
              </h2>
            </div>

            <div className="w-full sm:w-auto">
              <div
                role="tablist"
                aria-label="Filter completed projects"
                className="grid grid-cols-2 sm:inline-flex items-stretch border border-[#DCDCE0] bg-white sm:divide-x divide-[#DCDCE0] w-full sm:w-auto"
              >
                {CATEGORIES.map((category, idx) => {
                  const active = selectedCategory === category;
                  const mobileBorders = [
                    idx % 2 === 0 ? 'border-r border-[#DCDCE0] sm:border-r-0' : '',
                    idx < 2 ? 'border-b border-[#DCDCE0] sm:border-b-0' : '',
                  ].join(' ');
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleCategoryChange(category)}
                      className={`min-h-[40px] sm:min-h-[42px] px-3 sm:px-4 text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${mobileBorders} ${
                        active
                          ? 'bg-[#141316] text-white'
                          : 'bg-white text-[#56565C] hover:bg-[#F5F5F7] hover:text-[#1A1A1D]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Master-Detail Gallery Frame */}
          <div
            data-testid="projects-gallery-showcase"
            className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 border border-[#DCDCE0] bg-white"
          >
            {/* Left Large Featured Architectural Photo */}
            <div className="lg:col-span-7 relative h-[350px] sm:h-[420px] lg:h-[520px] bg-[#141316] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#DCDCE0]">
              <CornerBrackets
                colorClass="border-white/55 z-20 pointer-events-none"
                offsetClass="inset-2.5 sm:inset-4"
                sizeClass="w-3 h-3 sm:w-3.5 sm:h-3.5"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Soft gradient scrim for legible bottom metadata overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-60 sm:h-48 bg-gradient-to-t from-[#141316]/95 via-[#141316]/65 to-transparent pointer-events-none z-10"
              />

              {/* Top-left counter tag */}
              <div className="absolute top-5 left-5 sm:top-6 sm:left-6 z-20 inline-flex items-center gap-2 bg-[#141316]/75 backdrop-blur-[4px] border border-white/15 px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase text-white tabular-nums">
                <AccentSquare />
                <span>
                  0{activeIndex + 1} / 0{visibleProjects.length} · {activeProject.category}
                </span>
              </div>

              {/* Bottom caption + Prev/Next Controls */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7 flex flex-row items-end justify-between gap-3 text-white">
                <div className="max-w-md min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.08em] text-white/80">
                    {activeProject.location}
                  </p>
                  <h3 className="mt-1 font-display font-medium text-lg sm:text-2xl tracking-[-0.02em] leading-snug text-white">
                    {activeProject.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/85 tabular-nums">
                    <span>{activeProject.areaSqFt.toLocaleString('en-IN')} sq. ft.</span>
                    <span className="w-1 h-1 bg-[#D43F17] inline-block" aria-hidden="true" />
                    <span>{activeProject.durationMonths} Months Delivery</span>
                  </div>
                </div>

                {visibleProjects.length > 1 && (
                  <div className="inline-flex items-stretch border border-white/25 bg-[#141316]/75 backdrop-blur-[4px] divide-x divide-white/25 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStepProject(-1)}
                      aria-label="Previous project"
                      className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-white hover:bg-[#D43F17] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepProject(1)}
                      aria-label="Next project"
                      className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-white hover:bg-[#D43F17] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Selectable Hairline Project Directory */}
            <div className="lg:col-span-5 flex flex-col bg-white divide-y divide-[#DCDCE0]">
              {visibleProjects.map((project, idx) => {
                const isActive = project.id === activeProject.id;
                return (
                  <div
                    key={project.id}
                    className={`w-full flex-1 flex flex-col justify-center px-5 sm:px-7 py-5 sm:py-6 transition-colors relative ${
                      isActive ? 'bg-[#FAFAFB]' : 'bg-white hover:bg-[#FAFAFB]'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[3px] bg-[#D43F17]"
                      />
                    )}

                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setFeaturedId(project.id)}
                      className="w-full text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D43F17]"
                    >
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span
                          className={`text-[11px] font-medium tracking-[0.06em] tabular-nums shrink-0 ${
                            isActive ? 'text-[#D43F17]' : 'text-[#8E8E95]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <h4
                            className={`font-display font-medium text-base sm:text-[17px] tracking-[-0.015em] leading-snug ${
                              isActive ? 'text-[#1A1A1D]' : 'text-[#45454A]'
                            }`}
                          >
                            {project.title}
                          </h4>
                          <span className="block text-xs text-[#6E6E73] mt-0.5 tabular-nums">
                            {project.location} · {project.areaSqFt.toLocaleString('en-IN')} sq. ft.
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 shrink-0 mt-1 transition-colors ${
                          isActive ? 'text-[#D43F17]' : 'text-[#9A9AA0]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 pl-[26px] text-[13px] sm:text-sm text-[#56565C] leading-relaxed">
                            {project.summary}
                          </p>
                          <div className="mt-3 pl-[26px]">
                            <button
                              type="button"
                              onClick={onStartProject}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#D43F17] hover:text-[#1A1A1D] transition-colors cursor-pointer"
                            >
                              <span>Request Similar Build</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: "From Your First Idea To Your Finished Space" — Spotlight Progression Rows (video 00:16 - 00:19) */}
      <div className="bg-white border-b border-[#DCDCE0]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-20 sm:pt-28 pb-12 sm:pb-16 text-center">
          <RevealBlock yOffset={10}>
            <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
              <AccentSquare />
              <span>Our Process</span>
            </div>
            <h2
              className="mt-3 font-display font-medium tracking-[-0.03em] leading-[1.12] text-[#1A1A1D] max-w-2xl mx-auto"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 3.1rem)', textWrap: 'balance' }}
            >
              From Your First Idea To Your Finished Space
            </h2>
          </RevealBlock>
        </div>

        <div className="border-t border-dashed border-[#C6C6CE]">
          {BUILD_PROCESS_STEPS.map((stage, idx) => (
            <ProcessSpotlightRow
              key={stage.step}
              step={stage.step}
              title={stage.title}
              description={stage.description}
              image={PROCESS_IMAGES[idx % PROCESS_IMAGES.length]}
              isActive={idx === activeProcessIdx}
              isPassed={idx < activeProcessIdx}
              onRegister={(el) => {
                processRefs.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>

      {/* Part 3: Split Hairline Accordion with Subtle Vermilion Micro-Dot Pattern (video 00:07 & 00:22 - 00:24) */}
      <div className="relative bg-white border-b border-[#DCDCE0] overflow-hidden">
        {/* Soft halftone vermilion micro-dot wave pattern fading from top to bottom */}
        <div
          aria-hidden="true"
          className="arch-dot-fade absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 px-4 sm:px-8 lg:px-10 py-14 sm:py-20 lg:border-r border-[#DCDCE0]">
            <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
              <AccentSquare />
              <span>Why Choose Briicks Properties</span>
            </div>
            <h2
              className="mt-4 font-display font-medium tracking-[-0.03em] leading-[1.1] text-[#1A1A1D]"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.85rem)', textWrap: 'balance' }}
            >
              Everything You Need To Know
            </h2>
            <p className="mt-4 text-[15px] text-[#56565C] leading-relaxed max-w-md">
              We pair experienced civil engineers with transparent project governance so homeowners
              and landowners enjoy predictable timelines, zero cost overruns, and lasting
              structural safety.
            </p>
            <BuiltexButton
              onClick={onStartProject}
              variant="dark-accent"
              className="mt-7 min-h-[46px] px-6 text-[13px]"
            >
              Schedule Site Visit
            </BuiltexButton>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#DCDCE0] border-t lg:border-t-0 border-[#DCDCE0] bg-white/85 backdrop-blur-[1px]">
            {WHY_CHOOSE_POINTS.map((point, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={point.title}
                  className={`relative ${isOpen ? 'border-t-2 border-t-[#D43F17] -mt-[1px]' : ''}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full px-4 sm:px-8 lg:px-10 py-6 sm:py-7 flex items-start justify-between gap-4 text-left cursor-pointer hover:bg-[#FAFAFC] transition-colors"
                  >
                    <div className="flex items-start gap-4 sm:gap-8">
                      <span className="text-xs font-medium text-[#7A7A80] tabular-nums mt-1 shrink-0">
                        [0{idx + 1}]
                      </span>
                      <span className="font-display font-medium text-base sm:text-lg text-[#1A1A1D] leading-snug">
                        {point.title}
                      </span>
                    </div>
                    <span className="text-[#1A1A1D] mt-1 shrink-0" aria-hidden="true">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-8 lg:px-10 pb-7 pl-[56px] sm:pl-[92px] lg:pl-[104px] pr-6 sm:pr-14 text-sm sm:text-[15px] text-[#56565C] leading-relaxed">
                          {point.description}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
