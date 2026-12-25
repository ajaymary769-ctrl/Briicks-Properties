import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { StatsCounterSection } from './components/StatsCounterSection';
import { ServicesSection } from './components/ServicesSection';
import { PackagesSection } from './components/PackagesSection';
import { ArchitecturalSpotlightSection } from './components/ArchitecturalSpotlightSection';
import { ProjectsWhySection } from './components/ProjectsWhySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ContactPage } from './components/ContactPage';
import { WalkthroughModal } from './components/WalkthroughModal';
import { ConstructionChatbot } from './components/ConstructionChatbot';
import { BrandPartnersMarquee } from './components/BrandPartnersMarquee';
import { ARCHITECTURAL_EASE, ScrollProgressBar } from './components/MotionPrimitives';
import type { ServiceItem } from './data/briicksData';

type ActiveView = 'home' | 'packages' | 'contact';

function resolveViewFromHash(hash: string): ActiveView {
  if (hash === '#contact') return 'contact';
  if (hash === '#packages') return 'packages';
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(() =>
    typeof window !== 'undefined' ? resolveViewFromHash(window.location.hash) : 'home'
  );
  const [preselectedService, setPreselectedService] = useState<string>('New Construction');
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');
  const [modalMode, setModalMode] = useState<'walkthrough' | 'service' | null>(null);
  const [inspectedService, setInspectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActiveView(resolveViewFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openContactPage = (serviceTitle?: string, message?: string) => {
    if (serviceTitle) {
      const normalized =
        serviceTitle === 'New Constructions' ? 'New Construction' : serviceTitle;
      setPreselectedService(normalized);
    }
    if (typeof message === 'string') {
      setPrefilledMessage(message);
    }
    setActiveView('contact');
    if (window.location.hash !== '#contact') {
      window.history.pushState(null, '', '#contact');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openPackagesPage = () => {
    setActiveView('packages');
    if (window.location.hash !== '#packages') {
      window.history.pushState(null, '', '#packages');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateToHomeSection = (sectionId: string) => {
    if (sectionId === 'packages') {
      openPackagesPage();
      return;
    }

    const performScroll = () => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const nextHash = sectionId === 'top' ? '#top' : `#${sectionId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (activeView !== 'home') {
      setActiveView('home');
      window.requestAnimationFrame(() => {
        window.setTimeout(performScroll, 320);
      });
    } else {
      performScroll();
    }
  };

  const handleDiscussPackage = (packageName: string, ratePerSqFt: number) => {
    const service =
      packageName === 'Turnkey Plus' ? 'Turnkey House Construction' : 'New Construction';
    const note = `Interested in the ${packageName} package (₹${ratePerSqFt.toLocaleString(
      'en-IN'
    )}/sq.ft). Please share a detailed consultation & quote.`;
    openContactPage(service, note);
  };

  const handleInspectService = (service: ServiceItem) => {
    setInspectedService(service);
    setModalMode('service');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#26232A] overflow-x-clip">
        <ScrollProgressBar />
        <Navbar
          activeView={activeView}
          onOpenContact={() => openContactPage()}
          onOpenPackages={openPackagesPage}
          onNavigateSection={navigateToHomeSection}
          onSelectService={handleInspectService}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            {activeView === 'contact' ? (
              <motion.div
                key="contact-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.34, ease: ARCHITECTURAL_EASE }}
              >
                <ContactPage
                  preselectedService={preselectedService}
                  prefilledMessage={prefilledMessage}
                  onBackHome={() => navigateToHomeSection('top')}
                />
                <ContactFooterSection
                  onOpenContact={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  onOpenPackages={openPackagesPage}
                  onNavigateSection={navigateToHomeSection}
                  showRevealBand={false}
                />
              </motion.div>
            ) : activeView === 'packages' ? (
              <motion.div
                key="packages-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.34, ease: ARCHITECTURAL_EASE }}
              >
                <PackagesSection
                  onDiscussPackage={handleDiscussPackage}
                  onBackHome={() => navigateToHomeSection('top')}
                />
                <ContactFooterSection
                  onOpenContact={() => openContactPage()}
                  onOpenPackages={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  onNavigateSection={navigateToHomeSection}
                  showRevealBand={false}
                />
              </motion.div>
            ) : (
              <motion.div
                key="home-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: ARCHITECTURAL_EASE }}
              >
                <HeroSection
                  onRequestQuote={() => openContactPage()}
                  onOpenWalkthrough={() => {
                    setInspectedService(null);
                    setModalMode('walkthrough');
                  }}
                />

                <BrandPartnersMarquee />

                <AboutSection onExploreServices={() => navigateToHomeSection('services')} />

                <StatsCounterSection />

                <ArchitecturalSpotlightSection onExplorePackages={openPackagesPage} />

                <ProjectsWhySection onStartProject={() => openContactPage()} />

                <TestimonialsSection />

                <ServicesSection
                  onSelectServiceForQuote={(title) => openContactPage(title)}
                  onInspectService={handleInspectService}
                />

                <ContactFooterSection
                  onOpenContact={() => openContactPage()}
                  onOpenPackages={openPackagesPage}
                  onNavigateSection={navigateToHomeSection}
                  showRevealBand
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <WalkthroughModal
          mode={modalMode}
          service={inspectedService}
          onClose={() => setModalMode(null)}
          onRequestQuote={(serviceTitle) => openContactPage(serviceTitle)}
        />

        <ConstructionChatbot onBookConsultation={() => openContactPage()} />
      </div>
    </MotionConfig>
  );
}
