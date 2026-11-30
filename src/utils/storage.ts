import {
  DELIVERY_WINDOWS,
  EXTERNAL_APP_TYPICAL_FEE,
  PILOT_REPEAT_CUSTOMER_TARGET,
  PRODUCTS,
  SEED_PILOT_ORDERS,
  SEED_USERS,
} from '../data/catalog';
import {
  AppSession,
  CartItem,
  DeliveryWindowId,
  OrderRecord,
  OrderStatus,
  UserProfile,
} from '../types/campuscart';

const USERS_KEY = 'campuscart_users_v1';
const SESSION_KEY = 'campuscart_session_v1';
const ORDERS_KEY = 'campuscart_orders_v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadUsers(): UserProfile[] {
  const stored = safeParse<UserProfile[] | null>(
    localStorage.getItem(USERS_KEY),
    null,
  );
  if (!stored || stored.length === 0) {
    localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
    return SEED_USERS;
  }
  return stored;
}

export function saveUsers(users: UserProfile[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function loadSession(): AppSession | null {
  return safeParse<AppSession | null>(localStorage.getItem(SESSION_KEY), null);
}

export function saveSession(session: AppSession | null): void {
  if (!session) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function loadOrders(): OrderRecord[] {
  const stored = safeParse<OrderRecord[] | null>(
    localStorage.getItem(ORDERS_KEY),
    null,
  );
  if (!stored || stored.length === 0) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(SEED_PILOT_ORDERS));
    return SEED_PILOT_ORDERS;
  }
  return stored;
}

export function saveOrders(orders: OrderRecord[]): void {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function createInitialSession(email: string): AppSession {
  return {
    email: email.toLowerCase(),
    loggedInAt: new Date().toISOString(),
    activeTab: 'catalogue',
    selectedCategory: 'All',
    selectedWindowId: 'between-classes',
    paymentMethod: 'UPI on Delivery',
    deliveryNote: '',
    welcomeDismissed: false,
    cart: [],
  };
}

export interface CartCalculation {
  itemCount: number;
  subtotal: number;
  convenienceFee: number;
  totalPayable: number;
  estimatedTimeSavedMins: number;
  estimatedMoneySaved: number;
  window: (typeof DELIVERY_WINDOWS)[number];
}

export function calculateCartTotals(
  cart: CartItem[],
  windowId: DeliveryWindowId,
): CartCalculation {
  const win =
    DELIVERY_WINDOWS.find((w) => w.id === windowId) ?? DELIVERY_WINDOWS[0];

  let itemCount = 0;
  let subtotal = 0;
  const categories = new Set<string>();

  for (const entry of cart) {
    const prod = PRODUCTS.find((p) => p.id === entry.productId);
    if (!prod || entry.quantity <= 0) continue;
    itemCount += entry.quantity;
    subtotal += prod.price * entry.quantity;
    categories.add(prod.category);
  }

  const convenienceFee = itemCount > 0 ? win.fee : 0;
  const totalPayable = subtotal + convenienceFee;
  const estimatedTimeSavedMins =
    itemCount > 0 ? Math.min(45, 25 + categories.size * 4) : 0;
  const estimatedMoneySaved =
    itemCount > 0 ? Math.max(0, EXTERNAL_APP_TYPICAL_FEE - win.fee) : 0;

  return {
    itemCount,
    subtotal,
    convenienceFee,
    totalPayable,
    estimatedTimeSavedMins,
    estimatedMoneySaved,
    window: win,
  };
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatOrderTimestamp(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function getNextOrderStatus(current: OrderStatus): OrderStatus | null {
  if (current === 'Order Placed') return 'Packing';
  if (current === 'Packing') return 'Out for Hostel Delivery';
  return null;
}

export interface PilotMetricsSummary {
  totalPaidOrders: number;
  grossVolume: number;
  totalConvenienceFees: number;
  uniqueCustomers: number;
  repeatCustomerCount: number;
  repeatTarget: number;
  repeatProgressPercent: number;
  repeatRatePercent: number;
  totalTimeSavedMins: number;
  customerOrderCounts: Record<string, number>;
  windowCounts: { label: string; count: number; fee: number }[];
  hostelCounts: { hostelBlock: string; count: number }[];
}

export function computePilotMetrics(
  orders: OrderRecord[],
): PilotMetricsSummary {
  const paidOrders = orders.filter((o) => o.paymentStatus === 'Paid');
  const thirtyDaysCutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;

  const customerOrderCounts: Record<string, number> = {};
  const customerOrderCounts30d: Record<string, number> = {};
  const windowMap = new Map<string, { label: string; count: number; fee: number }>();
  const hostelMap = new Map<string, number>();

  for (const w of DELIVERY_WINDOWS) {
    windowMap.set(w.id, { label: w.label, count: 0, fee: w.fee });
  }

  let grossVolume = 0;
  let totalConvenienceFees = 0;
  let totalTimeSavedMins = 0;

  for (const order of paidOrders) {
    const email = order.customerEmail.toLowerCase();
    customerOrderCounts[email] = (customerOrderCounts[email] ?? 0) + 1;

    if (new Date(order.createdAt).getTime() >= thirtyDaysCutoff) {
      customerOrderCounts30d[email] = (customerOrderCounts30d[email] ?? 0) + 1;
    }

    grossVolume += order.totalPayable;
    totalConvenienceFees += order.convenienceFee;
    totalTimeSavedMins += order.estimatedTimeSavedMins;

    const existingWin = windowMap.get(order.deliveryWindowId);
    if (existingWin) {
      existingWin.count += 1;
    }

    hostelMap.set(
      order.hostelBlock,
      (hostelMap.get(order.hostelBlock) ?? 0) + 1,
    );
  }

  const uniqueCustomers = Object.keys(customerOrderCounts).length;
  const repeatCustomerCount = Object.values(customerOrderCounts30d).filter(
    (count) => count >= 2,
  ).length;
  const repeatProgressPercent = Math.min(
    100,
    Math.round((repeatCustomerCount / PILOT_REPEAT_CUSTOMER_TARGET) * 100),
  );
  const repeatRatePercent =
    uniqueCustomers > 0
      ? Math.round((repeatCustomerCount / uniqueCustomers) * 100)
      : 0;

  const hostelCounts = Array.from(hostelMap.entries())
    .map(([hostelBlock, count]) => ({ hostelBlock, count }))
    .sort((a, b) => b.count - a.count);

  return {
    totalPaidOrders: paidOrders.length,
    grossVolume,
    totalConvenienceFees,
    uniqueCustomers,
    repeatCustomerCount,
    repeatTarget: PILOT_REPEAT_CUSTOMER_TARGET,
    repeatProgressPercent,
    repeatRatePercent,
    totalTimeSavedMins,
    customerOrderCounts,
    windowCounts: Array.from(windowMap.values()),
    hostelCounts,
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function downloadOrderReceipt(order: OrderRecord): void {
  const rowsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #e5e5e0;">
          <div style="font-weight:600;color:#141714;">${escapeHtml(item.name)}</div>
          <div style="font-size:12px;color:#5c615c;">${escapeHtml(item.unitLabel)} × ${item.quantity}</div>
        </td>
        <td style="padding:10px 0;border-bottom:1px solid #e5e5e0;text-align:right;font-family:monospace;font-weight:600;">
          ₹${item.lineTotal}
        </td>
      </tr>`,
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>CampusCart Receipt ${escapeHtml(order.id)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #f8f8f5; color: #141714; padding: 32px 16px; margin: 0; }
    .card { max-width: 520px; margin: 0 auto; background: #fff; border: 1px solid #deded8; border-radius: 12px; padding: 28px; }
    .meta { font-size: 13px; color: #5c615c; line-height: 1.6; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid #e5e5e0;padding-bottom:16px;">
      <div>
        <div style="font-size:20px;font-weight:700;letter-spacing:-0.02em;">CampusCart</div>
        <div style="font-size:12px;color:#5c615c;margin-top:2px;">DGU Venture Quest · Campus Hostel Delivery</div>
      </div>
      <div class="mono" style="text-align:right;font-size:13px;">
        <div style="font-weight:700;">${escapeHtml(order.id)}</div>
        <div style="color:#0f5132;font-weight:600;">${escapeHtml(order.paymentStatus)}</div>
      </div>
    </div>

    <div class="meta" style="margin-top:16px;">
      <div><strong>Student:</strong> ${escapeHtml(order.customerName)} (${escapeHtml(order.customerEmail)})</div>
      <div><strong>Hostel Drop:</strong> ${escapeHtml(order.hostelBlock)} · Room ${escapeHtml(order.roomNumber)}</div>
      <div><strong>Delivery Slot:</strong> ${escapeHtml(order.deliveryWindowLabel)} (${escapeHtml(order.deliveryTimeRange)})</div>
      <div><strong>Order Placed:</strong> ${escapeHtml(formatOrderTimestamp(order.createdAt))}</div>
      <div><strong>Current Status:</strong> ${escapeHtml(order.status)}</div>
      <div><strong>Payment Mode:</strong> ${escapeHtml(order.paymentMethod)}</div>
      ${order.deliveryNote ? `<div><strong>Drop Note:</strong> ${escapeHtml(order.deliveryNote)}</div>` : ''}
    </div>

    <table>
      <thead>
        <tr style="border-bottom:1px solid #141714;">
          <th style="text-align:left;padding-bottom:8px;font-size:12px;color:#5c615c;">Item</th>
          <th style="text-align:right;padding-bottom:8px;font-size:12px;color:#5c615c;">Amount</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    <div style="margin-top:16px;font-size:14px;line-height:1.9;">
      <div style="display:flex;justify-content:space-between;"><span>Items Subtotal</span><span class="mono">₹${order.subtotal}</span></div>
      <div style="display:flex;justify-content:space-between;"><span>Flat Campus Convenience Fee</span><span class="mono">₹${order.convenienceFee}</span></div>
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:16px;border-top:1px solid #141714;padding-top:10px;margin-top:6px;">
        <span>Total Payable</span><span class="mono">₹${order.totalPayable}</span>
      </div>
    </div>

    <div style="margin-top:18px;padding:12px 14px;background:#f2f5f2;border-radius:8px;font-size:12px;color:#0f5132;">
      Estimated ~${order.estimatedTimeSavedMins} mins saved vs. walking off-campus · ₹${order.estimatedMoneySaved} saved vs. external delivery apps.
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `CampusCart-Receipt-${order.id}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadPilotCsv(orders: OrderRecord[]): void {
  const headers = [
    'Order ID',
    'Timestamp',
    'Student Name',
    'College Email',
    'Hostel Block',
    'Room Number',
    'Delivery Window',
    'Items Count',
    'Subtotal (INR)',
    'Convenience Fee (INR)',
    'Total Paid (INR)',
    'Time Saved (Mins)',
    'Status',
  ];

  const rows = orders.map((o) => [
    o.id,
    o.createdAt,
    o.customerName,
    o.customerEmail,
    o.hostelBlock,
    o.roomNumber,
    o.deliveryWindowLabel,
    String(o.items.reduce((s, i) => s + i.quantity, 0)),
    String(o.subtotal),
    String(o.convenienceFee),
    String(o.totalPayable),
    String(o.estimatedTimeSavedMins),
    o.status,
  ]);

  const csvContent = [headers, ...rows]
    .map((cols) =>
      cols.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(','),
    )
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `CampusCart-DGU-Pilot-Orders-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
