import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { HERO_MEDIA, STATS } from '../data/briicksData';
import { SafeImage } from './SafeImage';
import {
  AccentSquare,
  CornerBrackets,
} from './MotionPrimitives';

const BACKDROP_IMAGES = [
  HERO_MEDIA.aboutVilla,
  HERO_MEDIA.turnkeyInterior,
  HERO_MEDIA.structuralSite,
  HERO_MEDIA.commercialHub,
];

export function StatsCounterSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.34,
  });

  // Track active card cleanly as user scrolls through the pinned track
  useEffect(() => {
    if (prefersReduced) return;
    return scrollYProgress.on('change', (v) => {
      const idx = Math.min(
        STATS.length - 1,
        Math.max(0, Math.round(v * (STATS.length - 1)))
      );
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    });
  }, [scrollYProgress, prefersReduced]);

  // Move the centered vertical card column smoothly across the viewport
  const stackY = useTransform(smooth, [0, 1], ['22%', '-62%']);
  const bgScale = useTransform(smooth, [0, 1], [1.08, 1.0]);

  return (
    <section
      id="stats"
      data-testid="stats-counter-section"
      className="relative scroll-mt-20 bg-[#141316] text-white overflow-x-clip"
    >
      {/* Desktop Pinned Stacking Spotlight Showcase (exact video 00:03 - 00:06 choreography) */}
      {!prefersReduced && (
        <div ref={trackRef} className="hidden md:block relative h-[280vh]">
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#141316]">
            {/* Cross-fading full-bleed architectural backdrops */}
            {BACKDROP_IMAGES.map((src, idx) => (
              <motion.div
                key={src}
                aria-hidden="true"
                initial={false}
                animate={{ opacity: activeIndex === idx ? 0.42 : 0 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
                style={{ scale: bgScale }}
                className="absolute inset-0 will-change-[opacity,transform]"
              >
                <SafeImage
                  src={src}
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            ))}

            {/* Deep dark atmospheric gradient scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#141316]/72 via-[#141316]/52 to-[#141316]/80 pointer-events-none"
            />

            {/* Top-left subtle index indicator clear of the centered card stack */}
            <div className="absolute top-24 left-6 lg:left-10 z-20 flex items-center gap-2.5 text-[11px] font-medium tracking-[0.1em] uppercase text-white/75 pointer-events-none">
              <AccentSquare />
              <span className="tabular-nums">
                Proven Track Record · 0{activeIndex + 1} / 0{STATS.length}
              </span>
            </div>

            {/* Centered vertical stack of white corner-bracketed cards sliding past viewport center */}
            <div className="relative z-10 h-full flex items-start justify-center pt-[24vh]">
              <motion.div
                data-parallax-layer="stats-card-stack"
                style={{ y: stackY }}
                className="w-full max-w-[460px] lg:max-w-[500px] px-4 flex flex-col gap-10 will-change-transform"
              >
                {STATS.map((stat, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.div
                      key={stat.id}
                      data-testid={`stat-card-${stat.id}`}
                      animate={{
                        opacity: isActive ? 1 : 0.36,
                        scale: isActive ? 1 : 0.94,
                      }}
                      transition={{ duration: 0.38, ease: 'easeOut' }}
                      className="relative"
                    >
                      <CornerBrackets
                        colorClass={isActive ? 'border-white/75' : 'border-white/25'}
                        offsetClass="-inset-3"
                        sizeClass="w-3 h-3"
                      />
                      <div className="bg-white text-[#1A1A1D] p-8 sm:p-10 min-h-[260px] flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-display font-medium text-2xl sm:text-[28px] tracking-[-0.02em] text-[#1A1A1D] leading-tight">
                              {stat.label}
                            </h3>
                            <AccentSquare className="mt-2.5" />
                          </div>
                          <p className="mt-3 text-sm text-[#56565C] leading-relaxed">
                            {stat.detail}
                          </p>
                        </div>

                        <div className="mt-10 pt-5 border-t border-[#DCDCE0] text-right">
                          <div className="font-display font-normal text-5xl tracking-[-0.03em] text-[#1A1A1D] tabular-nums leading-none">
                            {stat.target}
                            <span className="text-[#D43F17]">{stat.suffix}</span>
                          </div>
                          <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E6E73] mt-2">
                            Verified Chennai Milestone
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile / Reduced-Motion Clean Card Grid */}
      <div className={prefersReduced ? 'block py-16 sm:py-24' : 'md:hidden py-16 sm:py-20'}>
        <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-white/75">
              <AccentSquare />
              <span>Proven Track Record</span>
            </div>
            <h2 className="mt-3 font-display font-medium text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15] text-white">
              Delivered Across Chennai With Measurable Precision
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {STATS.map((stat) => (
              <div key={stat.id} className="relative">
                <CornerBrackets colorClass="border-white/45" offsetClass="-inset-2" sizeClass="w-2.5 h-2.5" />
                <div className="bg-white text-[#1A1A1D] p-6 flex flex-col justify-between min-h-[180px]">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display font-medium text-xl text-[#1A1A1D]">{stat.label}</h3>
                    <AccentSquare className="mt-1.5" />
                  </div>
                  <p className="mt-2 text-xs text-[#56565C] leading-relaxed">{stat.detail}</p>
                  <div className="mt-6 pt-4 border-t border-[#DCDCE0] text-right">
                    <span className="font-display text-4xl text-[#1A1A1D] tabular-nums">
                      {stat.target}
                      <span className="text-[#D43F17]">{stat.suffix}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
