import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { HERO_MEDIA } from '../data/briicksData';
import { SafeImage } from './SafeImage';
import { AccentSquare, BuiltexButton, RevealBlock } from './MotionPrimitives';

interface ArchitecturalSpotlightSectionProps {
  onExplorePackages: () => void;
}

/**
 * Exact scroll choreography from video frames 00:08 - 00:13:
 * - Architectural dotted vertical grid intro band
 * - Full-bleed villa photograph pinned at 100% width
 * - Smooth scroll-driven obsidian panel sliding in from the right (38% width)
 *   revealing Briicks' engineering philosophy and action CTA
 */
export function ArchitecturalSpotlightSection({
  onExplorePackages,
}: ArchitecturalSpotlightSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 155,
    damping: 30,
    mass: 0.34,
  });

  // Panel enters from the right starting at 18% scroll progress and settles cleanly by 78%
  const panelX = useTransform(smooth, [0.16, 0.78], ['100%', '0%']);
  const photoX = useTransform(smooth, [0.16, 0.78], ['0%', '-12%']);
  const photoScale = useTransform(smooth, [0, 1], [1.08, 1.0]);
  const contentOpacity = useTransform(smooth, [0.46, 0.8], [0, 1]);
  const contentY = useTransform(smooth, [0.46, 0.8], [26, 0]);

  return (
    <section
      aria-label="Architectural engineering approach"
      className="bg-white overflow-x-clip border-t border-[#DCDCE0]"
    >
      {/* Dotted Vertical Architectural Blueprint Header Band (video 00:08 - 00:09) */}
      <div className="relative bg-[#FAFAFC] border-b border-[#DCDCE0] overflow-hidden">
        <div
          aria-hidden="true"
          className="arch-grid-guides absolute inset-0 pointer-events-none opacity-85"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-32 text-center">
          <RevealBlock yOffset={12}>
            <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
              <AccentSquare />
              <span>Engineering Excellence</span>
            </div>
            <h2
              className="mt-4 font-display font-medium tracking-[-0.03em] leading-[1.1] text-[#1A1A1D] max-w-3xl mx-auto"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.35rem)', textWrap: 'balance' }}
            >
              We Build Homes That Start With Architectural Thinking
            </h2>
          </RevealBlock>
        </div>
      </div>

      {/* Desktop Pinned Full-Bleed Photo -> Obsidian Right Split Reveal (video 00:10 - 00:13) */}
      {!prefersReduced && (
        <div ref={trackRef} className="hidden lg:block relative h-[195vh] bg-[#141316]">
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#141316]">
            {/* Full-bleed hero architectural villa photograph shifting gently left */}
            <motion.div
              data-parallax-layer="spotlight-photo"
              style={{ x: photoX, scale: photoScale }}
              className="absolute inset-0 will-change-transform"
            >
              <SafeImage
                src={HERO_MEDIA.aboutVilla}
                alt="Architectural villa engineered by Briicks Properties with natural cross-ventilation"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            {/* Sliding Obsidian Narrative Panel */}
            <motion.div
              data-parallax-layer="spotlight-panel"
              style={{ x: panelX }}
              className="absolute top-0 right-0 bottom-0 w-[38%] min-w-[400px] bg-[#141316] text-white border-l border-white/10 flex flex-col justify-center px-12 xl:px-16 will-change-transform z-10"
            >
              <motion.div style={{ opacity: contentOpacity, y: contentY }} className="space-y-6">
                <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-white/65">
                  <AccentSquare />
                  <span>Briicks Design-Build Method</span>
                </div>

                <h3
                  className="font-display font-medium tracking-[-0.025em] leading-[1.12] text-white"
                  style={{ fontSize: 'clamp(1.85rem, 2.6vw, 2.45rem)' }}
                >
                  Planned Around How You Live
                </h3>

                <p className="text-sm xl:text-[15px] text-white/75 leading-relaxed">
                  Architectural thinking drives every Briicks Properties project from soil testing
                  and foundation sizing to natural daylighting, Vaastu flow, and coastal-grade
                  concrete durability.
                </p>

                <p className="text-sm text-white/65 leading-relaxed">
                  Every decision connects your living spaces, ventilation, privacy, and long-term
                  structural safety—locked transparently from ₹2,350/sq.ft.
                </p>

                <div className="pt-2">
                  <BuiltexButton
                    onClick={onExplorePackages}
                    variant="outline-dark"
                    className="min-h-[48px] px-6 text-[13px]"
                  >
                    Explore Construction Packages
                  </BuiltexButton>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Mobile / Tablet / Reduced-Motion Clean Split */}
      <div className={prefersReduced ? 'grid grid-cols-1 lg:grid-cols-12 bg-[#141316] text-white' : 'lg:hidden bg-[#141316] text-white'}>
        <div className="lg:col-span-7 h-[300px] sm:h-[400px] overflow-hidden">
          <SafeImage
            src={HERO_MEDIA.aboutVilla}
            alt="Architectural villa engineered by Briicks Properties"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 px-5 sm:px-8 py-12 space-y-5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-white/65">
            <AccentSquare />
            <span>Briicks Design-Build Method</span>
          </div>
          <h3 className="font-display font-medium text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15]">
            Planned Around How You Live
          </h3>
          <p className="text-sm text-white/75 leading-relaxed">
            Architectural thinking drives every Briicks Properties project from soil testing and
            structural sizing to natural daylighting, Vaastu flow, and coastal-grade durability.
          </p>
          <div className="pt-2">
            <BuiltexButton
              onClick={onExplorePackages}
              variant="outline-dark"
              className="w-full sm:w-auto min-h-[46px] px-6 text-[13px]"
            >
              Explore Construction Packages
            </BuiltexButton>
          </div>
        </div>
      </div>
    </section>
  );
}
