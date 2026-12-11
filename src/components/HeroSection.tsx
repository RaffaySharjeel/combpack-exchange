import { ArrowDown, Plus } from 'lucide-react';
import { formatKg } from '../utils/sanitize';

interface HeroSectionProps {
  totalDivertedKg: number;
  avgSavingsPercent: number;
  activeBatchCount: number;
  onBrowseClick: () => void;
  onListClick: () => void;
}

export function HeroSection({
  totalDivertedKg,
  avgSavingsPercent,
  activeBatchCount,
  onBrowseClick,
  onListClick,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-[#E4E2DC] bg-[#FAF9F6] py-8 sm:py-12 lg:py-14 dark:border-[#252E28] dark:bg-[#111613]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value prop, CTAs, and 3 live metrics */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C87D32] dark:text-[#E5994B]">
                Karachi Corrugated Surplus Network · Korangi, SITE, Landhi &amp; Port Qasim
              </p>

              <h1 className="font-display mt-3 max-w-2xl text-3xl font-bold tracking-tight text-balance text-[#1B3B2B] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] dark:text-[#EDF4F0]">
                Factory surplus corrugated board, priced between scrap and mill rate.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5750] dark:text-[#B3C1B8]">
                Karachi carton plants recover real margin above raddi rates on unused sheets, kraft
                roll ends, and die-cut trimmings. E-commerce sellers and workshops save up to 47%
                below virgin sheet prices with direct factory pickup or Karachi delivery.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onBrowseClick}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#142D21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87D32] dark:bg-[#2A5B42] dark:hover:bg-[#336E50]"
                >
                  <span>Browse Surplus Batches</span>
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onListClick}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#1B3B2B]/30 bg-white px-6 py-3 text-sm font-semibold text-[#1B3B2B] transition-colors hover:border-[#1B3B2B] hover:bg-[#F3F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] dark:border-[#394A40] dark:bg-[#19201C] dark:text-[#E2EDE7] dark:hover:bg-[#222B26]"
                >
                  <Plus className="h-4 w-4 shrink-0 text-[#C87D32]" aria-hidden="true" />
                  <span>List Factory Off-Cuts</span>
                </button>
              </div>
            </div>

            {/* 3 Live Metrics Bar */}
            <dl
              aria-label="Live marketplace metrics"
              className="mt-8 grid grid-cols-3 gap-3 rounded-xl border border-[#E4E2DC] bg-white p-4 sm:gap-6 sm:p-5 dark:border-[#29332D] dark:bg-[#19201C]"
            >
              <div>
                <dt className="text-xs font-medium text-[#5E6A63] dark:text-[#98A89E]">
                  Diverted from Scrap
                </dt>
                <dd className="font-mono mt-1 text-lg font-semibold text-[#1B3B2B] tabular-nums sm:text-2xl dark:text-[#ECF1EE]">
                  {formatKg(totalDivertedKg)}
                </dd>
              </div>

              <div className="border-l border-[#E4E2DC] pl-3 sm:pl-6 dark:border-[#29332D]">
                <dt className="text-xs font-medium text-[#5E6A63] dark:text-[#98A89E]">
                  Avg. Buyer Savings
                </dt>
                <dd className="font-mono mt-1 text-lg font-semibold text-[#C87D32] tabular-nums sm:text-2xl dark:text-[#E5994B]">
                  {avgSavingsPercent}%
                </dd>
              </div>

              <div className="border-l border-[#E4E2DC] pl-3 sm:pl-6 dark:border-[#29332D]">
                <dt className="text-xs font-medium text-[#5E6A63] dark:text-[#98A89E]">
                  Active Batches
                </dt>
                <dd className="font-mono mt-1 text-lg font-semibold text-[#1B3B2B] tabular-nums sm:text-2xl dark:text-[#ECF1EE]">
                  {activeBatchCount}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Karachi warehouse photograph */}
          <div className="relative overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#EAE6DC] lg:col-span-5 dark:border-[#29332D] dark:bg-[#19201C]">
            <img
              src="/src/assets/images/hero_karachi_packaging_floor_1796918221978.jpg"
              alt="Karachi corrugated packaging factory floor with stacked kraft sheets and virgin kraft paper reels"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-4 text-white sm:p-5">
              <p className="font-mono text-xs font-medium text-[#F2B370]">
                Direct Mill-Gate Pickup · Karachi Delivery Available
              </p>
              <p className="mt-0.5 text-sm font-medium text-white/95">
                Verified pallet weights · COD &amp; Bank Transfer supported
              </p>
            </div>
          </div>
        </div>

        {/* Concise Pricing Spread explainer strip */}
        <div
          id="how-pricing-works"
          className="mt-8 grid grid-cols-1 gap-3 rounded-xl border border-[#E4E2DC] bg-white p-4 sm:grid-cols-3 sm:gap-6 sm:p-5 dark:border-[#29332D] dark:bg-[#19201C]"
        >
          <div className="flex items-baseline justify-between sm:block">
            <span className="text-xs font-medium text-[#5E6A63] dark:text-[#98A89E]">
              Scrap Dealer (Raddi) Rate
            </span>
            <p className="font-mono mt-0.5 text-sm font-semibold text-[#6F7B74] tabular-nums dark:text-[#9AA89F]">
              PKR 70 – 80 / kg
            </p>
          </div>
          <div className="flex items-baseline justify-between border-t border-[#E4E2DC] pt-3 sm:block sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 dark:border-[#29332D]">
            <span className="text-xs font-semibold text-[#C87D32] dark:text-[#E5994B]">
              Combpack Packages Sweet Spot
            </span>
            <p className="font-mono mt-0.5 text-sm font-semibold text-[#1B3B2B] tabular-nums dark:text-[#ECF1EE]">
              PKR 125 – 195 / kg
            </p>
          </div>
          <div className="flex items-baseline justify-between border-t border-[#E4E2DC] pt-3 sm:block sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 dark:border-[#29332D]">
            <span className="text-xs font-medium text-[#5E6A63] dark:text-[#98A89E]">
              New Corrugated Sheet Price
            </span>
            <p className="font-mono mt-0.5 text-sm font-semibold text-[#6F7B74] tabular-nums dark:text-[#9AA89F]">
              PKR 235 – 315 / kg
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
