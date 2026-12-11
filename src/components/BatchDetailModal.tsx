import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Factory,
  Lightbulb,
  MapPin,
  X,
} from 'lucide-react';
import { getZoneDeliveryFee } from '../data/translations';
import {
  BatchInquiry,
  DeliveryOption,
  MaterialBatch,
  PaymentMethod,
} from '../types';
import {
  clampNumber,
  formatKg,
  formatPKR,
  isValidPakistanPhone,
  sanitizePhone,
  sanitizeText,
} from '../utils/sanitize';
import { BatchVisual } from './BatchVisual';

interface BatchDetailModalProps {
  batch: MaterialBatch | null;
  onClose: () => void;
  onSubmitInquiry: (
    inquiry: Omit<BatchInquiry, 'id' | 'submittedAt' | 'status'>
  ) => void;
}

export function BatchDetailModal({
  batch,
  onClose,
  onSubmitInquiry,
}: BatchDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [requestedKg, setRequestedKg] = useState<number>(200);
  const [deliveryOption, setDeliveryOption] =
    useState<DeliveryOption>('Self-Pickup (Gate)');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    'Cash on Delivery (COD)'
  );
  const [buyerName, setBuyerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmationMessage, setConfirmationMessage] = useState<string | null>(
    null
  );

  // Reset calculator, form fields, errors, and confirmation whenever a different batch opens
  useEffect(() => {
    if (batch) {
      const defaultKg = Math.min(250, Math.max(20, batch.weightKg));
      setRequestedKg(defaultKg);
      setDeliveryOption('Self-Pickup (Gate)');
      setPaymentMethod('Cash on Delivery (COD)');
      setBuyerName('');
      setBusinessName('');
      setPhone('');
      setNote('');
      setErrors({});
      setConfirmationMessage(null);
    }
  }, [batch?.id]);

  // Escape-to-close + focus close button when modal opens
  useEffect(() => {
    if (!batch) return;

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
  }, [batch, onClose]);

  if (!batch) return null;

  const minOrderKg = Math.min(20, batch.weightKg);
  const safeKg = clampNumber(requestedKg, minOrderKg, batch.weightKg);
  const materialSubtotalPkr = safeKg * batch.pricePerKgPkr;
  const deliveryFeePkr =
    deliveryOption === 'Karachi Van Delivery'
      ? getZoneDeliveryFee(batch.pickupArea)
      : 0;
  const totalCostPkr = materialSubtotalPkr + deliveryFeePkr;
  const newBoardEquivalentPkr = safeKg * batch.newBoardPricePerKgPkr;
  const buyerSavingsPkr = Math.max(
    0,
    newBoardEquivalentPkr - materialSubtotalPkr
  );
  const factoryUpliftAboveScrapPkr = Math.max(
    0,
    safeKg * (batch.pricePerKgPkr - batch.scrapRatePerKgPkr)
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanBuyer = sanitizeText(buyerName, 80);
    const cleanBusiness = sanitizeText(businessName, 100);
    const cleanPhone = sanitizePhone(phone);
    const cleanNote = sanitizeText(note, 220);

    const nextErrors: Record<string, string> = {};
    if (cleanBuyer.length < 2) {
      nextErrors.buyerName = 'Enter a contact name (at least 2 characters).';
    }
    if (cleanBusiness.length < 2) {
      nextErrors.businessName =
        'Enter your business, workshop, or store name.';
    }
    if (!isValidPakistanPhone(cleanPhone)) {
      nextErrors.phone =
        'Enter a valid phone or WhatsApp number (e.g. +92 300 1234567).';
    }
    if (safeKg < minOrderKg || safeKg > batch.weightKg) {
      nextErrors.requestedKg = `Quantity must be between ${minOrderKg} kg and ${batch.weightKg} kg.`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setConfirmationMessage(null);
      return;
    }

    setErrors({});
    onSubmitInquiry({
      batchId: batch.id,
      batchTitle: batch.title,
      pickupArea: batch.pickupArea,
      buyerName: cleanBuyer,
      businessName: cleanBusiness,
      phone: cleanPhone,
      requestedKg: safeKg,
      pricePerKgPkr: batch.pricePerKgPkr,
      deliveryOption,
      deliveryFeePkr,
      paymentMethod,
      estimatedTotalPkr: totalCostPkr,
      estimatedSavingsPkr: buyerSavingsPkr,
      note: cleanNote,
    });

    setConfirmationMessage(
      `Request logged for ${formatKg(safeKg)} (${formatPKR(totalCostPkr)}). ${batch.factoryName} in ${batch.pickupArea} has been notified via the Inquiries Log.`
    );
    setBuyerName('');
    setBusinessName('');
    setPhone('');
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-[#E4E2DC] bg-[#FAF9F6] shadow-2xl sm:rounded-2xl dark:border-[#2C3730] dark:bg-[#131915]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC] bg-white px-5 py-4 sm:px-6 dark:border-[#252E28] dark:bg-[#19201C]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5E6A63] dark:text-[#98A89E]">
              <span className="font-mono font-semibold text-[#C87D32] dark:text-[#E5994B]">
                {batch.id}
              </span>
              <span aria-hidden="true">·</span>
              <span>{batch.category}</span>
              <span aria-hidden="true">·</span>
              <span>{batch.condition}</span>
            </div>
            <h2
              id="detail-modal-title"
              className="font-display mt-1 text-xl font-bold text-[#1B3B2B] sm:text-2xl dark:text-[#EDF4F0]"
            >
              {batch.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close batch detail modal"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] text-[#1B3B2B] transition-colors hover:bg-[#ECEAE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:hover:bg-[#222B26]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto px-5 py-6 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Photo, Specs & Reuse Ideas */}
            <div className="space-y-5 lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#F2EFE8] dark:border-[#29332D] dark:bg-[#19201C]">
                <BatchVisual
                  imageUrl={batch.imageUrl}
                  title={batch.title}
                  category={batch.category}
                  fluteSpec={batch.fluteSpec}
                  dimensionsLabel={`${batch.lengthIn}×${batch.widthIn} in`}
                />
              </div>

              {/* Factory & Pickup Info */}
              <div className="rounded-xl border border-[#E4E2DC] bg-white p-4 dark:border-[#29332D] dark:bg-[#19201C]">
                <div className="flex items-start gap-3">
                  <Factory
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B2B] dark:text-[#86C9A3]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#5E6A63] dark:text-[#98A89E]">
                      Seller Mill &amp; Gate Pickup
                    </p>
                    <p className="text-sm font-semibold text-[#17211C] dark:text-[#ECF1EE]">
                      {batch.factoryName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-[#C87D32] dark:text-[#E5994B]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{batch.pickupArea}, Karachi</span>
                    </p>
                  </div>
                </div>
                {batch.notes && (
                  <p className="mt-3 border-t border-[#ECEAE3] pt-3 text-xs leading-relaxed text-[#4A5750] dark:border-[#26302A] dark:text-[#B3C1B8]">
                    {batch.notes}
                  </p>
                )}
              </div>

              {/* Technical Specs */}
              <div className="rounded-xl border border-[#E4E2DC] bg-white p-4 dark:border-[#29332D] dark:bg-[#19201C]">
                <h3 className="font-display text-sm font-semibold text-[#1B3B2B] dark:text-[#EDF4F0]">
                  Board &amp; Lot Specifications
                </h3>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                  <div>
                    <dt className="text-[#68756E] dark:text-[#8E9D94]">
                      Sheet / Roll Size
                    </dt>
                    <dd className="font-mono mt-0.5 font-semibold text-[#17211C] dark:text-[#ECF1EE]">
                      {batch.lengthIn} × {batch.widthIn} in
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#68756E] dark:text-[#8E9D94]">
                      Available Lot
                    </dt>
                    <dd className="font-mono mt-0.5 font-semibold text-[#17211C] dark:text-[#ECF1EE]">
                      {formatKg(batch.weightKg)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#68756E] dark:text-[#8E9D94]">
                      Flute / Construction
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#17211C] dark:text-[#ECF1EE]">
                      {batch.fluteSpec}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#68756E] dark:text-[#8E9D94]">
                      Paper GSM Stack
                    </dt>
                    <dd className="font-mono mt-0.5 font-semibold text-[#17211C] dark:text-[#ECF1EE]">
                      {batch.gsmSpec}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#68756E] dark:text-[#8E9D94]">
                      Burst Strength
                    </dt>
                    <dd className="font-mono mt-0.5 font-semibold text-[#17211C] dark:text-[#ECF1EE]">
                      {batch.burstStrength}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#68756E] dark:text-[#8E9D94]">
                      Price Spread
                    </dt>
                    <dd className="font-mono mt-0.5 font-semibold text-[#C87D32] dark:text-[#E5994B]">
                      {formatPKR(batch.pricePerKgPkr)} vs {formatPKR(batch.newBoardPricePerKgPkr)} new
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Reuse Ideas */}
              <div className="rounded-xl border border-[#E4E2DC] bg-white p-4 dark:border-[#29332D] dark:bg-[#19201C]">
                <h3 className="font-display flex items-center gap-2 text-sm font-semibold text-[#1B3B2B] dark:text-[#EDF4F0]">
                  <Lightbulb
                    className="h-4 w-4 text-[#C87D32] dark:text-[#E5994B]"
                    aria-hidden="true"
                  />
                  <span>Recommended Workshop &amp; Seller Uses</span>
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#46544C] dark:text-[#C1CEC6]">
                  {batch.reuseIdeas.map((idea) => (
                    <li key={idea} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C87D32] dark:bg-[#E5994B]"
                      />
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Cost/Savings Calculator & Request Batch Form */}
            <div className="space-y-5 lg:col-span-6">
              {/* Cost & Savings Calculator */}
              <div className="rounded-xl border border-[#E4E2DC] bg-white p-5 dark:border-[#29332D] dark:bg-[#19201C]">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display flex items-center gap-2 text-base font-bold text-[#1B3B2B] dark:text-[#EDF4F0]">
                    <Calculator
                      className="h-4 w-4 text-[#C87D32] dark:text-[#E5994B]"
                      aria-hidden="true"
                    />
                    <span>Cost &amp; Savings Calculator</span>
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#C87D32] dark:text-[#E5994B]">
                    {batch.savingsPercent}% below new
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="calc-kg-input"
                      className="text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
                    >
                      Quantity Needed (kg)
                    </label>
                    <input
                      id="calc-kg-input"
                      type="number"
                      min={minOrderKg}
                      max={batch.weightKg}
                      value={safeKg}
                      onChange={(e) =>
                        setRequestedKg(
                          clampNumber(
                            Number(e.target.value),
                            minOrderKg,
                            batch.weightKg
                          )
                        )
                      }
                      className="font-mono min-h-[40px] w-28 rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3 text-right text-sm font-semibold text-[#17211C] focus:border-[#1B3B2B] focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE]"
                    />
                  </div>

                  <input
                    aria-label="Quantity slider in kilograms"
                    type="range"
                    min={minOrderKg}
                    max={batch.weightKg}
                    step={10}
                    value={safeKg}
                    onChange={(e) => setRequestedKg(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer accent-[#1B3B2B] dark:accent-[#56A87D]"
                  />

                  <div className="mt-1 flex justify-between font-mono text-[11px] text-[#68756E] dark:text-[#8E9D94]">
                    <span>Min {formatKg(minOrderKg)}</span>
                    <span>Max {formatKg(batch.weightKg)}</span>
                  </div>
                </div>

                <dl className="mt-4 space-y-2.5 border-t border-[#ECEAE3] pt-4 text-sm dark:border-[#26302A]">
                  <div className="flex items-baseline justify-between">
                    <dt className="text-xs text-[#5E6A63] dark:text-[#98A89E]">
                      Material Subtotal ({formatKg(safeKg)})
                    </dt>
                    <dd className="font-mono text-sm font-semibold text-[#17211C] tabular-nums dark:text-[#ECF1EE]">
                      {formatPKR(materialSubtotalPkr)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-xs text-[#5E6A63] dark:text-[#98A89E]">
                      {deliveryOption === 'Karachi Van Delivery'
                        ? `Karachi Van Delivery (${batch.pickupArea})`
                        : 'Gate Self-Pickup'}
                    </dt>
                    <dd className="font-mono text-xs font-semibold text-[#17211C] tabular-nums dark:text-[#ECF1EE]">
                      {deliveryFeePkr > 0 ? formatPKR(deliveryFeePkr) : 'PKR 0'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#ECEAE3] pt-2 dark:border-[#26302A]">
                    <dt className="text-xs font-semibold text-[#5E6A63] dark:text-[#98A89E]">
                      Combpack Estimated Total
                    </dt>
                    <dd className="font-mono text-lg font-bold text-[#1B3B2B] tabular-nums dark:text-[#ECF1EE]">
                      {formatPKR(totalCostPkr)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-xs text-[#5E6A63] dark:text-[#98A89E]">
                      Equivalent New-Board Cost
                    </dt>
                    <dd className="font-mono text-xs font-medium text-[#68756E] line-through tabular-nums dark:text-[#8E9D94]">
                      {formatPKR(newBoardEquivalentPkr)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between rounded-lg bg-[#EAF3EE] px-3 py-2 dark:bg-[#1D3125]">
                    <dt className="text-xs font-semibold text-[#1B3B2B] dark:text-[#B4E3C7]">
                      Your Net Savings
                    </dt>
                    <dd className="font-mono text-sm font-bold text-[#1B3B2B] tabular-nums dark:text-[#B4E3C7]">
                      {formatPKR(buyerSavingsPkr)}
                    </dd>
                  </div>
                  <p className="text-[11px] text-[#68756E] dark:text-[#8E9D94]">
                    Factory recovers{' '}
                    <span className="font-mono font-semibold text-[#C87D32] dark:text-[#E5994B]">
                      +{formatPKR(factoryUpliftAboveScrapPkr)}
                    </span>{' '}
                    above Karachi scrap-dealer raddi rate ({formatPKR(batch.scrapRatePerKgPkr)}/kg).
                  </p>
                </dl>
              </div>

              {/* Request Batch Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#E4E2DC] bg-white p-5 dark:border-[#29332D] dark:bg-[#19201C]"
              >
                <h3 className="font-display text-base font-bold text-[#1B3B2B] dark:text-[#EDF4F0]">
                  Request Batch Pickup
                </h3>
                <p className="mt-0.5 text-xs text-[#5E6A63] dark:text-[#98A89E]">
                  Lock your quantity at {formatPKR(batch.pricePerKgPkr)}/kg for direct gate collection.
                </p>

                {confirmationMessage && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#BBD8C7] bg-[#EAF3EE] p-3.5 text-xs leading-relaxed font-medium text-[#1B3B2B] dark:border-[#325943] dark:bg-[#1D3125] dark:text-[#BEEAD0]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{confirmationMessage}</span>
                  </div>
                )}

                <div className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor="req-buyer-name"
                      className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
                    >
                      Your Full Name <span className="text-[#C87D32]">*</span>
                    </label>
                    <input
                      id="req-buyer-name"
                      type="text"
                      required
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g. Bilal Ahmed"
                      className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3.5 text-sm text-[#17211C] placeholder-[#7B8680] focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
                    />
                    {errors.buyerName && (
                      <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                        {errors.buyerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="req-business-name"
                      className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
                    >
                      Business / Workshop Name{' '}
                      <span className="text-[#C87D32]">*</span>
                    </label>
                    <input
                      id="req-business-name"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Clifton Ceramics Studio"
                      className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3.5 text-sm text-[#17211C] placeholder-[#7B8680] focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
                    />
                    {errors.businessName && (
                      <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="req-phone"
                      className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
                    >
                      Phone / WhatsApp Number{' '}
                      <span className="text-[#C87D32]">*</span>
                    </label>
                    <input
                      id="req-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 1234567"
                      className="font-mono min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3.5 text-sm text-[#17211C] placeholder-[#7B8680] focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="req-delivery-option"
                        className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
                      >
                        Pickup / Delivery
                      </label>
                      <select
                        id="req-delivery-option"
                        value={deliveryOption}
                        onChange={(e) =>
                          setDeliveryOption(e.target.value as DeliveryOption)
                        }
                        className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3 text-xs font-medium text-[#17211C] focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
                      >
                        <option value="Self-Pickup (Gate)">
                          Self-Pickup (Gate · PKR 0)
                        </option>
                        <option value="Karachi Van Delivery">
                          Karachi Van Delivery (+{formatPKR(getZoneDeliveryFee(batch.pickupArea))})
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="req-payment-method"
                        className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
                      >
                        Payment Method
                      </label>
                      <select
                        id="req-payment-method"
                        value={paymentMethod}
                        onChange={(e) =>
                          setPaymentMethod(e.target.value as PaymentMethod)
                        }
                        className="min-h-[44px] w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3 text-xs font-medium text-[#17211C] focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
                      >
                        <option value="Cash on Delivery (COD)">
                          Cash on Delivery (COD)
                        </option>
                        <option value="Bank Transfer / Raast">
                          Bank Transfer / Raast
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="req-note"
                      className="mb-1 block text-xs font-semibold text-[#46544C] dark:text-[#B4C2B9]"
                    >
                      Pickup Timing or Cutting Note (Optional)
                    </label>
                    <textarea
                      id="req-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g. Sending Suzuki pickup tomorrow afternoon..."
                      className="w-full rounded-lg border border-[#DCD9D0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#17211C] placeholder-[#7B8680] focus:border-[#1B3B2B] focus:bg-white focus:outline-none dark:border-[#2E3A33] dark:bg-[#121714] dark:text-[#ECF1EE] dark:focus:border-[#62A882] dark:focus:bg-[#161D19]"
                    />
                  </div>

                  {errors.requestedKg && (
                    <p className="text-xs font-medium text-[#B93815] dark:text-[#F48B6E]">
                      {errors.requestedKg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#1B3B2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#142D21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87D32] dark:bg-[#2A5B42] dark:hover:bg-[#336E50]"
                  >
                    Submit Batch Request ({formatKg(safeKg)} · {formatPKR(totalCostPkr)})
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
