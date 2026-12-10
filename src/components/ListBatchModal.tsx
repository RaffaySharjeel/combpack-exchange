import { FormEvent, useEffect, useRef, useState } from 'react';
import { PackagePlus, X } from 'lucide-react';
import {
  BATCH_CATEGORIES,
  CATEGORY_IMAGE_MAP,
  KARACHI_PICKUP_AREAS,
} from '../data/initialData';
import { BatchCategory, BatchCondition, MaterialBatch } from '../types';
import { clampNumber, formatPKR, sanitizeText } from '../utils/sanitize';

interface ListBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBatch: (batch: MaterialBatch) => void;
}

const CONDITIONS: BatchCondition[] = [
  'Mint Surplus',
  'Edge-Trimmed',
  'Print Misrun',
  'Roll End',
];

export function ListBatchModal({
  isOpen,
  onClose,
  onAddBatch,
}: ListBatchModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BatchCategory>('Corrugated Sheets');
  const [condition, setCondition] = useState<BatchCondition>('Mint Surplus');
  const [pickupArea, setPickupArea] = useState<string>(KARACHI_PICKUP_AREAS[0]);
  const [factoryName, setFactoryName] = useState('');
  const [lengthIn, setLengthIn] = useState('44');
  const [widthIn, setWidthIn] = useState('32');
  const [weightKg, setWeightKg] = useState('650');
  const [pricePerKg, setPricePerKg] = useState('165');
  const [newBoardPricePerKg, setNewBoardPricePerKg] = useState('275');
  const [fluteSpec, setFluteSpec] = useState('C-Flute · 3-Ply Single Wall');
  const [reuseIdea, setReuseIdea] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const parsedPrice = Number(pricePerKg) || 0;
  const parsedNewBoard = Number(newBoardPricePerKg) || 0;
  const liveSavingsPercent =
    parsedNewBoard > parsedPrice && parsedNewBoard > 0
      ? Math.round(((parsedNewBoard - parsedPrice) / parsedNewBoard) * 100)
      : 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanTitle = sanitizeText(title, 90);
    const cleanFactory = sanitizeText(factoryName, 80);
    const cleanFlute = sanitizeText(fluteSpec, 70);
    const cleanReuse = sanitizeText(reuseIdea, 160);
    const cleanNotes = sanitizeText(notes, 240);

    const len = Number(lengthIn);
    const wid = Number(widthIn);
    const wt = Number(weightKg);
    const price = Number(pricePerKg);
    const newPrice = Number(newBoardPricePerKg);

    const nextErrors: Record<string, string> = {};
    if (cleanTitle.length < 4) {
      nextErrors.title = 'Provide a descriptive material title (min 4 chars).';
    }
    if (cleanFactory.length < 2) {
      nextErrors.factoryName = 'Enter the listing carton plant or mill name.';
    }
    if (!Number.isFinite(len) || len < 4 || len > 1000) {
      nextErrors.lengthIn = 'Length must be between 4 and 1000 inches.';
    }
    if (!Number.isFinite(wid) || wid < 4 || wid > 200) {
      nextErrors.widthIn = 'Width must be between 4 and 200 inches.';
    }
    if (!Number.isFinite(wt) || wt < 25 || wt > 50000) {
      nextErrors.weightKg = 'Available weight must be between 25 and 50,000 kg.';
    }
    if (!Number.isFinite(price) || price < 75 || price > 500) {
      nextErrors.pricePerKg = 'Price/kg must be between PKR 75 and 500.';
    }
    if (!Number.isFinite(newPrice) || newPrice <= price) {
      nextErrors.newBoardPricePerKg =
        'New-board price must be higher than your surplus price/kg.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const savings = clampNumber(
      Math.round(((newPrice - price) / newPrice) * 100),
      5,
      80
    );

    const generatedId = `CPK-${Math.floor(410 + Math.random() * 580)}`;

    const newBatch: MaterialBatch = {
      id: generatedId,
      title: cleanTitle,
      category,
      condition,
      lengthIn: Math.round(len),
      widthIn: Math.round(wid),
      weightKg: Math.round(wt),
      pricePerKgPkr: Math.round(price),
      newBoardPricePerKgPkr: Math.round(newPrice),
      scrapRatePerKgPkr: 76,
      savingsPercent: savings,
      pickupArea,
      factoryName: cleanFactory,
      fluteSpec: cleanFlute || 'C-Flute · 3-Ply Single Wall',
      gsmSpec: '150/115/150 GSM Kraft',
      burstStrength: '9.5 kg/cm²',
      reuseIdeas: cleanReuse
        ? cleanReuse
            .split(',')
            .map((s) => sanitizeText(s, 80))
            .filter(Boolean)
        : [
            'Custom e-commerce outer shipping cartons',
            'Protective pallet divider sheets and corner guards',
          ],
      notes:
        cleanNotes ||
        `Fresh surplus batch listed directly by ${cleanFactory} for ${pickupArea} gate collection.`,
      imageUrl: CATEGORY_IMAGE_MAP[category],
      createdAt: new Date().toISOString(),
    };

    onAddBatch(newBatch);

    // Reset form & close
    setTitle('');
    setFactoryName('');
    setReuseIdea('');
    setNotes('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="list-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-[#E4E2DC] bg-[#FAF9F6] shadow-2xl sm:rounded-2xl dark:border-[#2C3730] dark:bg-[#131915]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC] bg-white px-5 py-4 sm:px-6 dark:border-[#252E28] dark:bg-[#19201C]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3EE] text-[#1B3B2B] dark:bg-[#1E3327] dark:text-[#9FD8B8]">
              <PackagePlus className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="list-modal-title"
                className="font-display text-lg font-bold text-[#1B3B2B] sm:text-xl dark:text-[#EDF4F0]"
              >
                List Factory Surplus Batch
              </h2>
              <p className="text-xs text-[#5E6A63] dark:text-[#98A89E]">
                Publish off-cuts above scrap rate — goes live in the catalog immediately.
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close list batch modal"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] text-[#1B3B2B] transition-colors hover:bg-[#ECEAE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:hover:bg-[#222B26]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="overflow-y-auto px-5 py-6 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="list-title"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Batch Title <span className="text-[#C87D32]">*</span>
              </label>
              <input
                id="list-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 3-Ply Kraft Corrugated Trimmed Sheets"
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] placeholder-[#7B8680] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
              {errors.title && (
                <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="list-category"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Material Category
              </label>
              <select
                id="list-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as BatchCategory)}
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm font-medium text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              >
                {BATCH_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="list-condition"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Condition
              </label>
              <select
                id="list-condition"
                value={condition}
                onChange={(e) => setCondition(e.target.value as BatchCondition)}
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm font-medium text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              >
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="list-factory"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Factory / Mill Name <span className="text-[#C87D32]">*</span>
              </label>
              <input
                id="list-factory"
                type="text"
                required
                value={factoryName}
                onChange={(e) => setFactoryName(e.target.value)}
                placeholder="e.g. Crescent Board & Box"
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] placeholder-[#7B8680] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
              {errors.factoryName && (
                <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                  {errors.factoryName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="list-area"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Karachi Pickup Area
              </label>
              <select
                id="list-area"
                value={pickupArea}
                onChange={(e) => setPickupArea(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm font-medium text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              >
                {KARACHI_PICKUP_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="list-length"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Length (inches)
              </label>
              <input
                id="list-length"
                type="number"
                min={4}
                max={1000}
                value={lengthIn}
                onChange={(e) => setLengthIn(e.target.value)}
                className="font-mono min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
              {errors.lengthIn && (
                <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                  {errors.lengthIn}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="list-width"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Width (inches)
              </label>
              <input
                id="list-width"
                type="number"
                min={4}
                max={200}
                value={widthIn}
                onChange={(e) => setWidthIn(e.target.value)}
                className="font-mono min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
              {errors.widthIn && (
                <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                  {errors.widthIn}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="list-weight"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Available Weight (kg)
              </label>
              <input
                id="list-weight"
                type="number"
                min={25}
                max={50000}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="font-mono min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
              {errors.weightKg && (
                <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                  {errors.weightKg}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="list-flute"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Flute &amp; Ply Spec
              </label>
              <input
                id="list-flute"
                type="text"
                value={fluteSpec}
                onChange={(e) => setFluteSpec(e.target.value)}
                placeholder="e.g. BC-Flute · 5-Ply"
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
            </div>

            <div>
              <label
                htmlFor="list-price"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Asking Price (PKR / kg)
              </label>
              <input
                id="list-price"
                type="number"
                min={75}
                max={500}
                value={pricePerKg}
                onChange={(e) => setPricePerKg(e.target.value)}
                className="font-mono min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
              {errors.pricePerKg && (
                <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                  {errors.pricePerKg}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="list-new-price"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                New-Board Benchmark (PKR / kg)
              </label>
              <input
                id="list-new-price"
                type="number"
                min={90}
                max={700}
                value={newBoardPricePerKg}
                onChange={(e) => setNewBoardPricePerKg(e.target.value)}
                className="font-mono min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
              {errors.newBoardPricePerKg && (
                <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                  {errors.newBoardPricePerKg}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <div className="flex items-center justify-between rounded-lg border border-[#E4E2DC] bg-white px-4 py-2.5 text-xs dark:border-[#29332D] dark:bg-[#19201C]">
                <span className="font-medium text-[#5E6A63] dark:text-[#98A89E]">
                  Calculated Buyer Savings vs New Mill Board
                </span>
                <span className="font-mono font-bold text-[#C87D32] tabular-nums dark:text-[#E5994B]">
                  {liveSavingsPercent}% off ({formatPKR(parsedPrice)}/kg vs{' '}
                  {formatPKR(parsedNewBoard)}/kg)
                </span>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="list-reuse"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Suggested Reuse Ideas (comma-separated)
              </label>
              <input
                id="list-reuse"
                type="text"
                value={reuseIdea}
                onChange={(e) => setReuseIdea(e.target.value)}
                placeholder="e.g. Footwear inner boxes, fragile jar dividers"
                className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 text-sm text-[#17211C] placeholder-[#7B8680] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="list-notes"
                className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
              >
                Pallet &amp; Pickup Notes
              </label>
              <textarea
                id="list-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Strapped on pallets, forklift loading available 9am–5pm..."
                className="w-full rounded-lg border border-[#DCD9D0] bg-white px-3.5 py-2.5 text-sm text-[#17211C] placeholder-[#7B8680] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#ECF1EE]"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#E4E2DC] pt-5 sm:flex-row sm:justify-end dark:border-[#252E28]">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#DCD9D0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#F3F1EC] dark:border-[#2E3A33] dark:bg-[#19201C] dark:text-[#DCE8E0] dark:hover:bg-[#222B26]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1B3B2B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142D21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87D32] dark:bg-[#2A5B42] dark:hover:bg-[#336E50]"
            >
              Publish Batch to Catalog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
