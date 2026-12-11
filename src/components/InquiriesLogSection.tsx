import { ClipboardList, Clock, CheckCircle2 } from 'lucide-react';
import { BatchInquiry } from '../types';
import { formatKg, formatPKR } from '../utils/sanitize';

interface InquiriesLogSectionProps {
  inquiries: BatchInquiry[];
}

function StatusLabel({ status }: { status: BatchInquiry['status'] }) {
  const isPending = status === 'Pending Pickup';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
        isPending
          ? 'border-[#C9DFD3] bg-[#EAF3EE] text-[#1B3B2B] dark:border-[#2E4D3B] dark:bg-[#1E3327] dark:text-[#AEE0C3]'
          : 'border-[#EED7BA] bg-[#FBF3E8] text-[#8A4F16] dark:border-[#4D361E] dark:bg-[#332414] dark:text-[#F0B475]'
      }`}
    >
      {isPending ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}

function formatDateShort(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function InquiriesLogSection({ inquiries }: InquiriesLogSectionProps) {
  return (
    <section
      id="inquiries"
      aria-labelledby="inquiries-heading"
      className="border-t border-[#E4E2DC] bg-[#F4F2EC]/70 py-10 sm:py-14 dark:border-[#252E28] dark:bg-[#141A16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="inquiries-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1B3B2B] sm:text-3xl dark:text-[#EDF4F0]"
            >
              Inquiries Log
            </h2>
            <p className="mt-1 text-sm text-[#55635B] dark:text-[#A4B3AA]">
              Live pickup requests submitted by Karachi workshops, D2C brands, and print converters.
            </p>
          </div>
          <p className="font-mono text-xs font-semibold text-[#5E6A63] tabular-nums dark:text-[#98A89E]">
            {inquiries.length} {inquiries.length === 1 ? 'request' : 'requests'} logged
          </p>
        </div>

        {inquiries.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#D1CEC4] bg-white px-6 py-12 text-center dark:border-[#323F37] dark:bg-[#19201C]">
            <ClipboardList
              className="h-7 w-7 text-[#68756E] dark:text-[#8E9D94]"
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-semibold text-[#1B3B2B] dark:text-[#ECF1EE]">
              No batch requests logged yet
            </p>
            <p className="mt-1 text-xs text-[#5E6A63] dark:text-[#98A89E]">
              Open any batch above to calculate savings and submit a pickup inquiry.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="mt-6 space-y-3 md:hidden">
              {inquiries.map((inq) => (
                <article
                  key={inq.id}
                  className="rounded-xl border border-[#E4E2DC] bg-white p-4 dark:border-[#29332D] dark:bg-[#19201C]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#C87D32] dark:text-[#E5994B]">
                      {inq.id} · {inq.batchId}
                    </span>
                    <StatusLabel status={inq.status} />
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-[#1B3B2B] dark:text-[#ECF1EE]">
                    {inq.batchTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5E6A63] dark:text-[#98A89E]">
                    {inq.businessName} ({inq.buyerName}) · {inq.pickupArea}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#46544C] dark:text-[#B4C2B9]">
                    {inq.deliveryOption ?? 'Self-Pickup (Gate)'} ·{' '}
                    {inq.paymentMethod ?? 'Cash on Delivery (COD)'}
                  </p>
                  <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-[#ECEAE3] pt-3 text-xs dark:border-[#26302A]">
                    <div>
                      <dt className="text-[#68756E] dark:text-[#8E9D94]">
                        Requested Qty
                      </dt>
                      <dd className="font-mono mt-0.5 font-semibold text-[#17211C] tabular-nums dark:text-[#ECF1EE]">
                        {formatKg(inq.requestedKg)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#68756E] dark:text-[#8E9D94]">
                        Estimated Total
                      </dt>
                      <dd className="font-mono mt-0.5 font-semibold text-[#1B3B2B] tabular-nums dark:text-[#AEE0C3]">
                        {formatPKR(inq.estimatedTotalPkr)}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="mt-6 hidden overflow-hidden rounded-xl border border-[#E4E2DC] bg-white md:block dark:border-[#29332D] dark:bg-[#19201C]">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E4E2DC] bg-[#FAF9F6] text-xs font-semibold text-[#55635B] dark:border-[#26302A] dark:bg-[#151B18] dark:text-[#98A89E]">
                      <th scope="col" className="px-4 py-3.5">
                        Inquiry
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Batch &amp; Pickup Zone
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Buyer &amp; Workshop
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right">
                        Quantity
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right">
                        Total (PKR)
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right">
                        Buyer Savings
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEAE3] dark:divide-[#242D28]">
                    {inquiries.map((inq) => (
                      <tr
                        key={inq.id}
                        className="transition-colors hover:bg-[#FAF9F6] dark:hover:bg-[#1F2722]"
                      >
                        <td className="px-4 py-3.5 align-top">
                          <div className="font-mono text-xs font-semibold text-[#1B3B2B] dark:text-[#ECF1EE]">
                            {inq.id}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#68756E] dark:text-[#8E9D94]">
                            {formatDateShort(inq.submittedAt)}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <div className="font-medium text-[#17211C] dark:text-[#ECF1EE]">
                            {inq.batchTitle}
                          </div>
                          <div className="mt-0.5 text-xs text-[#5E6A63] dark:text-[#98A89E]">
                            <span className="font-mono">{inq.batchId}</span> · {inq.pickupArea}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <div className="font-medium text-[#17211C] dark:text-[#ECF1EE]">
                            {inq.businessName}
                          </div>
                          <div className="mt-0.5 text-xs text-[#5E6A63] dark:text-[#98A89E]">
                            {inq.buyerName} · <span className="font-mono">{inq.phone}</span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#68756E] dark:text-[#8E9D94]">
                            {inq.deliveryOption ?? 'Self-Pickup (Gate)'} ·{' '}
                            {inq.paymentMethod ?? 'Cash on Delivery (COD)'}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right align-top font-mono font-semibold text-[#17211C] tabular-nums dark:text-[#ECF1EE]">
                          {formatKg(inq.requestedKg)}
                        </td>
                        <td className="px-4 py-3.5 text-right align-top font-mono font-semibold text-[#1B3B2B] tabular-nums dark:text-[#AEE0C3]">
                          {formatPKR(inq.estimatedTotalPkr)}
                        </td>
                        <td className="px-4 py-3.5 text-right align-top font-mono font-semibold text-[#C87D32] tabular-nums dark:text-[#E5994B]">
                          {formatPKR(inq.estimatedSavingsPkr)}
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <StatusLabel status={inq.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
