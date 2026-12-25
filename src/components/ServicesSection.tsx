import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/briicksData';
import { SafeImage } from './SafeImage';
import {
  AccentSquare,
  ARCHITECTURAL_EASE,
  ParallaxImage,
  ParallaxOffset,
  RevealBlock,
} from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
  onInspectService: (service: ServiceItem) => void;
}

const FILTER_GROUPS = [
  { id: 'all', label: 'All Services' },
  { id: 'build', label: 'Construction & Turnkey' },
  { id: 'planning', label: 'Planning & Interiors' },
  { id: 'partnerships', label: 'Joint Venture' },
] as const;

type FilterGroup = (typeof FILTER_GROUPS)[number]['id'];

export function ServicesSection({
  onSelectServiceForQuote,
  onInspectService,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');

  const filteredServices = SERVICES.filter((service) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'build') {
      return ['new-constructions', 'turnkey-house-construction', 'building-renovations'].includes(
        service.id
      );
    }
    if (activeFilter === 'planning') {
      return ['interior-design-works', 'structural-planning', 'architectural-planning'].includes(
        service.id
      );
    }
    return service.id === 'joint-venture';
  });

  return (
    <section id="services" className="scroll-mt-20 bg-white border-b border-[#DCDCE0]">
      {/* Centered Editorial Heading (matching yshomes.in dashed editorial section) */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-20 sm:pt-28 pb-10 sm:pb-14">
        <RevealBlock yOffset={10} className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
            <AccentSquare />
            <span>Our Services</span>
          </div>
          <h2
            className="mt-4 font-display font-medium tracking-[-0.03em] leading-[1.12] text-[#1A1A1D]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.25rem)', textWrap: 'balance' }}
          >
            Delivering Comprehensive &amp; Innovative Construction
          </h2>
        </RevealBlock>

        {/* Sharp Hairline Filter Bar (2x2 on mobile, single row on desktop) */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter construction services"
            className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-stretch border-t border-l border-[#DCDCE0] sm:border border-[#DCDCE0] bg-white sm:divide-x divide-[#DCDCE0]"
          >
            {FILTER_GROUPS.map((group) => {
              const isSelected = activeFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(group.id)}
                  className={`min-h-[44px] sm:min-h-[42px] px-3 sm:px-5 border-r border-b sm:border-r-0 sm:border-b-0 border-[#DCDCE0] text-xs sm:text-[13px] font-medium transition-colors text-center cursor-pointer ${
                    isSelected
                      ? 'bg-[#141316] text-white'
                      : 'bg-white text-[#56565C] hover:bg-[#F5F5F7] hover:text-[#1A1A1D]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dashed-Divider Editorial Rows ([01] | Service + Thumbnail) */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
          className="border-t border-dashed border-[#C6C6CE]"
        >
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group border-b border-dashed border-[#C6C6CE] last:border-b-0 hover:bg-[#FAFAFC] transition-colors"
            >
              <div className="max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-12">
                {/* Left Index Cell */}
                <div className="md:col-span-5 px-4 sm:px-8 py-6 md:py-12 md:border-r md:border-dashed border-[#C6C6CE] flex md:flex-col items-center md:items-start justify-between md:justify-start gap-4">
                  <ParallaxOffset offsetY={[14, -14]} parallaxName={`service-index-${service.number}`}>
                    <span
                      className="block font-display font-normal tracking-[-0.03em] text-[#1A1A1D] tabular-nums leading-none"
                      style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)' }}
                    >
                      [{service.number}]
                    </span>
                  </ParallaxOffset>
                  <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6E6E73] md:mt-3">
                    {service.category}
                  </span>
                </div>

                {/* Right Content + Thumbnail Cell */}
                <div className="md:col-span-7 px-4 sm:px-8 lg:px-12 pb-8 md:py-12 relative">
                  <div className="flex items-start justify-between gap-4">
                    <div className="max-w-xl">
                      <h3 className="font-display font-medium text-2xl sm:text-[26px] tracking-[-0.02em] text-[#1A1A1D] leading-tight">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#56565C] leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>
                    <AccentSquare className="mt-2 hidden sm:inline-block" />
                  </div>

                  {/* Landscape Editorial Thumbnail with inner scroll parallax */}
                  <div
                    data-cursor="View"
                    onClick={() => onInspectService(service)}
                    className="builtex-shine-frame mt-6 w-full sm:w-[320px] lg:w-[360px] h-[190px] sm:h-[205px] bg-[#141316] overflow-hidden cursor-pointer"
                  >
                    <ParallaxImage
                      shiftPercent={8}
                      scaleFrom={1.03}
                      scaleTo={1.0}
                      parallaxName={`service-img-${service.number}`}
                      className="w-full h-full"
                    >
                      <SafeImage
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </ParallaxImage>
                  </div>

                  {/* Sharp Inline Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onInspectService(service)}
                      className="min-h-[40px] inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#1A1A1D] hover:text-[#D43F17] transition-colors cursor-pointer underline underline-offset-4 decoration-[#DCDCE0] hover:decoration-[#D43F17]"
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Scope Details</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(service.title)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#D43F17] hover:text-[#141316] transition-colors cursor-pointer"
                    >
                      <span>Request Quote</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
