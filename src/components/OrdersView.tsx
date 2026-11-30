import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Download,
  Printer,
  ShoppingBag,
} from 'lucide-react';
import { OrderRecord, OrderStatus } from '../types/campuscart';
import {
  downloadOrderReceipt,
  formatINR,
  formatOrderTimestamp,
  getNextOrderStatus,
} from '../utils/storage';

interface OrdersViewProps {
  studentOrders: OrderRecord[];
  highlightedOrderId: string | null;
  onAdvanceOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
  onGoToCatalogue: () => void;
}

const ORDER_STAGES: OrderStatus[] = [
  'Order Placed',
  'Packing',
  'Out for Hostel Delivery',
];

export function OrdersView({
  studentOrders,
  highlightedOrderId,
  onAdvanceOrderStatus,
  onGoToCatalogue,
}: OrdersViewProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    highlightedOrderId ?? studentOrders[0]?.id ?? null,
  );

  useEffect(() => {
    if (highlightedOrderId) {
      setSelectedOrderId(highlightedOrderId);
    } else if (
      studentOrders.length > 0 &&
      !studentOrders.some((o) => o.id === selectedOrderId)
    ) {
      setSelectedOrderId(studentOrders[0].id);
    }
  }, [highlightedOrderId, studentOrders, selectedOrderId]);

  const activeOrder =
    studentOrders.find((o) => o.id === selectedOrderId) ??
    studentOrders[0] ??
    null;

  if (!activeOrder) {
    return (
      <section className="rounded-xl border border-[#E2E2DC] bg-white p-10 text-center">
        <ShoppingBag
          className="mx-auto h-8 w-8 text-[#7B837B]"
          aria-hidden="true"
        />
        <h1 className="mt-3 font-display text-2xl font-bold text-[#141714]">
          No hostel orders yet
        </h1>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-[#596059]">
          Place your first snacks, food, stationery, or room essentials order
          from the catalogue to track live hostel delivery stages and export
          digital receipts.
        </p>
        <button
          type="button"
          onClick={onGoToCatalogue}
          className="mt-5 min-h-[44px] rounded-lg bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3D25]"
        >
          Browse Campus Catalogue
        </button>
      </section>
    );
  }

  const currentStageIndex = ORDER_STAGES.indexOf(activeOrder.status);
  const nextStatus = getNextOrderStatus(activeOrder.status);

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col justify-between gap-2 border-b border-[#E5E5DF] pb-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#141714] sm:text-3xl">
            My Orders & Digital Receipts
          </h1>
          <p className="mt-0.5 text-sm text-[#596059]">
            Live campus status flags and printable receipts persisted across
            sessions.
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToCatalogue}
          className="self-start text-sm font-semibold text-[#0F5132] underline underline-offset-4 hover:text-[#0B3D25] sm:self-auto"
        >
          Order more essentials →
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Order History Selector (when student has 1+ orders) */}
        <aside
          aria-label="Your order history"
          className="no-print space-y-2.5 lg:col-span-4"
        >
          <p className="text-xs font-semibold text-[#596059]">
            Your Placed Orders ({studentOrders.length})
          </p>
          <div className="space-y-2">
            {studentOrders.map((order) => {
              const isSelected = order.id === activeOrder.id;
              return (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#0F5132] bg-[#F2F7F4]'
                      : 'border-[#E2E2DC] bg-white hover:border-[#C5C5BC]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-[#141714] tabular-nums">
                      {order.id}
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#141714] tabular-nums">
                      {formatINR(order.totalPayable)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#0F5132]">
                    {order.status}
                  </p>
                  <p className="mt-1 text-xs text-[#666D66]">
                    {order.deliveryWindowLabel} ·{' '}
                    {formatOrderTimestamp(order.createdAt)}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Active Order Live Status + Printable Digital Receipt */}
        <div className="space-y-6 lg:col-span-8">
          {/* Live Status Flags Panel */}
          <section
            aria-label="Live order status"
            className="no-print rounded-xl border border-[#E2E2DC] bg-white p-5 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-[#596059]">
                  Order <span className="font-mono">{activeOrder.id}</span> ·{' '}
                  {activeOrder.deliveryWindowLabel} (
                  {activeOrder.deliveryTimeRange})
                </p>
                <h2 className="mt-0.5 font-display text-xl font-bold text-[#141714]">
                  Status: {activeOrder.status}
                </h2>
              </div>

              {nextStatus ? (
                <button
                  type="button"
                  onClick={() =>
                    onAdvanceOrderStatus(activeOrder.id, nextStatus)
                  }
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#0F5132] bg-[#F2F7F4] px-3.5 py-2 text-xs font-semibold text-[#0F5132] transition-colors hover:bg-[#E1ECE5] whitespace-nowrap"
                >
                  <span>Advance to “{nextStatus}”</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <span className="text-xs font-semibold text-[#0F5132]">
                  Dispatched to {activeOrder.hostelBlock}
                </span>
              )}
            </div>

            {/* 3-Stage Status Stepper */}
            <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ORDER_STAGES.map((stage, idx) => {
                const completed = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                const stageTimestamp = activeOrder.statusHistory[stage];
                return (
                  <li
                    key={stage}
                    className={`rounded-lg border p-3.5 ${
                      isCurrent
                        ? 'border-[#0F5132] bg-[#F2F7F4]'
                        : completed
                          ? 'border-[#D6E2DA] bg-[#FAFBF9]'
                          : 'border-[#EAEAE3] bg-[#FCFCFA]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                          completed
                            ? 'bg-[#0F5132] text-white'
                            : 'bg-[#E5E5DF] text-[#666D66]'
                        }`}
                      >
                        {completed ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          idx + 1
                        )}
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          completed ? 'text-[#141714]' : 'text-[#7A817A]'
                        }`}
                      >
                        {stage}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-[11px] text-[#666D66] tabular-nums">
                      {stageTimestamp
                        ? formatOrderTimestamp(stageTimestamp)
                        : 'Pending'}
                    </p>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Clean Printable / Downloadable Digital Receipt */}
          <section
            id="printable-receipt"
            aria-label="Digital order receipt"
            className="rounded-xl border border-[#DFDFD8] bg-white p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5DF] pb-5">
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-[#141714]">
                  CampusCart
                </p>
                <p className="mt-0.5 text-xs text-[#596059]">
                  DGU Venture Quest · Digital Hostel Order Receipt
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-base font-semibold text-[#141714] tabular-nums">
                  {activeOrder.id}
                </p>
                <p className="text-xs font-semibold text-[#0F5132]">
                  {activeOrder.paymentStatus} · {activeOrder.paymentMethod}
                </p>
              </div>
            </div>

            {/* Metadata Grid */}
            <dl className="mt-5 grid grid-cols-1 gap-3 border-b border-[#F0F0EA] pb-5 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-[#666D66]">Student</dt>
                <dd className="mt-0.5 font-semibold text-[#141714]">
                  {activeOrder.customerName} ({activeOrder.customerEmail})
                </dd>
              </div>
              <div>
                <dt className="text-[#666D66]">Hostel Delivery Point</dt>
                <dd className="mt-0.5 font-semibold text-[#141714]">
                  {activeOrder.hostelBlock} · Room {activeOrder.roomNumber}
                </dd>
              </div>
              <div>
                <dt className="text-[#666D66]">Delivery Window</dt>
                <dd className="mt-0.5 font-semibold text-[#141714]">
                  {activeOrder.deliveryWindowLabel} (
                  {activeOrder.deliveryTimeRange})
                </dd>
              </div>
              <div>
                <dt className="text-[#666D66]">Order Timestamp</dt>
                <dd className="mt-0.5 font-mono font-medium text-[#141714] tabular-nums">
                  {formatOrderTimestamp(activeOrder.createdAt)}
                </dd>
              </div>
              {activeOrder.deliveryNote && (
                <div className="sm:col-span-2">
                  <dt className="text-[#666D66]">Drop Instructions</dt>
                  <dd className="mt-0.5 font-medium text-[#141714]">
                    {activeOrder.deliveryNote}
                  </dd>
                </div>
              )}
            </dl>

            {/* Line Items Table */}
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#141714] text-xs text-[#596059]">
                    <th className="pb-2 font-semibold">Item</th>
                    <th className="pb-2 text-right font-semibold">Qty</th>
                    <th className="pb-2 text-right font-semibold">Price</th>
                    <th className="pb-2 text-right font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEFE9]">
                  {activeOrder.items.map((item) => (
                    <tr key={item.productId}>
                      <td className="py-3 pr-3">
                        <p className="font-semibold text-[#141714]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#666D66]">
                          {item.category} · {item.unitLabel}
                        </p>
                      </td>
                      <td className="py-3 text-right font-mono text-xs text-[#2E332E] tabular-nums">
                        {item.quantity}
                      </td>
                      <td className="py-3 text-right font-mono text-xs text-[#2E332E] tabular-nums">
                        {formatINR(item.unitPrice)}
                      </td>
                      <td className="py-3 text-right font-mono text-sm font-semibold text-[#141714] tabular-nums">
                        {formatINR(item.lineTotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals Summary */}
            <div className="mt-5 space-y-1.5 border-t border-[#E5E5DF] pt-4 text-sm">
              <div className="flex justify-between text-[#4A504A]">
                <span>Items Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatINR(activeOrder.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#4A504A]">
                <span>Flat Campus Convenience Fee</span>
                <span className="font-mono tabular-nums">
                  {formatINR(activeOrder.convenienceFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#141714] pt-2.5 text-base font-bold text-[#141714]">
                <span>Total Paid</span>
                <span className="font-mono tabular-nums">
                  {formatINR(activeOrder.totalPayable)}
                </span>
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-[#F2F7F4] px-4 py-3 text-xs text-[#0F5132]">
              Estimated ~{activeOrder.estimatedTimeSavedMins} minutes saved
              compared to walking off-campus ·{' '}
              {formatINR(activeOrder.estimatedMoneySaved)} saved vs. external
              delivery fees.
            </div>

            {/* Deliverable Export Actions */}
            <div className="no-print mt-6 flex flex-wrap items-center gap-3 border-t border-[#F0F0EA] pt-5">
              <button
                type="button"
                onClick={() => downloadOrderReceipt(activeOrder)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F5132] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D25]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Digital Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4D4CC] bg-white px-4 py-2.5 text-sm font-semibold text-[#141714] transition-colors hover:bg-[#F5F5F0]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print Receipt</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
