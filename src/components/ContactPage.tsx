import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  PhoneCall,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../data/briicksData';
import { formatFriendlyFirestoreError, submitAppointment } from '../lib/firebase';
import {
  APPOINTMENT_LIMITS,
  validateConsultationForm,
  type ConsultationFormErrors,
  type ConsultationFormValues,
} from '../utils/estimator';
import { AccentSquare, ARCHITECTURAL_EASE, BuiltexButton } from './MotionPrimitives';

interface ContactPageProps {
  preselectedService: string;
  prefilledMessage: string;
  onBackHome: () => void;
}

export function ContactPage({
  preselectedService,
  prefilledMessage,
  onBackHome,
}: ContactPageProps) {
  const normalizeServiceOption = (svc: string) =>
    svc === 'New Constructions' ? 'New Construction' : svc;

  const [formValues, setFormValues] = useState<ConsultationFormValues>({
    name: '',
    email: '',
    phone: '',
    service: normalizeServiceOption(preselectedService) || 'New Construction',
    message: prefilledMessage || '',
  });
  const [errors, setErrors] = useState<ConsultationFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<ConsultationFormValues | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    if (preselectedService) {
      setFormValues((prev) => ({ ...prev, service: normalizeServiceOption(preselectedService) }));
      setSubmittedRef(null);
      setSubmitError(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledMessage) {
      setFormValues((prev) => ({ ...prev, message: prefilledMessage }));
      setSubmittedRef(null);
      setSubmitError(null);
    }
  }, [prefilledMessage]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateConsultationForm(formValues);
    setErrors(validationErrors);
    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitAppointment(formValues);
      setSubmittedSnapshot(result.snapshot);
      setSubmittedRef(result.referenceCode);
    } catch (err) {
      setSubmitError(formatFriendlyFirestoreError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmittedSnapshot(null);
    setSubmitError(null);
    setErrors({});
    setFormValues({
      name: '',
      email: '',
      phone: '',
      service: 'New Construction',
      message: '',
    });
  };

  const serviceOptions = [
    'New Construction',
    'Turnkey House Construction',
    'Interior Design & Works',
    'Building Renovations',
    'Structural Planning',
    'Architectural Planning',
    'Joint Venture',
  ];

  return (
    <section
      data-testid="dedicated-contact-page"
      className="bg-white pt-[78px] sm:pt-[88px] pb-16 sm:pb-24 border-b border-[#DCDCE0]"
    >
      {/* Top Breadcrumb / Back Navigation Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
        className="border-y border-[#DCDCE0] bg-[#FAFAFB]"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.07em] text-[#45454A] hover:text-[#D43F17] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A7A80]">
            Consultation &amp; Quote Desk
          </span>
        </div>
      </motion.div>

      {/* Main Two-Column Architectural Split */}
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-b border-[#DCDCE0] lg:border-x overflow-hidden">
        {/* Left Column: Chennai Office & Direct Contact Cells */}
        <div className="lg:col-span-5 px-4 sm:px-8 lg:px-10 py-12 sm:py-16 lg:border-r border-[#DCDCE0] flex flex-col justify-between gap-8 bg-white">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.44, delay: 0.06, ease: ARCHITECTURAL_EASE }}
          >
            <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
              <AccentSquare />
              <span>Book An Appointment</span>
            </div>
            <h1
              className="mt-4 font-display font-medium tracking-[-0.03em] leading-[1.1] text-[#1A1A1D]"
              style={{ fontSize: 'clamp(1.9rem, 3.3vw, 2.85rem)', textWrap: 'balance' }}
            >
              Tell Us About Your Project
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] text-[#56565C] leading-relaxed">
              Speak directly with our senior civil engineers in Anna Nagar East for plot
              inspections, package pricing, joint-venture feasibility, or a tailored turnkey BOQ.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.14, ease: ARCHITECTURAL_EASE }}
            className="border border-[#DCDCE0] divide-y divide-[#DCDCE0]"
          >
            <a
              href={BRAND_INFO.phoneHref}
              className="min-h-[60px] flex items-start gap-4 p-4 sm:p-5 bg-white hover:bg-[#F5F5F7] transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-[#D43F17] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#6E6E73] block">
                  Direct Engineering Desk
                </span>
                <span className="text-base font-medium text-[#1A1A1D] tabular-nums mt-0.5 block">
                  {BRAND_INFO.phoneDisplay}
                </span>
              </div>
            </a>

            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="min-h-[60px] flex items-start gap-4 p-4 sm:p-5 bg-white hover:bg-[#F5F5F7] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D43F17] shrink-0 mt-1" aria-hidden="true" />
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#6E6E73] block">
                  Email Specifications
                </span>
                <span className="text-sm sm:text-[15px] font-medium text-[#1A1A1D] break-all mt-0.5 block">
                  {BRAND_INFO.email}
                </span>
              </div>
            </a>

            <div className="flex items-start gap-4 p-4 sm:p-5 bg-white">
              <MapPin className="w-4 h-4 text-[#D43F17] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#6E6E73] block">
                  Chennai Office
                </span>
                <span className="text-sm text-[#45454A] leading-relaxed block mt-0.5">
                  {BRAND_INFO.address}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Validated Firestore Consultation Form */}
        <div className="lg:col-span-7 px-4 sm:px-8 lg:px-10 py-12 sm:py-16 bg-[#F5F5F7] border-t lg:border-t-0 border-[#DCDCE0]">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.1, ease: ARCHITECTURAL_EASE }}
            className="bg-white border border-[#DCDCE0] p-5 sm:p-8 lg:p-9"
          >
            {submittedRef && submittedSnapshot ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                role="status"
                aria-live="polite"
                className="space-y-5"
              >
                <div className="flex items-center gap-3 text-[#D43F17]">
                  <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.08em] block">
                      Appointment Request Saved
                    </span>
                    <h2 className="font-display font-medium text-xl text-[#1A1A1D]">
                      Thank you, {submittedSnapshot.name}
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-[#45454A] leading-relaxed">
                  Our Chennai engineering team has received your inquiry for{' '}
                  <strong className="text-[#1A1A1D]">{submittedSnapshot.service}</strong>. We will
                  reach out on <strong className="tabular-nums">{submittedSnapshot.phone}</strong>{' '}
                  within 1 business day to schedule your site review.
                </p>

                <div className="p-4 bg-[#F5F5F7] border border-[#DCDCE0] text-xs text-[#45454A] space-y-1.5">
                  <div>
                    <span className="font-semibold text-[#1A1A1D]">Reference ID:</span>{' '}
                    <span className="tabular-nums font-bold text-[#D43F17]">{submittedRef}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#1A1A1D]">Email:</span>{' '}
                    {submittedSnapshot.email}
                  </div>
                  {submittedSnapshot.message && (
                    <div>
                      <span className="font-semibold text-[#1A1A1D]">Project Notes:</span>{' '}
                      {submittedSnapshot.message}
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#141316] hover:bg-[#D43F17] transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#1A1A1D] bg-white border border-[#DCDCE0] hover:border-[#1A1A1D] transition-colors cursor-pointer"
                  >
                    Return Home
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#45454A] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Karthik Subramanian"
                      value={formValues.name}
                      onChange={(e) => {
                        setFormValues((p) => ({ ...p, name: e.target.value }));
                        if (errors.name) setErrors((ePrev) => ({ ...ePrev, name: undefined }));
                      }}
                      className="w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-white border border-[#DCDCE0] rounded-none focus:outline-none focus:border-[#D43F17]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#B83210]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#45454A] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formValues.email}
                      onChange={(e) => {
                        setFormValues((p) => ({ ...p, email: e.target.value }));
                        if (errors.email) setErrors((ePrev) => ({ ...ePrev, email: undefined }));
                      }}
                      className="w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-white border border-[#DCDCE0] rounded-none focus:outline-none focus:border-[#D43F17]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#B83210]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#45454A] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      placeholder="+91 96008 10952"
                      value={formValues.phone}
                      onChange={(e) => {
                        setFormValues((p) => ({ ...p, phone: e.target.value }));
                        if (errors.phone) setErrors((ePrev) => ({ ...ePrev, phone: undefined }));
                      }}
                      className="w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-white border border-[#DCDCE0] rounded-none tabular-nums focus:outline-none focus:border-[#D43F17]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-[#B83210]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#45454A] mb-2"
                    >
                      Service Required *
                    </label>
                    <select
                      id="quote-service"
                      value={formValues.service}
                      onChange={(e) => {
                        setFormValues((p) => ({ ...p, service: e.target.value }));
                        if (errors.service) {
                          setErrors((ePrev) => ({ ...ePrev, service: undefined }));
                        }
                      }}
                      className="w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-white border border-[#DCDCE0] rounded-none focus:outline-none focus:border-[#D43F17]"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs font-medium text-[#B83210]" role="alert">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#45454A] mb-2"
                  >
                    Plot Location &amp; Project Details
                  </label>
                  <textarea
                    id="quote-message"
                    rows={4}
                    maxLength={APPOINTMENT_LIMITS.messageMax}
                    placeholder="Share your plot size, location in Chennai, preferred package, or expected start timeline..."
                    value={formValues.message}
                    onChange={(e) => {
                      setFormValues((p) => ({ ...p, message: e.target.value }));
                      if (errors.message) setErrors((ePrev) => ({ ...ePrev, message: undefined }));
                    }}
                    className="w-full px-4 py-3 text-base sm:text-sm bg-white border border-[#DCDCE0] rounded-none focus:outline-none focus:border-[#D43F17]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#B83210]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    className="p-3.5 bg-[#FFF1EC] border border-[#F05228]/40 text-xs font-medium text-[#B83210]"
                    role="alert"
                  >
                    {submitError}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#DCDCE0]">
                  <span className="text-xs text-[#6E6E73]">
                    Saved securely to Briicks Properties inquiry desk for review by our engineers.
                  </span>
                  <BuiltexButton
                    type="submit"
                    variant="accent-dark"
                    disabled={isSubmitting}
                    showArrow={!isSubmitting}
                    className="w-full sm:w-auto min-h-[48px] px-6 py-3 text-[13px] disabled:opacity-65"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Saving Request...</span>
                      </>
                    ) : (
                      'Submit Consultation Request'
                    )}
                  </BuiltexButton>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
