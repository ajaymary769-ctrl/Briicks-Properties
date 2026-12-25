import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ABOUT_HIGHLIGHTS, HERO_MEDIA } from '../data/briicksData';
import { SafeImage } from './SafeImage';
import {
  AccentSquare,
  AnimatedCounter,
  ARCHITECTURAL_EASE,
  BuiltexButton,
  CornerBrackets,
  RevealBlock,
} from './MotionPrimitives';

interface AboutSectionProps {
  onExploreServices: () => void;
}

export function AboutSection({ onExploreServices }: AboutSectionProps) {
  const portalRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: portalRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  // Expanding center square photo -> full-bleed viewport showcase (video 00:00 -> 00:02)
  const frameWidth = useTransform(smooth, [0, 0.72], ['22vw', '100vw']);
  const frameHeight = useTransform(smooth, [0, 0.72], ['28vh', '100vh']);
  const photoScale = useTransform(smooth, [0, 1], [1.14, 1.0]);
  const interiorOpacity = useTransform(smooth, [0.42, 0.74], [0, 1]);
  const leftWordX = useTransform(smooth, [0, 0.52], ['0%', '-120%']);
  const rightWordX = useTransform(smooth, [0, 0.52], ['0%', '120%']);
  const wordOpacity = useTransform(smooth, [0, 0.44], [1, 0]);
  const eyebrowOpacity = useTransform(smooth, [0, 0.25], [1, 0]);
  const bracketsOpacity = useTransform(smooth, [0, 0.28], [1, 0]);
  const scrimOpacity = useTransform(smooth, [0.68, 1], [0, 0.42]);

  return (
    <section id="about" className="scroll-mt-20 bg-white overflow-x-clip">
      {/* Desktop Sticky Expanding Photo Portal (exact video 00:00 - 00:02 choreography) */}
      {!prefersReduced && (
        <div
          ref={portalRef}
          data-testid="about-expanding-portal"
          className="hidden md:block relative h-[225vh]"
        >
          <div className="sticky top-0 h-[100svh] w-full bg-white overflow-hidden flex items-center justify-center">
            {/* Eyebrow pinned near top center */}
            <motion.div
              style={{ opacity: eyebrowOpacity }}
              className="absolute top-24 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C] whitespace-nowrap"
            >
              <AccentSquare />
              <span>About Briicks Properties</span>
            </motion.div>

            {/* Left & Right flanking manifesto words */}
            <motion.div
              data-parallax-layer="portal-word-left"
              style={{ x: leftWordX, opacity: wordOpacity }}
              className="absolute left-[6vw] lg:left-[8vw] z-20 pointer-events-none select-none will-change-transform"
            >
              <h2
                className="font-display font-normal tracking-[-0.03em] text-[#1A1A1D] leading-none whitespace-nowrap"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.6rem)' }}
              >
                One Brick
              </h2>
            </motion.div>

            <motion.div
              data-parallax-layer="portal-word-right"
              style={{ x: rightWordX, opacity: wordOpacity }}
              className="absolute right-[6vw] lg:right-[8vw] z-20 pointer-events-none select-none will-change-transform"
            >
              <span
                className="font-display font-normal tracking-[-0.03em] text-[#1A1A1D] leading-none whitespace-nowrap block"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.6rem)' }}
              >
                At a Time
              </span>
            </motion.div>

            {/* Expanding Center Photo Frame */}
            <motion.div
              data-cursor="View"
              data-parallax-layer="portal-frame"
              style={{ width: frameWidth, height: frameHeight }}
              className="relative z-10 min-w-[200px] min-h-[200px] bg-[#141316] overflow-hidden will-change-[width,height]"
            >
              {/* Faint outer viewfinder brackets fade as photo fills viewport */}
              <motion.div
                style={{ opacity: bracketsOpacity }}
                className="absolute inset-0 z-20 pointer-events-none"
              >
                <CornerBrackets colorClass="border-white/60" offsetClass="inset-2" sizeClass="w-3 h-3" />
              </motion.div>

              {/* Layer 1: Architectural Villa */}
              <motion.div
                style={{ scale: photoScale }}
                className="absolute inset-0 will-change-transform"
              >
                <SafeImage
                  src={HERO_MEDIA.aboutVilla}
                  alt="Completed contemporary residential villa built by Briicks Properties"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>

              {/* Layer 2: Cross-fades into Turnkey Interior as frame goes full-bleed */}
              <motion.div
                style={{ opacity: interiorOpacity, scale: photoScale }}
                className="absolute inset-0 will-change-transform"
              >
                <SafeImage
                  src={HERO_MEDIA.turnkeyInterior}
                  alt="Luxury turnkey kitchen and living interior crafted by Briicks Properties"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>

              {/* Subtle cinematic scrim transitioning seamlessly into dark stats showcase */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: scrimOpacity }}
                className="absolute inset-0 bg-[#141316] pointer-events-none"
              />
            </motion.div>
          </div>
        </div>
      )}

      {/* Mobile / Reduced-Motion Clean Static Manifesto Layout */}
      <div className={prefersReduced ? 'block' : 'md:hidden'}>
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <RevealBlock yOffset={10} className="flex items-center justify-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
            <AccentSquare />
            <span>About Briicks Properties</span>
          </RevealBlock>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 items-center gap-8">
            <h2
              className="font-display font-normal tracking-[-0.03em] text-[#1A1A1D] leading-none text-center md:text-left"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              One Brick
            </h2>
            <div className="relative mx-auto w-[230px] aspect-[4/4.4] bg-[#F5F5F7]">
              <CornerBrackets colorClass="border-[#DCDCE0]" offsetClass="-inset-2.5" sizeClass="w-3 h-3" />
              <SafeImage
                src={HERO_MEDIA.aboutVilla}
                alt="Completed contemporary residential villa built by Briicks Properties"
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className="font-display font-normal tracking-[-0.03em] text-[#1A1A1D] leading-none text-center md:text-right block"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              At a Time
            </span>
          </div>
        </div>
      </div>

      {/* Compact Editorial Intro Header + Horizontal 3-Column Commitments Strip */}
      <div className="border-t border-[#DCDCE0] bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          {/* Top Compact Horizontal Header */}
          <div className="py-10 sm:py-12 border-b border-[#DCDCE0] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <RevealBlock className="max-w-xl">
              <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
                <AccentSquare />
                <span>Single Accountable Partner</span>
              </div>
              <h3 className="mt-3 font-display font-medium text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15] text-[#1A1A1D]">
                Constructing Dreams, One Brick at a Time
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#56565C] leading-relaxed">
                End-to-end residential and commercial construction in Chennai with zero cost overruns.
              </p>
            </RevealBlock>

            <div className="flex flex-wrap items-center gap-6 sm:gap-8 lg:pb-1">
              <div className="flex items-baseline gap-2.5 pr-6 sm:pr-8 border-r border-[#DCDCE0]">
                <div className="font-display font-medium text-3xl sm:text-4xl text-[#D43F17] tracking-[-0.03em] tabular-nums leading-none">
                  <AnimatedCounter target={15} suffix="+" />
                </div>
                <span className="text-[11px] uppercase tracking-[0.07em] text-[#56565C] leading-tight">
                  Years in
                  <br />
                  Chennai
                </span>
              </div>

              <BuiltexButton
                onClick={onExploreServices}
                variant="outline-light"
                className="min-h-[42px] px-5 py-2 text-[13px]"
              >
                Explore Services
              </BuiltexButton>
            </div>
          </div>

          {/* Sleek Compact 3-Column Hairline Commitments Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-b border-[#DCDCE0]">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const borderClasses = [
                idx < 5 ? 'border-b' : 'border-b-0',
                idx % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
                idx < 4 ? 'sm:border-b' : 'sm:border-b-0',
                idx % 3 !== 2 ? 'lg:border-r' : 'lg:border-r-0',
                idx < 3 ? 'lg:border-b' : 'lg:border-b-0',
              ].join(' ');

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.34, delay: 0.03 * idx, ease: ARCHITECTURAL_EASE }}
                  className={`group flex items-start gap-4 px-0 sm:px-6 lg:px-7 py-5 sm:py-6 border-[#DCDCE0] hover:bg-[#FAFAFB] transition-colors ${borderClasses}`}
                >
                  <span className="mt-0.5 text-[11px] font-medium tracking-[0.06em] text-[#D43F17] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display font-medium text-[15px] text-[#1A1A1D] tracking-[-0.01em] leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-[13px] text-[#6E6E73] leading-snug">{item.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
