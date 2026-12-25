import { useState, type FormEvent } from 'react';
import {
  ChevronRight,
  Facebook,
  Instagram,
  Loader2,
  Send,
  Youtube,
} from 'lucide-react';
import { BRAND_INFO, HERO_MEDIA, SERVICES } from '../data/briicksData';
import {
  formatFriendlyFirestoreError,
  subscribeToNewsletter,
} from '../lib/firebase';
import { validateNewsletterEmail } from '../utils/estimator';
import { ParallaxImage } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface ContactFooterSectionProps {
  onOpenContact: () => void;
  onOpenPackages?: () => void;
  onNavigateSection: (sectionId: string) => void;
  showRevealBand?: boolean;
}

export function ContactFooterSection({
  onOpenContact,
  onOpenPackages,
  onNavigateSection,
  showRevealBand = true,
}: ContactFooterSectionProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'error' | 'subscribed'>('idle');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setNewsletterError(null);
    if (!validateNewsletterEmail(newsletterEmail)) {
      setNewsletterStatus('error');
      setNewsletterError('Please enter a valid email address.');
      return;
    }

    setNewsletterStatus('submitting');
    try {
      await subscribeToNewsletter(newsletterEmail);
      setNewsletterStatus('subscribed');
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterStatus('error');
      setNewsletterError(formatFriendlyFirestoreError(err));
    }
  };

  const quickLinks = [
    { label: 'Home', id: 'top' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Packages', id: 'packages' },
    { label: 'Projects', id: 'projects' },
    { label: 'Testimonials', id: 'testimonials' },
  ];

  return (
    <>
      {showRevealBand && (
        <div className="relative w-full h-[260px] sm:h-[380px] lg:h-[460px] bg-[#141316] overflow-hidden">
          <ParallaxImage
            shiftPercent={12}
            scaleFrom={1.08}
            scaleTo={1.0}
            parallaxName="footer-reveal-photo"
            className="w-full h-full"
          >
            <SafeImage
              src={HERO_MEDIA.commercialHub}
              alt="Architectural facade craftsmanship by Briicks Properties"
              className="w-full h-full object-cover object-center"
            />
          </ParallaxImage>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141316]/65 to-transparent pointer-events-none"
          />
        </div>
      )}

      {/* Floating Dark Obsidian Structured Grid Footer */}
      <footer className={`relative bg-[#0E0E10] text-white px-0 sm:px-6 lg:px-10 ${showRevealBand ? 'pt-0' : 'pt-10 sm:pt-14'} pb-0 sm:pb-24`}>
        <div className={`relative z-10 max-w-[1380px] mx-auto bg-[#141316] border border-white/12 ${showRevealBand ? 'sm:-mt-16 shadow-[0_-20px_60px_rgba(0,0,0,0.45)]' : ''}`}>
          {/* Row 1: 3 Vertical Hairline-Divided Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/12">
            {/* Left Wide Column: Headline + CTA + Logo + Newsletter */}
            <div className="lg:col-span-5 px-5 sm:px-10 py-10 sm:py-16 lg:border-r border-white/12 flex flex-col justify-between gap-10">
              <div>
                <h2
                  className="font-display font-normal tracking-[-0.025em] leading-[1.15] text-white max-w-sm"
                  style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }}
                >
                  Let’s Turn Your Vision Into a Home
                </h2>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="mt-7 inline-flex items-center justify-between gap-4 min-h-[46px] px-6 bg-white hover:bg-[#D43F17] text-[#141316] hover:text-white text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-8 border-t border-white/12 space-y-5">
                <button
                  type="button"
                  onClick={() => onNavigateSection('top')}
                  aria-label="Briicks Properties — Rising Above"
                  className="inline-flex items-center bg-white px-3 py-1.5 hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <img
                    src="/assets/aistudio/BRIICKS_Properties_Rising_Above_Logo_f405ac32.png"
                    alt="Briicks Properties — Rising Above"
                    className="h-8 w-auto object-contain block"
                  />
                </button>

                <div className="space-y-2.5 max-w-sm">
                  <span className="block text-xs text-white/55">Project Updates</span>
                  <form onSubmit={handleNewsletterSubmit} className="flex items-stretch">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email address for project updates
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      placeholder="Enter Email Address"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                      }}
                      className="flex-1 min-w-0 min-h-[42px] px-3.5 py-2 text-base sm:text-sm bg-[#1E1D22] border border-white/15 border-r-0 rounded-none text-white placeholder:text-white/40 focus:outline-none focus:border-[#F05228]"
                    />
                    <button
                      type="submit"
                      disabled={newsletterStatus === 'submitting'}
                      aria-label="Subscribe to project updates"
                      className="inline-flex items-center justify-center w-11 min-h-[42px] rounded-none bg-[#D43F17] hover:bg-[#F05228] text-white transition-colors shrink-0 cursor-pointer disabled:opacity-60"
                    >
                      {newsletterStatus === 'submitting' ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </form>
                  {newsletterStatus === 'error' && (
                    <p className="text-xs text-[#FF7852]" role="alert">
                      {newsletterError || 'Please enter a valid email address.'}
                    </p>
                  )}
                  {newsletterStatus === 'subscribed' && (
                    <p className="text-xs text-emerald-400" role="status">
                      Subscribed. You will receive our next Chennai construction guide.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Middle Column: Quick Links + Services */}
            <div className="lg:col-span-4 px-5 sm:px-10 py-10 sm:py-16 border-t lg:border-t-0 lg:border-r border-white/12 grid grid-cols-2 gap-6 sm:gap-8">
              <div>
                <h3 className="text-xs font-medium text-white/45 mb-5">Quick Links</h3>
                <ul className="space-y-3 text-[13px] text-white/85">
                  {quickLinks.map((link) => (
                    <li key={link.id}>
                      <button
                        type="button"
                        onClick={() =>
                          link.id === 'packages' && onOpenPackages
                            ? onOpenPackages()
                            : onNavigateSection(link.id)
                        }
                        className="text-left hover:text-[#FF7852] transition-colors cursor-pointer"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="text-left hover:text-[#FF7852] transition-colors cursor-pointer"
                    >
                      Contact us
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-medium text-white/45 mb-5">Services</h3>
                <ul className="space-y-3 text-[13px] text-white/85">
                  {SERVICES.map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() => onNavigateSection('services')}
                        className="text-left hover:text-[#FF7852] transition-colors cursor-pointer"
                      >
                        {service.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Office, Contact & Email */}
            <div className="lg:col-span-3 px-5 sm:px-10 py-10 sm:py-16 border-t lg:border-t-0 border-white/12 space-y-8">
              <div>
                <h3 className="text-xs font-medium text-white/45 mb-3">Our Office</h3>
                <p className="text-[13px] text-white/85 leading-relaxed">{BRAND_INFO.address}</p>
              </div>

              <div>
                <h3 className="text-xs font-medium text-white/45 mb-3">Contact us</h3>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="text-[13px] text-white/85 hover:text-[#FF7852] tabular-nums transition-colors"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>

              <div>
                <h3 className="text-xs font-medium text-white/45 mb-3">Email</h3>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-[13px] text-white/85 hover:text-[#FF7852] break-all transition-colors"
                >
                  {BRAND_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Row 2: Hairline-Divided Bottom Bar (Copyright | Social Icon Cells) */}
          <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <div className="sm:col-span-9 px-5 sm:px-10 py-5 pb-20 sm:pb-5 flex items-center text-xs text-white/60 border-b sm:border-b-0 sm:border-r border-white/12">
              <p>© {new Date().getFullYear()} Briicks Properties. All rights reserved.</p>
            </div>

            <div className="sm:col-span-3 grid grid-cols-3 divide-x divide-white/12">
              <a
                href="https://www.facebook.com/briicks.official"
                target="_blank"
                rel="noreferrer"
                aria-label="Briicks Properties on Facebook"
                className="min-h-[52px] flex items-center justify-center text-white/75 hover:bg-[#D43F17] hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/briicks_properties"
                target="_blank"
                rel="noreferrer"
                aria-label="Briicks Properties on Instagram"
                className="min-h-[52px] flex items-center justify-center text-white/75 hover:bg-[#D43F17] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com/@BriicksProperties"
                target="_blank"
                rel="noreferrer"
                aria-label="Briicks Properties on YouTube"
                className="min-h-[52px] flex items-center justify-center text-white/75 hover:bg-[#D43F17] hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
