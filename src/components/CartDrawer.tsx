import React, { useEffect, useState } from 'react';
import { Clock, Minus, Plus, Trash2, X } from 'lucide-react';
import { DELIVERY_WINDOWS, HOSTEL_BLOCKS, PRODUCTS } from '../data/catalog';
import {
  CartItem,
  DeliveryWindowId,
  PaymentMethod,
  UserProfile,
} from '../types/campuscart';
import { calculateCartTotals, formatINR } from '../utils/storage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  cart: CartItem[];
  selectedWindowId: DeliveryWindowId;
  onSelectWindow: (id: DeliveryWindowId) => void;
  paymentMethod: PaymentMethod;
  onSelectPaymentMethod: (method: PaymentMethod) => void;
  deliveryNote: string;
  onChangeDeliveryNote: (note: string) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onPlaceOrder: (payload: {
    hostelBlock: string;
    roomNumber: string;
    deliveryNote: string;
    windowId: DeliveryWindowId;
    paymentMethod: PaymentMethod;
  }) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  user,
  cart,
  selectedWindowId,
  onSelectWindow,
  paymentMethod,
  onSelectPaymentMethod,
  deliveryNote,
  onChangeDeliveryNote,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [hostelBlock, setHostelBlock] = useState(user.hostelBlock);
  const [roomNumber, setRoomNumber] = useState(user.roomNumber);
  const [editingAddress, setEditingAddress] = useState(false);

  useEffect(() => {
    setHostelBlock(user.hostelBlock);
    setRoomNumber(user.roomNumber);
  }, [user.hostelBlock, user.roomNumber]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totals = calculateCartTotals(cart, selectedWindowId);

  const detailedItems = cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) return null;
      return { product, quantity: entry.quantity };
    })
    .filter((entry): entry is { product: (typeof PRODUCTS)[number]; quantity: number } =>
      Boolean(entry),
    );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totals.itemCount === 0) return;
    onPlaceOrder({
      hostelBlock: hostelBlock.trim() || user.hostelBlock,
      roomNumber: roomNumber.trim().toUpperCase() || user.roomNumber,
      deliveryNote: deliveryNote.trim(),
      windowId: selectedWindowId,
      paymentMethod,
    });
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="CampusCart shopping bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#F8F8F5] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E2E2DC] bg-white px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#141714]">
              Your Campus Bag
            </h2>
            <p className="text-xs text-[#596059] tabular-nums">
              {totals.itemCount === 0
                ? 'No items added yet'
                : `${totals.itemCount} item${totals.itemCount > 1 ? 's' : ''} · Flat ${formatINR(totals.convenienceFee)} fee`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#525852] transition-colors hover:bg-[#F1F1EC] hover:text-[#141714]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        {detailedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <p className="font-display text-lg font-bold text-[#141714]">
              Your bag is empty
            </p>
            <p className="mt-1.5 max-w-xs text-sm text-[#596059]">
              Add snacks, canteen food, stationery, or hostel daily essentials
              from the catalogue to calculate your delivery savings.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 min-h-[44px] rounded-lg bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3D25]"
            >
              Browse Catalogue
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {/* Itemized List */}
              <section aria-label="Cart items" className="space-y-3">
                {detailedItems.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-[#E2E2DC] bg-white p-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#141714]">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#666D66] tabular-nums">
                        {formatINR(product.price)} · {product.unitLabel}
                      </p>
                      <div className="mt-2.5 flex items-center gap-3">
                        <div className="flex items-center rounded-md border border-[#D8D8D0] bg-[#FAF9F6]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#141714] hover:bg-[#EFEFE9]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[24px] text-center font-mono text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#141714] hover:bg-[#EFEFE9]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="flex items-center gap-1 text-xs font-medium text-[#757C75] hover:text-[#991B1B]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    <span className="font-mono text-sm font-semibold text-[#141714] tabular-nums shrink-0">
                      {formatINR(product.price * quantity)}
                    </span>
                  </div>
                ))}
              </section>

              {/* Delivery Window Selector */}
              <section aria-label="Select delivery window">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xs font-semibold text-[#2E332E]">
                    Select Campus Delivery Window
                  </h3>
                  <span className="text-[11px] text-[#666D66]">
                    Flat fee per run
                  </span>
                </div>

                <div className="mt-2 space-y-2">
                  {DELIVERY_WINDOWS.map((win) => {
                    const active = selectedWindowId === win.id;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        onClick={() => onSelectWindow(win.id)}
                        aria-pressed={active}
                        className={`flex w-full items-start justify-between gap-3 rounded-lg border p-3 text-left transition-colors ${
                          active
                            ? 'border-[#0F5132] bg-[#F1F7F3]'
                            : 'border-[#E2E2DC] bg-white hover:border-[#C5C5BC]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#141714]">
                            {win.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#596059]">
                            {win.timeRange} · {win.dropNote}
                          </p>
                        </div>
                        <span className="font-mono text-sm font-semibold text-[#0F5132] tabular-nums shrink-0">
                          {formatINR(win.fee)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Hostel Drop Details & Payment */}
              <section className="rounded-lg border border-[#E2E2DC] bg-white p-3.5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#2E332E]">
                      Hostel Drop Address
                    </p>
                    <p className="mt-0.5 text-sm text-[#141714]">
                      {hostelBlock} · Room {roomNumber}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingAddress((prev) => !prev)}
                    className="text-xs font-semibold text-[#0F5132] underline underline-offset-4"
                  >
                    {editingAddress ? 'Done' : 'Edit'}
                  </button>
                </div>

                {editingAddress && (
                  <div className="grid grid-cols-1 gap-2.5 border-t border-[#F0F0EA] pt-3 sm:grid-cols-3">
                    <select
                      aria-label="Hostel Block"
                      value={hostelBlock}
                      onChange={(e) => setHostelBlock(e.target.value)}
                      className="rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-2.5 py-2 text-xs text-[#141714] sm:col-span-2"
                    >
                      {HOSTEL_BLOCKS.map((block) => (
                        <option key={block} value={block}>
                          {block}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      aria-label="Room Number"
                      value={roomNumber}
                      onChange={(e) => setRoomNumber(e.target.value)}
                      placeholder="Room No."
                      className="rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-2.5 py-2 text-xs text-[#141714]"
                    />
                  </div>
                )}

                <div className="border-t border-[#F0F0EA] pt-3">
                  <label
                    htmlFor="cart-drop-note"
                    className="block text-xs font-semibold text-[#2E332E]"
                  >
                    Drop Note (Optional)
                  </label>
                  <input
                    id="cart-drop-note"
                    type="text"
                    maxLength={80}
                    value={deliveryNote}
                    onChange={(e) => onChangeDeliveryNote(e.target.value)}
                    placeholder="e.g. Knock gently or leave with roommate"
                    className="mt-1 block w-full rounded-lg border border-[#D6D6CE] bg-[#FCFCFA] px-3 py-2 text-xs text-[#141714] placeholder:text-[#868C86] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="border-t border-[#F0F0EA] pt-3">
                  <p className="text-xs font-semibold text-[#2E332E]">
                    Payment Mode
                  </p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(
                      ['UPI on Delivery', 'Cash on Delivery'] as PaymentMethod[]
                    ).map((method) => {
                      const selected = paymentMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => onSelectPaymentMethod(method)}
                          aria-pressed={selected}
                          className={`min-h-[38px] rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            selected
                              ? 'border-[#0F5132] bg-[#F1F7F3] text-[#0F5132]'
                              : 'border-[#D8D8D0] bg-[#FCFCFA] text-[#525852] hover:text-[#141714]'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Smart Value Calculation Strip */}
              <section
                aria-label="Order value and savings breakdown"
                className="rounded-lg border border-[#CFE0D5] bg-[#F2F7F4] p-4 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F5132]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Estimated ~{totals.estimatedTimeSavedMins} mins saved vs.
                    walking off-campus
                  </span>
                </div>
                <p className="text-xs text-[#3C5145]">
                  You also save ~{formatINR(totals.estimatedMoneySaved)} vs.
                  typical ₹55 external delivery app fees.
                </p>

                <div className="space-y-1.5 border-t border-[#D4E3DA] pt-3 text-sm">
                  <div className="flex items-center justify-between text-[#3E453E]">
                    <span>Items Subtotal</span>
                    <span className="font-mono tabular-nums">
                      {formatINR(totals.subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#3E453E]">
                    <span>
                      Convenience Fee ({totals.window.label})
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatINR(totals.convenienceFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#BFD4C7] pt-2 text-base font-bold text-[#141714]">
                    <span>Total Payable</span>
                    <span className="font-mono tabular-nums">
                      {formatINR(totals.totalPayable)}
                    </span>
                  </div>
                </div>
              </section>
            </div>

            {/* Sticky Checkout Submit Footer */}
            <div className="border-t border-[#E2E2DC] bg-white p-4">
              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#0F5132] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] tabular-nums"
              >
                Place Order · {formatINR(totals.totalPayable)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
