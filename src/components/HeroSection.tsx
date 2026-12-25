import { useRef } from 'react';
import { ArrowRight, PhoneCall, Play } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { BRAND_INFO, HERO_MEDIA } from '../data/briicksData';
import { SafeImage } from './SafeImage';
import {
  AccentSquare,
  ARCHITECTURAL_EASE,
  BuiltexSplitHeading,
} from './MotionPrimitives';

interface HeroSectionProps {
  onRequestQuote: () => void;
  onOpenWalkthrough: () => void;
}

const HERO_ALT =
  'Briicks Properties civil engineers and architects reviewing structural blueprints on site';

const DISCIPLINE_LINKS = [
  { label: 'NEW CONSTRUCTIONS', href: '#services' },
  { label: 'TURNKEY HOUSE', href: '#services' },
  { label: 'INTERIOR DESIGN', href: '#services' },
  { label: 'PLANNING & STRUCTURAL', href: '#services' },
  { label: 'JOINT VENTURE', href: '#services' },
];

export function HeroSection({ onRequestQuote, onOpenWalkthrough }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: mediaProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  });
  const smoothMediaProgress = useSpring(mediaProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroProgress = useSpring(heroProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.25,
  });

  const bgY = useTransform(smoothMediaProgress, [0, 1], ['-12%', '12%']);
  const bgScale = useTransform(smoothMediaProgress, [0, 1], [1.1, 1.0]);
  const headlineY = useTransform(smoothHeroProgress, [0, 1], [0, -28]);
  const headlineOpacity = useTransform(smoothHeroProgress, [0, 0.72], [1, 0.72]);

  return (
    <section ref={heroRef} id="top" className="bg-white text-[#1A1A1D] pt-[68px] sm:pt-[76px]">
      {/* Upper Editorial White Hero Frame (matching yshomes.in layout) */}
      <motion.div
        data-parallax-layer="hero-headline"
        style={prefersReduced ? undefined : { y: headlineY, opacity: headlineOpacity }}
        className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12 lg:pt-14 pb-6 sm:pb-8 will-change-transform"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
          className="flex items-center gap-2.5 text-[11px] sm:text-xs font-medium tracking-[0.09em] uppercase text-[#56565C]"
        >
          <AccentSquare />
          <span>Quality · Reliability · Excellence Guaranteed</span>
        </motion.div>

        <div className="mt-4 sm:mt-5">
          <BuiltexSplitHeading
            as="h1"
            immediate
            delay={0.04}
            segments={[
              { text: 'Constructing Your Future', className: 'text-[#1A1A1D]' },
            ]}
            className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-[#1A1A1D]"
            style={{ fontSize: 'clamp(2.1rem, 4.9vw, 4.25rem)' }}
          />
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.14, ease: ARCHITECTURAL_EASE }}
            className="font-display font-normal tracking-[-0.03em] leading-[1.08] text-[#78787F]"
            style={{ fontSize: 'clamp(2.1rem, 4.9vw, 4.25rem)' }}
          >
            With Care
          </motion.p>
        </div>
      </motion.div>

      {/* Crisp Hairline Rule + Bracketed Disciplines & Start Project Action Row */}
      <div className="border-t border-[#DCDCE0]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col md:flex-row md:items-start justify-between gap-5">
          {/* Left: Bracketed Service Links */}
          <ul className="space-y-1.5 sm:space-y-2">
            {DISCIPLINE_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="inline-flex items-center text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[#45454A] hover:text-[#D43F17] transition-colors py-0.5"
                >
                  <span className="text-[#8E8E95] mr-1">[</span>
                  <span>{item.label}</span>
                  <span className="text-[#8E8E95] ml-1">]</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Start Your Project Square Arrow + Walkthrough Trigger */}
          <div className="flex flex-col sm:items-end gap-3.5 md:pt-1">
            <button
              type="button"
              onClick={onRequestQuote}
              className="group inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase text-[#1A1A1D] hover:text-[#D43F17] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Start Your Project</span>
              <span className="inline-flex items-center justify-center w-8 h-8 bg-[#F0F0F2] group-hover:bg-[#D43F17] text-[#1A1A1D] group-hover:text-white border border-[#DCDCE0] group-hover:border-[#D43F17] transition-colors">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              data-cursor="Play"
              onClick={onOpenWalkthrough}
              className="group inline-flex items-center gap-2 text-xs font-medium text-[#56565C] hover:text-[#D43F17] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#D43F17]" aria-hidden="true" />
              <span className="underline underline-offset-4 decoration-[#DCDCE0] group-hover:decoration-[#D43F17]">
                Explore 4-Stage Build Process
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Bleed Single Architectural Hero Image with Smooth Scroll Parallax */}
      <div
        ref={mediaRef}
        className="relative w-full h-[360px] sm:h-[460px] lg:h-[580px] overflow-hidden bg-[#141316]"
      >
        <motion.div
          data-parallax-layer="hero-image"
          style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
          className="absolute -inset-y-[16%] inset-x-0 will-change-transform"
        >
          <SafeImage
            src={HERO_MEDIA.background}
            alt={HERO_ALT}
            className="w-full h-full object-cover object-[center_22%]"
          />
        </motion.div>
      </div>

      {/* Hairline-Divided Trust & Pricing Grid Strip beneath Hero Photo */}
      <div className="border-b border-[#DCDCE0] bg-white">
        <div className="max-w-[1380px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DCDCE0]">
          <div className="px-4 sm:px-6 py-4 sm:py-5 border-r border-[#DCDCE0] lg:border-r-0">
            <span className="block font-display font-medium text-lg sm:text-xl text-[#1A1A1D] tabular-nums">
              15+ Years
            </span>
            <span className="block text-[11px] uppercase tracking-[0.07em] text-[#6E6E73] mt-0.5">
              Excellence
            </span>
          </div>
          <div className="px-4 sm:px-6 py-4 sm:py-5">
            <span className="block font-display font-medium text-lg sm:text-xl text-[#1A1A1D] tabular-nums">
              70+ Projects
            </span>
            <span className="block text-[11px] uppercase tracking-[0.07em] text-[#6E6E73] mt-0.5">
              Delivered in Chennai
            </span>
          </div>
          <div className="px-4 sm:px-6 py-4 sm:py-5 border-r border-[#DCDCE0] lg:border-r-0">
            <span className="block font-display font-medium text-lg sm:text-xl text-[#D43F17] tabular-nums">
              ₹2,350 / sq.ft
            </span>
            <span className="block text-[11px] uppercase tracking-[0.07em] text-[#6E6E73] mt-0.5">
              Starting Turnkey Rate
            </span>
          </div>
          <a
            href={BRAND_INFO.phoneHref}
            className="px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-2 hover:bg-[#F5F5F7] transition-colors group"
          >
            <div className="min-w-0">
              <span className="block font-display font-medium text-base sm:text-lg text-[#1A1A1D] group-hover:text-[#D43F17] transition-colors tabular-nums truncate">
                {BRAND_INFO.phoneDisplay}
              </span>
              <span className="block text-[11px] uppercase tracking-[0.07em] text-[#6E6E73] mt-0.5">
                Direct Engineering Desk
              </span>
            </div>
            <PhoneCall className="w-4 h-4 text-[#D43F17] shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
