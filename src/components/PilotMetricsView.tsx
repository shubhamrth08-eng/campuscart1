import { Download } from 'lucide-react';
import { OrderRecord, OrderStatus } from '../types/campuscart';
import {
  computePilotMetrics,
  downloadPilotCsv,
  formatINR,
  formatOrderTimestamp,
} from '../utils/storage';

interface PilotMetricsViewProps {
  allOrders: OrderRecord[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const STATUS_OPTIONS: OrderStatus[] = [
  'Order Placed',
  'Packing',
  'Out for Hostel Delivery',
];

export function PilotMetricsView({
  allOrders,
  onUpdateOrderStatus,
}: PilotMetricsViewProps) {
  const metrics = computePilotMetrics(allOrders);
  const totalHoursSaved = (metrics.totalTimeSavedMins / 60).toFixed(1);
  const maxHostelCount = Math.max(
    1,
    ...metrics.hostelCounts.map((h) => h.count),
  );
  const maxWindowCount = Math.max(
    1,
    ...metrics.windowCounts.map((w) => w.count),
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5DF] pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-[#0F5132]">
            Founder & Admin Validation View · DGU Venture Quest
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#141714] sm:text-3xl">
            Venture Pilot Metrics
          </h1>
          <p className="mt-1 text-sm text-[#596059]">
            Live demand validation tracker updated automatically whenever a
            student places an order.
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadPilotCsv(allOrders)}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 self-start rounded-lg border border-[#D4D4CC] bg-white px-4 py-2 text-sm font-semibold text-[#141714] transition-colors hover:bg-[#F3F3EE] sm:self-auto whitespace-nowrap"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Export Pilot CSV</span>
        </button>
      </div>

      {/* 4-Column KPI Strip */}
      <section
        aria-label="Key pilot validation metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="rounded-xl border border-[#E2E2DC] bg-white p-5">
          <p className="text-xs font-medium text-[#596059]">Total Paid Orders</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#141714] tabular-nums">
            {metrics.totalPaidOrders}
          </p>
          <p className="mt-1 text-xs text-[#666D66] tabular-nums">
            {formatINR(metrics.grossVolume)} total gross order value
          </p>
        </div>

        <div className="rounded-xl border border-[#CFE0D5] bg-[#F2F7F4] p-5">
          <p className="text-xs font-semibold text-[#0F5132]">
            Repeat Customers (30-Day Target)
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#141714] tabular-nums">
            {metrics.repeatCustomerCount}{' '}
            <span className="text-lg font-medium text-[#596059]">
              / {metrics.repeatTarget}
            </span>
          </p>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#DCE9E1]">
            <div
              className="h-full rounded-full bg-[#0F5132] transition-all duration-300"
              style={{ width: `${metrics.repeatProgressPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-[#3C5145] tabular-nums">
            {metrics.repeatProgressPercent}% of 25-student goal ·{' '}
            {metrics.repeatRatePercent}% repeat rate
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E2DC] bg-white p-5">
          <p className="text-xs font-medium text-[#596059]">
            Student Time Saved
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#141714] tabular-nums">
            {totalHoursSaved} hrs
          </p>
          <p className="mt-1 text-xs text-[#666D66] tabular-nums">
            {metrics.totalTimeSavedMins.toLocaleString('en-IN')} mins saved vs.
            off-campus walks
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E2DC] bg-white p-5">
          <p className="text-xs font-medium text-[#596059]">
            Convenience Fees Collected
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#141714] tabular-nums">
            {formatINR(metrics.totalConvenienceFees)}
          </p>
          <p className="mt-1 text-xs text-[#666D66] tabular-nums">
            Across {metrics.uniqueCustomers} unique DGU hostel students
          </p>
        </div>
      </section>

      {/* Demand Breakdown by Delivery Window & Hostel Block */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#E2E2DC] bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-[#141714]">
            Demand by Delivery Window
          </h2>
          <p className="mt-0.5 text-xs text-[#596059]">
            Validates peak demand between lectures vs. curfew hours
          </p>

          <div className="mt-5 space-y-4">
            {metrics.windowCounts.map((item) => {
              const pct = Math.round((item.count / maxWindowCount) * 100);
              return (
                <div key={item.label}>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-semibold text-[#141714]">
                      {item.label}{' '}
                      <span className="font-normal text-[#666D66]">
                        · Flat {formatINR(item.fee)}
                      </span>
                    </span>
                    <span className="font-mono font-semibold text-[#141714] tabular-nums">
                      {item.count} orders
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEFE9]">
                    <div
                      className="h-full rounded-full bg-[#0F5132]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E2DC] bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-[#141714]">
            Orders by DGU Hostel Block
          </h2>
          <p className="mt-0.5 text-xs text-[#596059]">
            Guides batching density for campus student runners
          </p>

          <div className="mt-5 space-y-3.5">
            {metrics.hostelCounts.map((item) => {
              const pct = Math.round((item.count / maxHostelCount) * 100);
              return (
                <div key={item.hostelBlock}>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-[#141714]">
                      {item.hostelBlock}
                    </span>
                    <span className="font-mono font-semibold text-[#141714] tabular-nums">
                      {item.count}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEFE9]">
                    <div
                      className="h-full rounded-full bg-[#2F684A]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Pilot Order Log & Status Management Table */}
      <section className="rounded-xl border border-[#E2E2DC] bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-[#EFEFE9] p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-display text-lg font-bold text-[#141714]">
              Pilot Order Timestamps & Operations Log
            </h2>
            <p className="mt-0.5 text-xs text-[#596059]">
              Update any order&apos;s live status flag below — changes sync
              immediately to the student&apos;s order view.
            </p>
          </div>
          <span className="font-mono text-xs text-[#596059] tabular-nums">
            Showing {allOrders.length} paid orders
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E5DF] bg-[#FAF9F6] text-[#596059]">
                <th className="px-5 py-3 font-semibold">Order ID</th>
                <th className="px-4 py-3 font-semibold">Timestamp</th>
                <th className="px-4 py-3 font-semibold">Student & Hostel</th>
                <th className="px-4 py-3 font-semibold">Slot</th>
                <th className="px-4 py-3 text-right font-semibold">Paid</th>
                <th className="px-5 py-3 font-semibold">Live Status Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0EA]">
              {allOrders.map((order) => {
                const customerOrdersCount =
                  metrics.customerOrderCounts[
                    order.customerEmail.toLowerCase()
                  ] ?? 1;
                return (
                  <tr
                    key={order.id}
                    className="transition-colors hover:bg-[#FAFBF9]"
                  >
                    <td className="px-5 py-3.5 font-mono font-semibold text-[#141714] tabular-nums">
                      {order.id}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[#525852] tabular-nums whitespace-nowrap">
                      {formatOrderTimestamp(order.createdAt)}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#141714]">
                        {order.customerName}
                        {customerOrdersCount >= 2 && (
                          <span className="ml-1.5 font-medium text-[#0F5132]">
                            · Repeat ({customerOrdersCount}×)
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-[#666D66]">
                        {order.hostelBlock} · Room {order.roomNumber}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-[#2E332E]">
                      <p className="font-medium">{order.deliveryWindowLabel}</p>
                      <p className="text-[#666D66]">
                        {order.items.reduce((s, i) => s + i.quantity, 0)} items
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#141714] tabular-nums">
                      {formatINR(order.totalPayable)}
                    </td>
                    <td className="px-5 py-3.5">
                      <select
                        aria-label={`Order status for ${order.id}`}
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(
                            order.id,
                            e.target.value as OrderStatus,
                          )
                        }
                        className="rounded-lg border border-[#D4D4CC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#141714] focus:border-[#0F5132] focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
