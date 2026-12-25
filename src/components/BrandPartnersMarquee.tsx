import type { ReactNode } from 'react';

interface PartnerBrand {
  id: string;
  name: string;
  renderLogo: () => ReactNode;
}

/**
 * Exact 14 construction material & hardware partner brands shown in the reference video,
 * rendered as crisp monochrome typographic/emblem marks that reveal authentic brand color on hover.
 */
const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'schneider',
    name: 'Schneider Electric',
    renderLogo: () => (
      <div className="flex flex-col items-end leading-none select-none">
        <span className="font-display font-bold text-[19px] tracking-[-0.03em] text-[#3DCD58]">
          Schneider
        </span>
        <span className="font-sans text-[11px] font-medium tracking-[0.02em] text-[#3DCD58] -mt-0.5">
          Electric
        </span>
      </div>
    ),
  },
  {
    id: 'legrand',
    name: 'Legrand',
    renderLogo: () => (
      <div className="inline-flex items-center gap-1.5 select-none">
        <span className="inline-flex items-center justify-center w-3.5 h-3.5 bg-[#ED1C24]">
          <span className="w-1.5 h-1.5 bg-white" />
        </span>
        <span className="font-display font-extrabold text-[20px] tracking-[-0.04em] text-[#111111] lowercase">
          legrand<sup className="text-[8px] font-normal ml-0.5">®</sup>
        </span>
      </div>
    ),
  },
  {
    id: 'asianpaints',
    name: 'Asian Paints',
    renderLogo: () => (
      <div className="inline-flex items-center gap-1.5 select-none">
        <span
          className="font-display font-black text-[22px] tracking-[-0.08em] leading-none"
          style={{
            background: 'linear-gradient(135deg, #F37021 0%, #D6336C 52%, #4B2E83 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          ap
        </span>
        <span className="font-sans font-semibold text-[16px] tracking-[-0.03em] text-[#1A1A1D]">
          asianpaints
        </span>
      </div>
    ),
  },
  {
    id: 'kajaria',
    name: 'Kajaria',
    renderLogo: () => (
      <span className="font-display font-extrabold italic text-[20px] tracking-[-0.03em] text-[#1A1A1D] select-none">
        Kajaria
      </span>
    ),
  },
  {
    id: 'simpolo',
    name: 'Simpolo',
    renderLogo: () => (
      <div className="flex flex-col items-center gap-1 select-none">
        <svg viewBox="0 0 28 28" className="w-6 h-6 text-[#1A1A1D]" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2" />
          <line x1="14" y1="3" x2="14" y2="25" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="font-display font-bold text-[12px] tracking-[0.02em] text-[#1A1A1D] leading-none">
          Simpolo
        </span>
      </div>
    ),
  },
  {
    id: 'ramco',
    name: 'Ramco Cements',
    renderLogo: () => (
      <div className="flex flex-col items-center gap-1 select-none">
        <svg viewBox="0 0 40 34" className="w-8 h-7" fill="none" aria-hidden="true">
          <circle cx="20" cy="17" r="14.5" stroke="#1E3A8A" strokeWidth="1.5" />
          <path d="M13 24 L20 7 L27 24 Z" stroke="#1E3A8A" strokeWidth="1.5" fill="none" />
          <rect x="17" y="18" width="6" height="6" fill="#C8102E" />
        </svg>
        <span className="px-1.5 py-[1px] bg-[#1E3A8A] text-white font-display font-bold text-[7px] tracking-[0.14em] uppercase leading-none">
          RAMCO
        </span>
      </div>
    ),
  },
  {
    id: 'finolex',
    name: 'Finolex Cables Limited',
    renderLogo: () => (
      <div className="flex flex-col items-center leading-none select-none">
        <span className="font-display font-bold text-[19px] tracking-[-0.02em] text-[#1B365D]">
          Finolex
        </span>
        <span className="font-sans text-[8.5px] font-semibold tracking-[0.04em] text-[#E31E24] mt-0.5">
          Cables Limited
        </span>
      </div>
    ),
  },
  {
    id: 'jsw-paints',
    name: 'JSW Paints',
    renderLogo: () => (
      <div className="inline-flex items-center gap-1.5 select-none">
        <span className="font-display font-black italic text-[18px] tracking-[-0.04em] text-[#1F3A93]">
          JSW
        </span>
        <span className="font-sans font-bold text-[11px] tracking-[0.06em] text-[#1A1A1D]">
          PAINTS
        </span>
        <svg viewBox="0 0 14 18" className="w-3 h-4" fill="none" aria-hidden="true">
          <path
            d="M7 1 C7 1 1 8.2 1 12 A6 6 0 0 0 13 12 C13 8.2 7 1 7 1 Z"
            fill="#E31E24"
          />
          <circle cx="5.2" cy="11.5" r="1.4" fill="#FFFFFF" fillOpacity="0.6" />
        </svg>
      </div>
    ),
  },
  {
    id: 'tata-tiscon',
    name: 'Tata Tiscon 550D',
    renderLogo: () => (
      <div className="flex flex-col items-start leading-none select-none">
        <span className="font-display font-extrabold text-[15px] tracking-[0.06em] text-[#005BAC]">
          TATA
        </span>
        <span className="mt-0.5 inline-flex items-center gap-1">
          <span className="font-display font-black text-[13px] tracking-[-0.02em] text-[#005BAC]">
            TISCON
          </span>
          <span className="px-1 py-[1px] bg-[#E31E24] text-white font-display font-bold text-[8px] tracking-[0.02em] tabular-nums">
            550D
          </span>
        </span>
      </div>
    ),
  },
  {
    id: 'jaquar',
    name: 'Jaquar',
    renderLogo: () => (
      <div className="inline-flex items-center gap-1.5 select-none">
        <svg viewBox="0 0 18 24" className="w-3.5 h-5" fill="none" aria-hidden="true">
          <path d="M2 22 L8 2 L11 2 L5 22 Z" fill="#00838F" />
          <path d="M8 22 L14 2 L17 2 L11 22 Z" fill="#00A6A6" />
        </svg>
        <span className="font-display font-semibold italic text-[19px] tracking-[-0.02em] text-[#006D77]">
          Jaquar
        </span>
      </div>
    ),
  },
  {
    id: 'kohler',
    name: 'KOHLER',
    renderLogo: () => (
      <span className="font-display font-black text-[18px] tracking-[0.08em] text-[#111111] uppercase select-none">
        KOHLER
      </span>
    ),
  },
  {
    id: 'prominance',
    name: 'Prominance uPVC Window Systems',
    renderLogo: () => (
      <div className="flex flex-col items-center leading-none select-none">
        <span className="font-display font-bold text-[15px] tracking-[0.11em] text-[#1A1A1D]">
          PROMIN<span className="text-[#00838F]">A</span>NCE
        </span>
        <span className="font-sans text-[6.5px] font-medium tracking-[0.14em] text-[#6E6E73] uppercase mt-1">
          uPVC Window Systems
        </span>
      </div>
    ),
  },
  {
    id: 'ashirvad',
    name: 'Ashirvad Pipes',
    renderLogo: () => (
      <span className="inline-flex items-center justify-center px-3 py-1 rounded-full border-[1.75px] border-[#ED1C24] font-display font-bold text-[12px] tracking-[-0.02em] text-[#ED1C24] leading-none select-none">
        ashirvad
      </span>
    ),
  },
  {
    id: 'polycab',
    name: 'Polycab',
    renderLogo: () => (
      <div className="flex flex-col items-start leading-none select-none">
        <span className="font-display font-black text-[17px] tracking-[0.04em] text-[#E31E24]">
          POLYCAB
        </span>
        <span className="font-sans text-[6.5px] font-semibold tracking-[0.12em] text-[#6E6E73] uppercase mt-0.5">
          Ideas. Connected.
        </span>
      </div>
    ),
  },
];

function BrandTile({ brand, duplicate }: { brand: PartnerBrand; duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate ? true : undefined}
      title={brand.name}
      className="group relative flex items-center justify-center w-[196px] sm:w-[228px] h-[112px] sm:h-[126px] shrink-0 border-r border-[#DCDCE0] bg-white hover:bg-[#F4F4F6] transition-colors duration-200"
    >
      {/* 4 subtle corner architectural registration dots matching the reference video */}
      <span aria-hidden="true" className="absolute top-1.5 left-1.5 w-[2.5px] h-[2.5px] bg-[#1A1A1D]/70" />
      <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-[2.5px] h-[2.5px] bg-[#1A1A1D]/70" />
      <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 w-[2.5px] h-[2.5px] bg-[#1A1A1D]/70" />
      <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 w-[2.5px] h-[2.5px] bg-[#1A1A1D]/70" />

      {/* Monochrome default, vivid authentic brand color on hover */}
      <div className="grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-250 ease-out">
        {brand.renderLogo()}
      </div>
    </div>
  );
}

/**
 * Full-width seamless horizontal marquee of Briicks Properties' trusted material partners,
 * positioned directly above the "About Briicks Properties" section in the exact grid format
 * shown in the user's reference video.
 */
export function BrandPartnersMarquee() {
  return (
    <section
      aria-label="Trusted material and brand partners"
      data-testid="brand-partners-marquee"
      className="bg-white pt-14 sm:pt-20 lg:pt-24 pb-4 sm:pb-6"
    >
      <div className="brand-marquee-wrap bg-white border-y border-[#DCDCE0] overflow-x-clip overflow-y-hidden">
        <div className="brand-marquee-track">
          {PARTNER_BRANDS.map((brand) => (
            <BrandTile key={`a-${brand.id}`} brand={brand} />
          ))}
          {PARTNER_BRANDS.map((brand) => (
            <BrandTile key={`b-${brand.id}`} brand={brand} duplicate />
          ))}
        </div>
      </div>
    </section>
  );
}
