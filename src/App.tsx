import { useEffect, useMemo, useState } from 'react';
import { AuthGate } from './components/AuthGate';
import { CartDrawer } from './components/CartDrawer';
import { CatalogueView } from './components/CatalogueView';
import { OrdersView } from './components/OrdersView';
import { PilotMetricsView } from './components/PilotMetricsView';
import { TopBar } from './components/TopBar';
import {
  DELIVERY_WINDOWS,
  encodeLocalCredential,
  PRODUCTS,
} from './data/catalog';
import {
  AppSession,
  AppTab,
  DeliveryWindowId,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
  ProductCategory,
  UserProfile,
} from './types/campuscart';
import {
  calculateCartTotals,
  createInitialSession,
  loadOrders,
  loadSession,
  loadUsers,
  saveOrders,
  saveSession,
  saveUsers,
} from './utils/storage';

export default function App() {
  const [users, setUsers] = useState<UserProfile[]>(() => loadUsers());
  const [session, setSession] = useState<AppSession | null>(() =>
    loadSession(),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadOrders());
  const [cartOpen, setCartOpen] = useState(false);
  const [highlightedOrderId, setHighlightedOrderId] = useState<string | null>(
    null,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist users, session, and orders cleanly to localStorage
  useEffect(() => {
    saveUsers(users);
  }, [users]);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const currentUser = useMemo(() => {
    if (!session) return null;
    return (
      users.find(
        (u) => u.email.toLowerCase() === session.email.toLowerCase(),
      ) ?? null
    );
  }, [session, users]);

  // If session points to a missing profile, reset cleanly back to auth gate
  useEffect(() => {
    if (session && !currentUser) {
      setSession(null);
    }
  }, [session, currentUser]);

  const handleSignUp = (payload: {
    fullName: string;
    email: string;
    hostelBlock: string;
    roomNumber: string;
    password: string;
  }): string | null => {
    if (payload.fullName.length < 2) {
      return 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return 'Enter a valid college email ID (e.g., name@dgu.ac.in).';
    }
    if (payload.roomNumber.length < 1) {
      return 'Please enter your hostel room number.';
    }
    if (payload.password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }

    const exists = users.some(
      (u) => u.email.toLowerCase() === payload.email.toLowerCase(),
    );
    if (exists) {
      return 'An account with this college email already exists. Switch to Log In.';
    }

    const newUser: UserProfile = {
      fullName: payload.fullName,
      email: payload.email.toLowerCase(),
      hostelBlock: payload.hostelBlock,
      roomNumber: payload.roomNumber,
      passwordHash: encodeLocalCredential(payload.password),
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);
    setSession(createInitialSession(newUser.email));
    setHighlightedOrderId(null);
    showToast(`Welcome to CampusCart, ${newUser.fullName.split(' ')[0]}.`);
    return null;
  };

  const handleLogin = (payload: {
    email: string;
    password: string;
  }): string | null => {
    if (!payload.email || !payload.password) {
      return 'Enter both your college email ID and password.';
    }

    const matched = users.find(
      (u) => u.email.toLowerCase() === payload.email.toLowerCase(),
    );
    if (!matched) {
      return 'No account found for this email. Create a student account first.';
    }

    if (matched.passwordHash !== encodeLocalCredential(payload.password)) {
      return 'Incorrect password. Please try again.';
    }

    setSession(createInitialSession(matched.email));
    setHighlightedOrderId(null);
    showToast(`Signed in as ${matched.fullName}.`);
    return null;
  };

  const handleLogout = () => {
    setCartOpen(false);
    setHighlightedOrderId(null);
    setSession(null);
  };

  const updateSession = (patch: Partial<AppSession>) => {
    setSession((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const handleAddToCart = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || product.status === 'Out of Stock') return;

    setSession((prev) => {
      if (!prev) return prev;
      const existing = prev.cart.find((c) => c.productId === productId);
      const nextCart = existing
        ? prev.cart.map((c) =>
            c.productId === productId ? { ...c, quantity: c.quantity + 1 } : c,
          )
        : [...prev.cart, { productId, quantity: 1 }];
      return { ...prev, cart: nextCart };
    });
    showToast(`Added ${product.name} to bag`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setSession((prev) => {
      if (!prev) return prev;
      const nextCart = prev.cart
        .map((c) =>
          c.productId === productId ? { ...c, quantity: c.quantity + delta } : c,
        )
        .filter((c) => c.quantity > 0);
      return { ...prev, cart: nextCart };
    });
  };

  const handleRemoveItem = (productId: string) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        cart: prev.cart.filter((c) => c.productId !== productId),
      };
    });
  };

  const handlePlaceOrder = (payload: {
    hostelBlock: string;
    roomNumber: string;
    deliveryNote: string;
    windowId: DeliveryWindowId;
    paymentMethod: PaymentMethod;
  }) => {
    if (!session || !currentUser || session.cart.length === 0) return;

    const totals = calculateCartTotals(session.cart, payload.windowId);
    const win =
      DELIVERY_WINDOWS.find((w) => w.id === payload.windowId) ??
      DELIVERY_WINDOWS[0];

    const lineItems = session.cart
      .map((entry) => {
        const prod = PRODUCTS.find((p) => p.id === entry.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          name: prod.name,
          category: prod.category,
          unitLabel: prod.unitLabel,
          unitPrice: prod.price,
          quantity: entry.quantity,
          lineTotal: prod.price * entry.quantity,
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    const maxOrderNum = orders.reduce((max, o) => {
      const parsed = Number.parseInt(o.id.replace('CC-', ''), 10);
      return Number.isFinite(parsed) ? Math.max(max, parsed) : max;
    }, 1018);

    const nowIso = new Date().toISOString();
    const newOrder: OrderRecord = {
      id: `CC-${maxOrderNum + 1}`,
      customerEmail: currentUser.email,
      customerName: currentUser.fullName,
      hostelBlock: payload.hostelBlock,
      roomNumber: payload.roomNumber,
      deliveryWindowId: win.id,
      deliveryWindowLabel: win.label,
      deliveryTimeRange: win.timeRange,
      deliveryNote: payload.deliveryNote,
      paymentMethod: payload.paymentMethod,
      paymentStatus: 'Paid',
      items: lineItems,
      subtotal: totals.subtotal,
      convenienceFee: totals.convenienceFee,
      totalPayable: totals.totalPayable,
      estimatedTimeSavedMins: totals.estimatedTimeSavedMins,
      estimatedMoneySaved: totals.estimatedMoneySaved,
      status: 'Order Placed',
      statusHistory: {
        'Order Placed': nowIso,
      },
      createdAt: nowIso,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setHighlightedOrderId(newOrder.id);
    setCartOpen(false);
    setSession((prev) =>
      prev
        ? {
            ...prev,
            cart: [],
            deliveryNote: '',
            activeTab: 'orders',
          }
        : prev,
    );
    showToast(`Order ${newOrder.id} placed for ${win.label}`);
  };

  const handleUpdateOrderStatus = (
    orderId: string,
    nextStatus: OrderStatus,
  ) => {
    const nowIso = new Date().toISOString();
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const nextHistory = { ...order.statusHistory };
        if (nextStatus === 'Packing') {
          nextHistory.Packing = nextHistory.Packing ?? nowIso;
          delete nextHistory['Out for Hostel Delivery'];
        } else if (nextStatus === 'Out for Hostel Delivery') {
          nextHistory.Packing = nextHistory.Packing ?? nowIso;
          nextHistory['Out for Hostel Delivery'] =
            nextHistory['Out for Hostel Delivery'] ?? nowIso;
        } else if (nextStatus === 'Order Placed') {
          delete nextHistory.Packing;
          delete nextHistory['Out for Hostel Delivery'];
        }
        return {
          ...order,
          status: nextStatus,
          statusHistory: nextHistory,
        };
      }),
    );
    showToast(`Order ${orderId} updated to ${nextStatus}`);
  };

  // Strict Access Gate: Unauthenticated visitors only see the Landing + Auth screen
  if (!session || !currentUser) {
    return (
      <AuthGate
        onSignUp={handleSignUp}
        onLogin={handleLogin}
        existingUsers={users}
      />
    );
  }

  const cartSummary = calculateCartTotals(
    session.cart,
    session.selectedWindowId,
  );
  const studentOrders = orders.filter(
    (o) => o.customerEmail.toLowerCase() === currentUser.email.toLowerCase(),
  );

  return (
    <div className="min-h-screen bg-[#F8F8F5] pb-20 text-[#141714] md:pb-12">
      <TopBar
        activeTab={session.activeTab}
        onSelectTab={(tab: AppTab) => updateSession({ activeTab: tab })}
        cartItemCount={cartSummary.itemCount}
        cartTotal={cartSummary.totalPayable}
        onOpenCart={() => setCartOpen(true)}
        onLogout={handleLogout}
        activeOrderCount={studentOrders.length}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
        {session.activeTab === 'catalogue' && (
          <CatalogueView
            user={currentUser}
            selectedCategory={session.selectedCategory}
            onSelectCategory={(cat: 'All' | ProductCategory) =>
              updateSession({ selectedCategory: cat })
            }
            cart={session.cart}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            welcomeDismissed={session.welcomeDismissed}
            onDismissWelcome={() => updateSession({ welcomeDismissed: true })}
            onOpenCart={() => setCartOpen(true)}
            cartItemCount={cartSummary.itemCount}
          />
        )}

        {session.activeTab === 'orders' && (
          <OrdersView
            studentOrders={studentOrders}
            highlightedOrderId={highlightedOrderId}
            onAdvanceOrderStatus={handleUpdateOrderStatus}
            onGoToCatalogue={() => updateSession({ activeTab: 'catalogue' })}
          />
        )}

        {session.activeTab === 'metrics' && (
          <PilotMetricsView
            allOrders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}
      </main>

      <footer className="no-print mt-12 border-t border-[#E5E5DF] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs text-[#666D66] sm:flex-row sm:items-center sm:px-6">
          <span>
            CampusCart · DGU Venture Quest · Signed in as {currentUser.fullName}{' '}
            ({currentUser.hostelBlock}, Room {currentUser.roomNumber})
          </span>
          <span>Flat ₹10–₹15 campus convenience fee</span>
        </div>
      </footer>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        user={currentUser}
        cart={session.cart}
        selectedWindowId={session.selectedWindowId}
        onSelectWindow={(id: DeliveryWindowId) =>
          updateSession({ selectedWindowId: id })
        }
        paymentMethod={session.paymentMethod}
        onSelectPaymentMethod={(method: PaymentMethod) =>
          updateSession({ paymentMethod: method })
        }
        deliveryNote={session.deliveryNote}
        onChangeDeliveryNote={(note: string) =>
          updateSession({ deliveryNote: note })
        }
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Lightweight Visual Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-16 right-4 z-40 rounded-lg bg-[#141714] px-4 py-2.5 text-xs font-semibold text-white shadow-lg md:bottom-6 md:right-6"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
