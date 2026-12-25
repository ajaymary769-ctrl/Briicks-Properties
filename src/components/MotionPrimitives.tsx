import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { ChevronRight } from 'lucide-react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { computeOverscanScale } from '../utils/parallax';
import { splitHeadingSegments, type HeadingSegment } from '../utils/textSplit';

export const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#D43F17] origin-left z-50 pointer-events-none"
    />
  );
}

/**
 * Tiny sharp square architectural eyebrow marker in Briicks accent color.
 */
export function AccentSquare({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-[6px] h-[6px] bg-[#D43F17] shrink-0 ${className}`}
    />
  );
}

/**
 * Four crisp corner viewfinder L-brackets framing featured cards and photos.
 */
export function CornerBrackets({
  colorClass = 'border-white/55',
  offsetClass = '-inset-2.5 sm:-inset-3',
  sizeClass = 'w-2.5 h-2.5',
}: {
  colorClass?: string;
  offsetClass?: string;
  sizeClass?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${offsetClass}`}>
      <span className={`absolute top-0 left-0 ${sizeClass} border-t border-l ${colorClass}`} />
      <span className={`absolute top-0 right-0 ${sizeClass} border-t border-r ${colorClass}`} />
      <span className={`absolute bottom-0 left-0 ${sizeClass} border-b border-l ${colorClass}`} />
      <span className={`absolute bottom-0 right-0 ${sizeClass} border-b border-r ${colorClass}`} />
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  yOffset = 14,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.46, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BuiltexSplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  segments: HeadingSegment[];
  className?: string;
  style?: CSSProperties;
  immediate?: boolean;
  delay?: number;
}

export function BuiltexSplitHeading({
  as = 'h2',
  segments,
  className = '',
  style,
  immediate = false,
  delay = 0,
}: BuiltexSplitHeadingProps) {
  const prefersReduced = useReducedMotion();
  const fullText = useMemo(() => segments.map((s) => s.text).join(''), [segments]);
  const tokens = useMemo(() => splitHeadingSegments(segments), [segments]);

  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className} style={style}>
        {segments.map((seg, i) => (
          <span key={i} className={seg.className}>
            {seg.text}
          </span>
        ))}
      </Tag>
    );
  }

  let charCounter = 0;

  const content = (
    <span aria-hidden="true">
      {tokens.map((token, wIdx) => (
        <span key={wIdx}>
          <span className={`inline-block whitespace-nowrap ${token.className ?? ''}`}>
            {token.chars.map((ch, cIdx) => {
              const idx = charCounter++;
              const charDelay = delay + Math.min(idx * 0.011, 0.34);
              return (
                <motion.span
                  key={cIdx}
                  initial={{ opacity: 0, y: 10 }}
                  {...(immediate
                    ? { animate: { opacity: 1, y: 0 } }
                    : {
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { once: true, amount: 'some' },
                      })}
                  transition={{
                    duration: 0.38,
                    delay: charDelay,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className="inline-block will-change-transform"
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {token.hasTrailingSpace ? ' ' : null}
        </span>
      ))}
    </span>
  );

  return (
    <Tag aria-label={fullText} className={className} style={style}>
      {content}
    </Tag>
  );
}

interface BuiltexImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  withShine?: boolean;
  dataCursor?: string;
}

export function BuiltexImageReveal({
  children,
  className = '',
  delay = 0,
  withShine = true,
  dataCursor,
}: BuiltexImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div
        data-cursor={dataCursor}
        className={`${withShine ? 'builtex-shine-frame ' : ''}${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div data-cursor={dataCursor} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ x: '-100%' }}
        whileInView={{ x: '0%' }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
        className={`w-full h-full overflow-hidden will-change-transform ${
          withShine ? 'builtex-shine-frame' : ''
        }`}
      >
        <motion.div
          initial={{ x: '100%' }}
          whileInView={{ x: '0%' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
          className="w-full h-full will-change-transform"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

type BuiltexButtonVariant =
  | 'accent-dark'
  | 'accent-light'
  | 'dark-accent'
  | 'white-solid'
  | 'outline-dark'
  | 'outline-light';

interface BuiltexButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: BuiltexButtonVariant;
  className?: string;
  showArrow?: boolean;
  disabled?: boolean;
}

/**
 * Sharp rectangular architectural button with horizontal wipe fill & chevron slide.
 */
export function BuiltexButton({
  children,
  onClick,
  type = 'button',
  variant = 'accent-dark',
  className = '',
  showArrow = true,
  disabled = false,
}: BuiltexButtonProps) {
  const variantClasses =
    variant === 'accent-light'
      ? 'bg-[#D43F17] text-white hover:text-[#141316] focus-visible:text-[#141316]'
      : variant === 'dark-accent'
      ? 'bg-[#141316] text-white'
      : variant === 'white-solid'
      ? 'bg-white text-[#141316] hover:text-white focus-visible:text-white'
      : variant === 'outline-dark'
      ? 'bg-transparent text-white border border-white/25 hover:border-[#D43F17]'
      : variant === 'outline-light'
      ? 'bg-white text-[#1A1A1D] border border-[#DCDCE0] hover:text-white hover:border-[#141316]'
      : 'bg-[#D43F17] text-white';

  const hoverBg =
    variant === 'accent-light'
      ? '#FFFFFF'
      : variant === 'dark-accent'
      ? '#D43F17'
      : variant === 'white-solid'
      ? '#D43F17'
      : variant === 'outline-dark'
      ? '#D43F17'
      : variant === 'outline-light'
      ? '#141316'
      : '#141316';

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.99 }}
      onClick={onClick}
      style={{ '--btn-hover-bg': hoverBg } as CSSProperties}
      className={`builtex-btn inline-flex items-center justify-center gap-2.5 font-medium rounded-none transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D43F17] ${variantClasses} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5">
        <span className="inline-flex items-center gap-2">{children}</span>
        {showArrow && (
          <ChevronRight className="w-3.5 h-3.5 builtex-btn-arrow shrink-0" aria-hidden="true" />
        )}
      </span>
    </motion.button>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  target,
  suffix = '',
  durationMs = 850,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced || !isInView || hasAnimatedRef.current) {
      setDisplayValue(target);
      return;
    }

    hasAnimatedRef.current = true;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    setDisplayValue(0);
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReduced, target, durationMs]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

interface AnimatedINRProps {
  value: number;
  formatter: (n: number) => string;
}

export function AnimatedINR({ value, formatter }: AnimatedINRProps) {
  const prefersReduced = useReducedMotion();
  const [displayed, setDisplayed] = useState<number>(value);
  const prevRef = useRef<number>(value);

  useEffect(() => {
    if (prefersReduced || prevRef.current === value) {
      prevRef.current = value;
      setDisplayed(value);
      return;
    }

    const from = prevRef.current;
    const to = value;
    prevRef.current = value;
    const start = performance.now();
    const duration = 260;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayed(Math.round(from + (to - from) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplayed(to);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, prefersReduced]);

  return <>{formatter(displayed)}</>;
}

interface ParallaxImageProps {
  children: ReactNode;
  className?: string;
  shiftPercent?: number;
  scaleFrom?: number;
  scaleTo?: number;
  parallaxName?: string;
}

/**
 * Silky scroll-linked vertical parallax frame matching yshomes.in's hero & showcase imagery.
 * Overscans the inner layer safely so edges never reveal empty gaps during scroll travel.
 */
export function ParallaxImage({
  children,
  className = '',
  shiftPercent = 9,
  scaleFrom = 1.02,
  scaleTo = 1.02,
  parallaxName,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });

  const safeShift = Math.max(0, Math.min(16, Math.abs(shiftPercent)));
  const overscanPct = Math.ceil(safeShift * 1.35) + 2;
  const y = useTransform(smoothProgress, [0, 1], [`-${safeShift}%`, `${safeShift}%`]);
  const scale = useTransform(
    smoothProgress,
    [0, 1],
    [
      computeOverscanScale(0, scaleFrom),
      computeOverscanScale(0, scaleTo),
    ]
  );

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        data-parallax-layer={parallaxName}
        style={
          prefersReduced
            ? undefined
            : {
                y,
                scale,
                top: `-${overscanPct}%`,
                bottom: `-${overscanPct}%`,
              }
        }
        className={`absolute inset-x-0 will-change-transform ${
          prefersReduced ? 'inset-y-0' : ''
        }`}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxOffsetProps {
  children: ReactNode;
  className?: string;
  offsetY?: [number, number];
  offsetX?: [number, number];
  parallaxName?: string;
}

/**
 * Scroll-linked spatial drift layer for editorial typography, indices, and floating cards.
 */
export function ParallaxOffset({
  children,
  className = '',
  offsetY = [24, -24],
  offsetX,
  parallaxName,
}: ParallaxOffsetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.32,
  });

  const y = useTransform(smoothProgress, [0, 1], offsetY);
  const x = useTransform(smoothProgress, [0, 1], offsetX ?? [0, 0]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        data-parallax-layer={parallaxName}
        style={
          prefersReduced
            ? undefined
            : offsetX
            ? { x, y }
            : { y }
        }
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
