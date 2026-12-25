import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Minus } from 'lucide-react';
import { motion } from 'motion/react';
import { AccentSquare, ARCHITECTURAL_EASE } from './MotionPrimitives';

export interface PackageCardData {
  id: 'essential' | 'turnkey_plus' | 'signature';
  name: string;
  rate: number;
  badge: string;
  featured: boolean;
  description: string;
  highlights: string[];
}

type CellValue = boolean | string;

interface ComparisonRow {
  label: string;
  essential: CellValue;
  turnkeyPlus: CellValue;
  signature: CellValue;
}

interface ComparisonCategory {
  id: string;
  title: string;
  rows: ComparisonRow[];
}

const PACKAGES: PackageCardData[] = [
  {
    id: 'essential',
    name: 'Essential Build',
    rate: 2350,
    badge: 'Best Value',
    featured: false,
    description:
      'Budget-conscious families seeking a solid, durable home built with core structural standards and reliable finishes.',
    highlights: [
      'Fe-550D steel & ISI-grade cement structure',
      'Mandatory soil testing & structural drawings',
      'Standard vitrified flooring & stainless kitchen sink',
      '200+ QA checks per floor & 10-year structural warranty',
    ],
  },
  {
    id: 'turnkey_plus',
    name: 'Turnkey Plus',
    rate: 2650,
    badge: 'Most Popular',
    featured: true,
    description:
      'Families wanting a comfortable turnkey home with a balanced mix of upgraded materials, interiors, and long-term care.',
    highlights: [
      'Everything in Essential Build, with upgraded finishes',
      'UPVC windows (Prominance) & Jaquar-class sanitaryware',
      'Modular kitchen provisions & branded Legrand MEP',
      '1-year free post-handover maintenance included',
    ],
  },
  {
    id: 'signature',
    name: 'Signature Luxury',
    rate: 3100,
    badge: "Architect's Choice",
    featured: false,
    description:
      'Owners building a landmark residence with bespoke elevation, premium finishes, and full custom interior execution.',
    highlights: [
      'Everything in Turnkey Plus, with luxury specifications',
      'Custom 3D facade, teakwood joinery & designer interiors',
      'Larger UPVC glazing, Kohler fittings & concealed VRV',
      'Dedicated Senior Project Engineer on-site',
    ],
  },
];

const COMPARISON_CATEGORIES: ComparisonCategory[] = [
  {
    id: 'design-planning',
    title: 'Design & Planning',
    rows: [
      {
        label: 'Soil test report',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: '2D floor plan & structural drawings',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: '3D elevation design views',
        essential: 'Basic 3D view',
        turnkeyPlus: 'Standard 3D views',
        signature: 'Custom architectural 3D',
      },
      {
        label: 'Vaastu & daylight orientation review',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: 'Bespoke interior design concept',
        essential: false,
        turnkeyPlus: 'Kitchen & wardrobe layout',
        signature: 'Full home 3D interiors',
      },
    ],
  },
  {
    id: 'structure-materials',
    title: 'Structure & Materials',
    rows: [
      {
        label: 'Fe-550D reinforcement steel (Tata Tiscon)',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: 'Ramco / ISI-grade cement',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: 'Seismic-compliant RCC frame',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: 'Waterproofing (terrace & wet areas)',
        essential: 'Standard coat',
        turnkeyPlus: 'Multi-layer elastomeric',
        signature: 'Premium crystalline shield',
      },
      {
        label: 'Roof heat-reflective treatment',
        essential: false,
        turnkeyPlus: true,
        signature: true,
      },
    ],
  },
  {
    id: 'flooring-interiors',
    title: 'Flooring & Interiors',
    rows: [
      {
        label: 'Living & bedroom tiles (Kajaria / Simpolo)',
        essential: 'Standard vitrified',
        turnkeyPlus: 'Large-format vitrified',
        signature: 'Designer slab / marble option',
      },
      {
        label: 'Kitchen countertop & sink',
        essential: 'Granite + SS sink',
        turnkeyPlus: 'Upgraded granite / quartz',
        signature: 'Premium quartz + modular base',
      },
      {
        label: 'Interior & exterior paint (Asian / JSW)',
        essential: 'Tractor / standard emulsion',
        turnkeyPlus: 'Premium washable emulsion',
        signature: 'Luxury silk + texture facade',
      },
      {
        label: 'Custom woodwork & false ceiling',
        essential: false,
        turnkeyPlus: 'Living ceiling provisions',
        signature: 'Teakwood joinery & full ceiling',
      },
    ],
  },
  {
    id: 'mep-fittings',
    title: 'Doors, Windows & MEP',
    rows: [
      {
        label: 'Electrical wiring (Finolex / Polycab)',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: 'Switches & DBs (Legrand / Schneider)',
        essential: 'Standard modular',
        turnkeyPlus: 'Upgraded series + CCTV wire',
        signature: 'Designer series + smart conduit',
      },
      {
        label: 'Plumbing pipes (Ashirvad)',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: 'Sanitaryware & bath fittings',
        essential: 'Standard ISI fittings',
        turnkeyPlus: 'Jaquar-class fittings',
        signature: 'Kohler-class luxury fittings',
      },
      {
        label: 'Windows (Prominance uPVC)',
        essential: 'Standard sliding uPVC',
        turnkeyPlus: 'uPVC with mosquito mesh',
        signature: 'Full-height toughened uPVC',
      },
    ],
  },
  {
    id: 'warranty-qa',
    title: 'Warranty & Quality Assurance',
    rows: [
      {
        label: '200+ QA checks per floor',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: 'Locked BOQ (Zero cost overruns)',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: '10-year structural building warranty',
        essential: true,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: '1-year free post-handover maintenance',
        essential: false,
        turnkeyPlus: true,
        signature: true,
      },
      {
        label: 'Dedicated Senior Project Engineer',
        essential: false,
        turnkeyPlus: false,
        signature: true,
      },
    ],
  },
];

interface PackagesSectionProps {
  onDiscussPackage: (packageName: string, ratePerSqFt: number) => void;
  onBackHome: () => void;
}

function renderCellValue(value: CellValue) {
  if (value === true) {
    return (
      <span
        aria-label="Included"
        className="inline-flex items-center justify-center w-6 h-6 bg-[#ECFDF5] text-[#15803D]"
      >
        <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span aria-label="Not included" className="inline-flex items-center justify-center text-[#A1A1AA]">
        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    );
  }
  return <span className="text-xs sm:text-[13px] font-medium text-[#1A1A1D] leading-snug">{value}</span>;
}

function isRowDifferent(row: ComparisonRow): boolean {
  return !(row.essential === row.turnkeyPlus && row.turnkeyPlus === row.signature);
}

export function PackagesSection({ onDiscussPackage, onBackHome }: PackagesSectionProps) {
  const [differencesOnly, setDifferencesOnly] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleJumpCategory = (categoryId: string) => {
    if (!categoryId) return;
    const el = document.getElementById(`pkg-cat-${categoryId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="packages"
      data-testid="dedicated-packages-page"
      className="bg-white pt-[78px] sm:pt-[88px] border-b border-[#DCDCE0]"
    >
      {/* Top Breadcrumb / Back Navigation Bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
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
            Turnkey Packages &amp; Specs
          </span>
        </div>
      </motion.div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 sm:py-20">
        {/* Centered Header (matching reference video) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.09em] uppercase text-[#56565C]">
            <AccentSquare />
            <span>Construction Packages</span>
          </div>
          <h1
            className="mt-4 font-display font-medium tracking-[-0.03em] leading-[1.12] text-[#1A1A1D]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)', textWrap: 'balance' }}
          >
            Choose the Right Way to Build Your Home
          </h1>
        </motion.div>

        {/* 3 Hairline-Divided Package Cards */}
        <div
          data-testid="packages-cards-grid"
          className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 border border-[#DCDCE0] bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#DCDCE0]"
        >
          {PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08 + idx * 0.07, ease: ARCHITECTURAL_EASE }}
              className={`flex flex-col ${pkg.featured ? 'bg-[#FFF8F6]' : 'bg-white'}`}
            >
              {/* Upper Tier Header + Price */}
              <div
                className={`p-6 sm:p-8 border-b border-[#DCDCE0] ${
                  pkg.featured ? 'bg-[#FDF1EE]' : 'bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-medium text-2xl sm:text-[26px] tracking-[-0.02em] text-[#1A1A1D]">
                    {pkg.name}
                  </h3>
                  {pkg.featured && <AccentSquare className="mt-2" />}
                </div>
                <p className="mt-2.5 text-sm text-[#56565C] leading-relaxed lg:min-h-[72px]">
                  {pkg.description}
                </p>

                <div className="mt-7 flex items-baseline gap-2.5">
                  <span className="font-display font-medium text-3xl sm:text-[42px] tracking-[-0.03em] text-[#1A1A1D] tabular-nums leading-none">
                    ₹{pkg.rate.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs sm:text-sm text-[#6E6E73]">per sq. ft.</span>
                </div>

                <div className="mt-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 text-xs font-medium border ${
                      pkg.featured
                        ? 'border-[#D43F17]/35 bg-white text-[#D43F17]'
                        : 'border-[#DCDCE0] bg-white text-[#45454A]'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>
              </div>

              {/* Green-Check Highlight List */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8">
                <ul className="space-y-4">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#3F3F46] leading-snug">
                      <Check
                        className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5 stroke-[2.25]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onDiscussPackage(pkg.name, pkg.rate)}
                  className={`group w-full min-h-[46px] px-5 py-3 text-[13px] font-medium inline-flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
                    pkg.featured
                      ? 'bg-[#D43F17] hover:bg-[#141316] border-[#D43F17] hover:border-[#141316] text-white'
                      : 'bg-white hover:bg-[#141316] border-[#DCDCE0] hover:border-[#141316] text-[#1A1A1D] hover:text-white'
                  }`}
                >
                  <span>Discuss this package</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compare Packages Matrix (matching video 00:11 - 00:14) */}
        <div className="mt-16 sm:mt-24">
          <h3
            className="text-center font-display font-medium tracking-[-0.03em] text-[#1A1A1D]"
            style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.5rem)' }}
          >
            Compare Packages
          </h3>

          {/* Table Controls Toolbar */}
          <div className="mt-8 sm:mt-10 border border-[#DCDCE0] border-b-0 bg-white px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="w-full sm:w-auto flex items-center gap-2.5">
              <label htmlFor="pkg-category-jump" className="sr-only">
                Jump to specification category
              </label>
              <select
                id="pkg-category-jump"
                defaultValue=""
                onChange={(e) => {
                  handleJumpCategory(e.target.value);
                  e.target.value = '';
                }}
                className="w-full sm:w-auto min-h-[40px] px-3.5 pr-8 text-xs sm:text-[13px] font-medium bg-white border border-[#DCDCE0] text-[#1A1A1D] focus:outline-none focus:border-[#D43F17] cursor-pointer"
              >
                <option value="" disabled>
                  Jump to category
                </option>
                {COMPARISON_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={differencesOnly}
              onClick={() => setDifferencesOnly((prev) => !prev)}
              className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[#45454A] hover:text-[#1A1A1D] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span
                aria-hidden="true"
                className={`w-4 h-4 border inline-flex items-center justify-center transition-colors ${
                  differencesOnly
                    ? 'bg-[#D43F17] border-[#D43F17] text-white'
                    : 'bg-white border-[#C6C6CE]'
                }`}
              >
                {differencesOnly && <Check className="w-3 h-3 stroke-[2.75]" />}
              </span>
              <span>Show differences only</span>
            </button>
          </div>

          {/* Mobile scroll cue */}
          <div className="px-4 py-2 border-x border-t border-[#DCDCE0] bg-[#FAFAFB] text-[11px] text-[#6E6E73] flex items-center gap-1.5 sm:hidden">
            <ArrowRight className="w-3 h-3 text-[#D43F17] shrink-0" aria-hidden="true" />
            <span>Swipe horizontally to compare all 3 packages</span>
          </div>

          {/* Responsive Horizontally Scrollable Comparison Table */}
          <div className="border border-[#DCDCE0] overflow-x-auto bg-white">
            <table className="w-full min-w-[640px] sm:min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DCDCE0] bg-white">
                  <th className="sticky left-0 z-10 bg-white w-[150px] min-w-[150px] sm:w-[34%] sm:min-w-[260px] px-3 sm:px-6 py-3.5 sm:py-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A7A80] border-r border-[#DCDCE0]">
                    Specification
                  </th>
                  <th className="w-[22%] px-4 sm:px-6 py-4 text-xs sm:text-[13px] font-semibold text-[#1A1A1D] border-r border-[#DCDCE0]">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#D43F17] inline-block shrink-0" aria-hidden="true" />
                      <span>Essential Build</span>
                    </span>
                  </th>
                  <th className="w-[22%] px-4 sm:px-6 py-4 text-xs sm:text-[13px] font-semibold text-[#1A1A1D] bg-[#FDF1EE] border-r border-[#DCDCE0]">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#D43F17] inline-block shrink-0" aria-hidden="true" />
                      <span>Turnkey Plus</span>
                    </span>
                  </th>
                  <th className="w-[22%] px-4 sm:px-6 py-4 text-xs sm:text-[13px] font-semibold text-[#1A1A1D]">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#D43F17] inline-block shrink-0" aria-hidden="true" />
                      <span>Signature Luxury</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_CATEGORIES.map((category) => {
                  const rows = differencesOnly
                    ? category.rows.filter(isRowDifferent)
                    : category.rows;
                  if (rows.length === 0) return null;

                  return (
                    <FragmentGroup
                      key={category.id}
                      id={`pkg-cat-${category.id}`}
                      title={category.title}
                      rows={rows}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function FragmentGroup({
  id,
  title,
  rows,
}: {
  id: string;
  title: string;
  rows: ComparisonRow[];
}) {
  return (
    <>
      <tr id={id} className="bg-[#F5F5F7] border-y border-[#DCDCE0] scroll-mt-24">
        <td
          colSpan={4}
          className="px-4 sm:px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#56565C]"
        >
          {title}
        </td>
      </tr>
      {rows.map((row) => (
        <tr
          key={row.label}
          className="border-b border-[#DCDCE0] last:border-b-0 hover:bg-[#FAFAFC] transition-colors"
        >
          <td className="sticky left-0 z-10 bg-white w-[150px] min-w-[150px] sm:w-auto px-3 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-[13.5px] font-medium text-[#1A1A1D] border-r border-[#DCDCE0]">
            {row.label}
          </td>
          <td className="px-4 sm:px-6 py-3.5 border-r border-[#DCDCE0] text-center sm:text-left">
            {renderCellValue(row.essential)}
          </td>
          <td className="px-4 sm:px-6 py-3.5 bg-[#FFF8F6] border-r border-[#DCDCE0] text-center sm:text-left">
            {renderCellValue(row.turnkeyPlus)}
          </td>
          <td className="px-4 sm:px-6 py-3.5 text-center sm:text-left">
            {renderCellValue(row.signature)}
          </td>
        </tr>
      ))}
    </>
  );
}
