import {
  ArrowUpDown,
  CheckCircle2,
  MapPin,
  PackageOpen,
  RotateCcw,
  Scissors,
  Search,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { BATCH_CATEGORIES } from '../data/initialData';
import {
  BatchCategory,
  BatchCondition,
  MaterialBatch,
  SortOption,
} from '../types';
import { formatKg, formatPKR } from '../utils/sanitize';
import { BatchVisual } from './BatchVisual';

interface CatalogSectionProps {
  batches: MaterialBatch[];
  totalCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: 'All' | BatchCategory;
  onCategoryChange: (value: 'All' | BatchCategory) => void;
  selectedCondition: 'All' | BatchCondition;
  onConditionChange: (value: 'All' | BatchCondition) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  onResetFilters: () => void;
  onSelectBatch: (batch: MaterialBatch) => void;
  onOpenListModal: () => void;
}

const CONDITIONS: Array<'All' | BatchCondition> = [
  'All',
  'Mint Surplus',
  'Edge-Trimmed',
  'Print Misrun',
  'Roll End',
];

function ConditionBadge({ condition }: { condition: BatchCondition }) {
  const config: Record<
    BatchCondition,
    { classes: string; icon: typeof CheckCircle2 }
  > = {
    'Mint Surplus': {
      classes:
        'bg-[#EAF3EE] text-[#1B3B2B] border-[#C9DFD3] dark:bg-[#1E3327] dark:text-[#AEE0C3] dark:border-[#2E4D3B]',
      icon: CheckCircle2,
    },
    'Edge-Trimmed': {
      classes:
        'bg-[#FBF3E8] text-[#8A4F16] border-[#EED7BA] dark:bg-[#332414] dark:text-[#F0B475] dark:border-[#4D361E]',
      icon: Scissors,
    },
    'Print Misrun': {
      classes:
        'bg-[#F4F1EA] text-[#52493D] border-[#DDD7C8] dark:bg-[#262520] dark:text-[#D9D1C3] dark:border-[#3A3830]',
      icon: Tag,
    },
    'Roll End': {
      classes:
        'bg-[#EFF4F1] text-[#284B39] border-[#CFE0D7] dark:bg-[#1F2E26] dark:text-[#B8DAC7] dark:border-[#30473B]',
      icon: Sparkles,
    },
  };

  const { classes, icon: Icon } = config[condition];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{condition}</span>
    </span>
  );
}

export function CatalogSection({
  batches,
  totalCount,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedCondition,
  onConditionChange,
  sortBy,
  onSortChange,
  onResetFilters,
  onSelectBatch,
  onOpenListModal,
}: CatalogSectionProps) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedCondition !== 'All';

  return (
    <section
      id="catalog"
      className="py-10 sm:py-14"
      aria-labelledby="catalog-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="catalog-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1B3B2B] sm:text-3xl dark:text-[#EDF4F0]"
            >
              Available Surplus Batches
            </h2>
            <p className="mt-1 text-sm text-[#55635B] dark:text-[#A4B3AA]">
              Showing{' '}
              <span className="font-mono font-semibold text-[#1B3B2B] tabular-nums dark:text-[#ECF1EE]">
                {batches.length}
              </span>{' '}
              of{' '}
              <span className="font-mono font-semibold tabular-nums">
                {totalCount}
              </span>{' '}
              verified factory lots ready for Karachi pickup.
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg border border-[#DCD9D0] bg-white px-4 py-2 text-sm font-medium text-[#1B3B2B] transition-colors hover:bg-[#F3F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] dark:border-[#2C3730] dark:bg-[#19201C] dark:text-[#DCE8E0] dark:hover:bg-[#222B26]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-6 space-y-4 rounded-xl border border-[#E4E2DC] bg-white p-4 sm:p-5 dark:border-[#29332D] dark:bg-[#19201C]">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            {/* Search Input */}
            <div className="md:col-span-6">
              <label
                htmlFor="catalog-search"
                className="mb-1.5 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Search sheets, flutes, dimensions, or Karachi zone
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F7B74] dark:text-[#8E9D94]"
                  aria-hidden="true"
                />
                <input
                  id="catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="e.g. 5-ply, Korangi, E-flute, 48 x 36..."
                  className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] pl-10 pr-11 text-sm text-[#17211C] placeholder-[#7B8680] transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:placeholder-[#7A8980] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search query"
                    className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-[#5E6A63] hover:text-[#1B3B2B] dark:text-[#98A89E] dark:hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Condition Select */}
            <div className="md:col-span-3">
              <label
                htmlFor="condition-filter"
                className="mb-1.5 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Condition
              </label>
              <select
                id="condition-filter"
                value={selectedCondition}
                onChange={(e) =>
                  onConditionChange(e.target.value as 'All' | BatchCondition)
                }
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3.5 text-sm font-medium text-[#17211C] transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
              >
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond === 'All' ? 'All Conditions' : cond}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="md:col-span-3">
              <label
                htmlFor="sort-select"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sort Batches</span>
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3.5 text-sm font-medium text-[#17211C] transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
              >
                <option value="savings-desc">Highest Savings (%)</option>
                <option value="price-asc">Lowest Price (PKR/kg)</option>
                <option value="weight-desc">Largest Lot (kg)</option>
                <option value="newest">Newest Listed</option>
              </select>
            </div>
          </div>

          {/* Category Segmented Tabs */}
          <div
            role="group"
            aria-label="Filter by material category"
            className="flex flex-wrap items-center gap-2 border-t border-[#ECEAE3] pt-3.5 dark:border-[#252E28]"
          >
            {(['All', ...BATCH_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`min-h-[44px] whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] ${
                    active
                      ? 'bg-[#1B3B2B] text-white dark:bg-[#2A5B42] dark:text-white'
                      : 'border border-[#DCD9D0] bg-[#FAF9F6] text-[#3B4841] hover:border-[#1B3B2B]/40 hover:bg-[#F1EFE9] dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#C5D1C9] dark:hover:bg-[#1E2722]'
                  }`}
                >
                  {cat === 'All' ? 'All Materials' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Catalog Grid or Empty State */}
        {batches.length === 0 ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#D1CEC4] bg-white px-6 py-14 text-center dark:border-[#323F37] dark:bg-[#19201C]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F1EA] text-[#1B3B2B] dark:bg-[#222B26] dark:text-[#86C9A3]">
              <PackageOpen className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-4 text-lg font-semibold text-[#1B3B2B] dark:text-[#ECF1EE]">
              No surplus batches match your filters
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-[#55635B] dark:text-[#A4B3AA]">
              Try clearing your search term or switching category and condition filters, or list
              new factory off-cuts directly.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1B3B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142D21] dark:bg-[#2A5B42] dark:hover:bg-[#336E50]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset All Filters</span>
              </button>
              <button
                type="button"
                onClick={onOpenListModal}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#DCD9D0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#F3F1EC] dark:border-[#2C3730] dark:bg-[#121714] dark:text-[#DCE8E0] dark:hover:bg-[#222B26]"
              >
                + List Factory Off-Cuts
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {batches.map((batch) => (
              <article
                key={batch.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E2DC] bg-white transition-transform duration-150 hover:-translate-y-0.5 dark:border-[#29332D] dark:bg-[#19201C]"
              >
                {/* 4:3 Image / Specimen Visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E4E2DC] bg-[#F2EFE8] dark:border-[#29332D] dark:bg-[#141A17]">
                  <BatchVisual
                    imageUrl={batch.imageUrl}
                    title={batch.title}
                    category={batch.category}
                    fluteSpec={batch.fluteSpec}
                    dimensionsLabel={`${batch.lengthIn}×${batch.widthIn} in`}
                    className="transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <ConditionBadge condition={batch.condition} />
                    <span className="font-mono text-xs font-medium text-[#5E6A63] tabular-nums dark:text-[#98A89E]">
                      {batch.id}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-lg font-semibold leading-snug text-[#1B3B2B] dark:text-[#ECF1EE]">
                    {batch.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#5E6A63] dark:text-[#98A89E]">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[#C87D32] dark:text-[#E5994B]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{batch.pickupArea}</span>
                  </p>

                  {/* Key Metrics Grid */}
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#ECEAE3] pt-4 text-sm dark:border-[#26302A]">
                    <div>
                      <dt className="text-[11px] font-medium text-[#68756E] dark:text-[#8E9D94]">
                        Dimensions (L × W)
                      </dt>
                      <dd className="font-mono mt-0.5 font-semibold text-[#17211C] tabular-nums dark:text-[#ECF1EE]">
                        {batch.lengthIn} × {batch.widthIn} in
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-medium text-[#68756E] dark:text-[#8E9D94]">
                        Available Weight
                      </dt>
                      <dd className="font-mono mt-0.5 font-semibold text-[#17211C] tabular-nums dark:text-[#ECF1EE]">
                        {formatKg(batch.weightKg)}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-medium text-[#68756E] dark:text-[#8E9D94]">
                        Price per kg
                      </dt>
                      <dd className="font-mono mt-0.5 font-semibold text-[#1B3B2B] tabular-nums dark:text-[#AEE0C3]">
                        {formatPKR(batch.pricePerKgPkr)}/kg
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-medium text-[#68756E] dark:text-[#8E9D94]">
                        Savings vs New
                      </dt>
                      <dd className="font-mono mt-0.5 font-semibold text-[#C87D32] tabular-nums dark:text-[#E5994B]">
                        {batch.savingsPercent}% lower
                      </dd>
                    </div>
                  </dl>

                  {/* Primary Action CTA */}
                  <div className="mt-5 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectBatch(batch)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#1B3B2B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142D21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87D32] dark:bg-[#2A5B42] dark:hover:bg-[#336E50]"
                    >
                      Inspect Specs &amp; Request Batch
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
