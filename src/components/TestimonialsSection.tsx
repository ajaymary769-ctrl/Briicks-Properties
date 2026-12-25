import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '../data/briicksData';
import { AccentSquare, ARCHITECTURAL_EASE, CornerBrackets } from './MotionPrimitives';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, total]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (index: number) => {
    setDirection(index >= activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const prevReview = TESTIMONIALS[(activeIndex - 1 + total) % total];
  const activeReview = TESTIMONIALS[activeIndex];
  const nextReview = TESTIMONIALS[(activeIndex + 1) % total];

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-[#141316] text-white overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-white/65">
            <AccentSquare />
            <span>Client Testimonials</span>
          </div>
          <h2
            className="mt-3 font-display font-medium tracking-[-0.025em] leading-[1.12] text-white"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
          >
            Why Clients Trust Briicks Properties
          </h2>
        </div>

        {/* YS Homes 3-Column Dark Centered Carousel with Corner Brackets & Overlaid Square Arrows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch relative">
          {/* Left Dimmed Card + Prev Button */}
          <div className="hidden lg:flex lg:col-span-4 relative items-stretch">
            <div className="w-full bg-[#1B1A1E] border border-white/5 p-8 flex flex-col justify-between opacity-35 select-none pointer-events-none">
              <p className="text-sm text-white/80 leading-relaxed line-clamp-5">
                {prevReview.quote}
              </p>
              <div className="pt-5 border-t border-white/10 mt-8">
                <span className="block font-display font-medium text-sm text-white">
                  {prevReview.name}
                </span>
                <span className="block text-xs text-white/55 mt-0.5">{prevReview.role}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client testimonial"
              className="absolute right-8 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white hover:bg-[#D43F17] text-[#141316] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Center Highlighted Active Card framed by Corner L-Brackets + Orange Bottom Bar */}
          <div className="lg:col-span-4 relative">
            <CornerBrackets
              colorClass="border-white/55"
              offsetClass="-inset-3 sm:-inset-3.5"
              sizeClass="w-3 h-3"
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.blockquote
                key={activeReview.id}
                initial={{ opacity: 0, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -20 }}
                transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                className="relative bg-[#262529] p-7 sm:p-9 min-h-[290px] sm:min-h-[340px] flex flex-col justify-between border-b-2 border-[#D43F17]"
              >
                <p className="text-[15px] sm:text-base text-white/95 leading-relaxed">
                  {activeReview.quote}
                </p>

                <footer className="mt-10 pt-5 border-t border-white/12 flex items-center justify-between gap-4">
                  <div>
                    <cite className="not-italic font-display font-medium text-base text-white block">
                      {activeReview.name}
                    </cite>
                    <span className="text-xs text-white/60 block mt-0.5">
                      {activeReview.role} · {activeReview.projectType}
                    </span>
                  </div>
                  <span className="text-[11px] text-white/45 tabular-nums shrink-0">
                    [0{activeIndex + 1}]
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Right Dimmed Card + Next Button */}
          <div className="hidden lg:flex lg:col-span-4 relative items-stretch">
            <div className="w-full bg-[#1B1A1E] border border-white/5 p-8 flex flex-col justify-between opacity-35 select-none pointer-events-none">
              <p className="text-sm text-white/80 leading-relaxed line-clamp-5">
                {nextReview.quote}
              </p>
              <div className="pt-5 border-t border-white/10 mt-8">
                <span className="block font-display font-medium text-sm text-white">
                  {nextReview.name}
                </span>
                <span className="block text-xs text-white/55 mt-0.5">{nextReview.role}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client testimonial"
              className="absolute left-8 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white hover:bg-[#D43F17] text-[#141316] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Prev/Next + Dash Pagination Indicators */}
        <div className="mt-10 sm:mt-12 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="lg:hidden w-9 h-9 bg-white text-[#141316] hover:bg-[#D43F17] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Select testimonial"
            className="flex items-center gap-1.5"
          >
            {TESTIMONIALS.map((client, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={client.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Testimonial from ${client.name}`}
                  onClick={() => handleSelect(index)}
                  className={`h-[2px] w-7 sm:w-8 transition-colors cursor-pointer ${
                    isActive ? 'bg-white' : 'bg-white/25 hover:bg-white/55'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="lg:hidden w-9 h-9 bg-white text-[#141316] hover:bg-[#D43F17] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
