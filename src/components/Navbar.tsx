import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronRight, Menu, PhoneCall, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_INFO, SERVICES, type ServiceItem } from '../data/briicksData';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

interface NavbarProps {
  activeView: 'home' | 'packages' | 'contact';
  onOpenContact: () => void;
  onOpenPackages: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectService?: (service: ServiceItem) => void;
}

const LEFT_SERVICE_IDS = [
  'new-constructions',
  'turnkey-house-construction',
  'interior-design-works',
  'building-renovations',
];

const RIGHT_SERVICE_IDS = [
  'structural-planning',
  'architectural-planning',
  'joint-venture',
];

const NAV_LINKS_BEFORE = [
  { label: 'Home', id: 'top' },
  { label: 'About', id: 'about' },
];

function DropdownTriangle({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center w-[20px] h-[20px] border transition-colors shrink-0 ${
        open
          ? 'border-[#1A1A1D]/35 bg-[#F5F5F7]'
          : 'border-[#DCDCE0] bg-white group-hover:border-[#1A1A1D]/35'
      }`}
    >
      <svg
        width="7"
        height="5"
        viewBox="0 0 7 5"
        fill="none"
        className={`transition-transform duration-200 ${open ? 'rotate-0' : 'rotate-180'}`}
      >
        <path d="M3.5 0L7 5H0L3.5 0Z" fill="#1A1A1D" />
      </svg>
    </span>
  );
}

export function Navbar({
  activeView,
  onOpenContact,
  onOpenPackages,
  onNavigateSection,
  onSelectService,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const leftServices = LEFT_SERVICE_IDS.map((id) => SERVICES.find((s) => s.id === id)).filter(
    (s): s is ServiceItem => Boolean(s)
  );
  const rightServices = RIGHT_SERVICE_IDS.map((id) => SERVICES.find((s) => s.id === id)).filter(
    (s): s is ServiceItem => Boolean(s)
  );

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [servicesOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleDropdownEnter = () => {
    clearCloseTimer();
    setServicesOpen(true);
  };

  const handleDropdownLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  const handleNavigate = (sectionId: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    onNavigateSection(sectionId);
  };

  const handlePickService = (service: ServiceItem) => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    onNavigateSection('services');
    if (onSelectService) {
      onSelectService(service);
    }
  };

  const handleContactClick = () => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    onOpenContact();
  };

  const handlePackagesClick = () => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    onOpenPackages();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 bg-white transition-shadow duration-200 ${
        isScrolled ? 'shadow-[0_1px_0_rgba(20,19,22,0.08)] py-2' : 'py-2.5 sm:py-3'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-3 sm:px-6">
        {/* Bordered horizontal architectural grid header */}
        <div className="flex items-stretch border border-[#DCDCE0] bg-white h-12 sm:h-[52px]">
          {/* Brand Logo Cell */}
          <button
            type="button"
            onClick={() => handleNavigate('top')}
            aria-label="Briicks Properties — Rising Above"
            className="flex-1 lg:flex-none lg:min-w-[240px] xl:min-w-[300px] px-3 sm:px-5 flex items-center bg-white hover:bg-[#FAFAFC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D43F17] shrink-0 cursor-pointer"
          >
            <img
              src="/assets/aistudio/BRIICKS_Properties_Rising_Above_Logo_f405ac32.png"
              alt="Briicks Properties — Rising Above"
              className="h-7 sm:h-8 w-auto object-contain block"
            />
          </button>

          {/* Vertical hairline-divided desktop navigation cells */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-stretch flex-1 justify-end"
          >
            {NAV_LINKS_BEFORE.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavigate(link.id)}
                className="px-5 xl:px-7 border-l border-[#DCDCE0] flex items-center justify-center text-[13px] font-medium text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D43F17]"
              >
                {link.label}
              </button>
            ))}

            {/* Services Two-Column Hairline Mega Dropdown */}
            <div
              ref={dropdownRef}
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
              className="relative flex items-stretch shrink-0"
            >
              <button
                type="button"
                data-testid="services-dropdown-trigger"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`group px-5 xl:px-7 border-l border-[#DCDCE0] flex items-center justify-center gap-3 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D43F17] ${
                  servicesOpen || activeView === 'packages'
                    ? 'bg-[#FDF1EE] text-[#D43F17]'
                    : 'text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17]'
                }`}
              >
                <span>Services</span>
                <DropdownTriangle open={servicesOpen} />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Briicks Properties Services Menu"
                    data-testid="services-dropdown-menu"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                    className="absolute left-0 top-full -ml-px mt-px w-[456px] xl:w-[488px] bg-white border border-t-0 border-[#DCDCE0] shadow-[0_16px_38px_rgba(20,19,22,0.1)] z-50"
                  >
                    <div className="grid grid-cols-2">
                      {/* Left Column: Core Construction & Build Services */}
                      <div className="border-r border-[#DCDCE0] flex flex-col">
                        <div className="px-5 pt-4 pb-3 text-[12px] font-medium text-[#7A7A80]">
                          Services
                        </div>
                        {leftServices.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handlePickService(service)}
                            className="w-full text-left px-5 py-3.5 border-t border-[#DCDCE0] text-[13.5px] font-medium text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17] transition-colors cursor-pointer"
                          >
                            {service.title}
                          </button>
                        ))}
                      </div>

                      {/* Right Column: Packages & Planning */}
                      <div className="flex flex-col">
                        <div className="px-5 pt-4 pb-3 text-[12px] font-medium text-[#7A7A80]">
                          Packages &amp; More
                        </div>
                        <button
                          type="button"
                          role="menuitem"
                          data-testid="nav-construction-packages"
                          onClick={handlePackagesClick}
                          className={`w-full text-left px-5 py-3.5 border-t border-[#DCDCE0] text-[13.5px] font-medium transition-colors cursor-pointer ${
                            activeView === 'packages'
                              ? 'bg-[#FDF1EE] text-[#D43F17]'
                              : 'bg-white text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17]'
                          }`}
                        >
                          Construction Packages
                        </button>
                        {rightServices.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handlePickService(service)}
                            className="w-full text-left px-5 py-3.5 border-t border-[#DCDCE0] text-[13.5px] font-medium text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17] transition-colors cursor-pointer"
                          >
                            {service.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => handleNavigate('projects')}
              className="px-5 xl:px-7 border-l border-[#DCDCE0] flex items-center justify-center text-[13px] font-medium text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D43F17]"
            >
              Projects
            </button>

            <button
              type="button"
              data-testid="nav-contact-btn"
              onClick={handleContactClick}
              className={`px-5 xl:px-7 border-l border-[#DCDCE0] flex items-center justify-center text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D43F17] ${
                activeView === 'contact'
                  ? 'bg-[#FDF1EE] text-[#D43F17]'
                  : 'text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Primary Accent CTA Cell */}
          <div className="hidden sm:flex items-stretch border-l border-[#DCDCE0] p-1 shrink-0">
            <button
              type="button"
              onClick={handleContactClick}
              className="px-4 xl:px-5 bg-[#D43F17] hover:bg-[#141316] text-white text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#141316]"
            >
              <span>Book Appointment</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Drawer Trigger Cell */}
          <button
            type="button"
            data-testid="mobile-nav-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-12 border-l border-[#DCDCE0] flex items-center justify-center text-[#1A1A1D] hover:bg-[#F5F5F7] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D43F17]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-[#141316]/45 backdrop-blur-[2px] z-30"
            />
            <motion.div
              data-testid="mobile-nav-drawer"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
              className="relative z-40 lg:hidden bg-white text-[#1A1A1D] border-b border-[#DCDCE0] shadow-xl mx-3 sm:mx-6 mt-2 border-x border-t max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#DCDCE0]">
                {NAV_LINKS_BEFORE.map((link, idx) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavigate(link.id)}
                    className="w-full text-left min-h-[48px] px-4 py-3 text-sm font-medium flex items-center justify-between text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[11px] text-[#7A7A80] tabular-nums">
                        [0{idx + 1}]
                      </span>
                      <span>{link.label}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#7A7A80]" aria-hidden="true" />
                  </button>
                ))}

                {/* Mobile Expandable Services & Packages Group */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="w-full min-h-[48px] px-4 py-3 text-sm font-medium flex items-center justify-between text-[#1A1A1D] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[11px] text-[#7A7A80] tabular-nums">[03]</span>
                      <span>Services</span>
                    </span>
                    <DropdownTriangle open={mobileServicesOpen} />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                        className="overflow-hidden bg-[#FAFAFB] border-t border-[#DCDCE0]"
                      >
                        <div className="px-4 pt-3 pb-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#7A7A80]">
                          Services
                        </div>
                        {leftServices.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => handlePickService(service)}
                            className="w-full text-left px-4 py-2.5 text-[13.5px] font-medium text-[#1A1A1D] hover:text-[#D43F17] border-t border-[#DCDCE0]/70 cursor-pointer"
                          >
                            {service.title}
                          </button>
                        ))}
                        <div className="px-4 pt-3 pb-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#7A7A80] border-t border-[#DCDCE0]">
                          Packages &amp; More
                        </div>
                        <button
                          type="button"
                          onClick={handlePackagesClick}
                          className={`w-full text-left px-4 py-2.5 text-[13.5px] font-medium border-t border-[#DCDCE0]/70 transition-colors cursor-pointer ${
                            activeView === 'packages'
                              ? 'bg-[#FDF1EE] text-[#D43F17]'
                              : 'text-[#1A1A1D] hover:text-[#D43F17]'
                          }`}
                        >
                          Construction Packages
                        </button>
                        {rightServices.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => handlePickService(service)}
                            className="w-full text-left px-4 py-2.5 text-[13.5px] font-medium text-[#1A1A1D] hover:text-[#D43F17] border-t border-[#DCDCE0]/70 cursor-pointer"
                          >
                            {service.title}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={handlePackagesClick}
                  className={`w-full text-left min-h-[48px] px-4 py-3 text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    activeView === 'packages'
                      ? 'bg-[#FDF1EE] text-[#D43F17]'
                      : 'text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[11px] text-[#7A7A80] tabular-nums">[04]</span>
                    <span>Packages</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#7A7A80]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigate('projects')}
                  className="w-full text-left min-h-[48px] px-4 py-3 text-sm font-medium flex items-center justify-between text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[11px] text-[#7A7A80] tabular-nums">[05]</span>
                    <span>Projects</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#7A7A80]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleContactClick}
                  className={`w-full text-left min-h-[48px] px-4 py-3 text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    activeView === 'contact'
                      ? 'bg-[#FDF1EE] text-[#D43F17]'
                      : 'text-[#1A1A1D] hover:bg-[#F5F5F7] hover:text-[#D43F17]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[11px] text-[#7A7A80] tabular-nums">[06]</span>
                    <span>Contact</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#7A7A80]" aria-hidden="true" />
                </button>
              </nav>

              <div className="p-3 bg-[#F5F5F7] border-t border-[#DCDCE0] grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="w-full min-h-[46px] px-4 bg-[#D43F17] hover:bg-[#141316] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Book Appointment</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={BRAND_INFO.phoneHref}
                  className="min-h-[46px] px-4 border border-[#DCDCE0] bg-white text-sm font-medium text-[#1A1A1D] hover:border-[#D43F17] inline-flex items-center justify-center gap-2 transition-colors tabular-nums"
                >
                  <PhoneCall className="w-4 h-4 text-[#D43F17]" aria-hidden="true" />
                  <span>Call {BRAND_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
