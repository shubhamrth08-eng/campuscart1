import { useMemo, useState } from 'react';
import { Minus, Plus, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import {
  CartItem,
  Product,
  ProductCategory,
  UserProfile,
} from '../types/campuscart';
import { formatINR } from '../utils/storage';
import { ProductVisual } from './ProductVisual';

interface CatalogueViewProps {
  user: UserProfile;
  selectedCategory: 'All' | ProductCategory;
  onSelectCategory: (category: 'All' | ProductCategory) => void;
  cart: CartItem[];
  onAddToCart: (productId: string) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  welcomeDismissed: boolean;
  onDismissWelcome: () => void;
  onOpenCart: () => void;
  cartItemCount: number;
}

export function CatalogueView({
  user,
  selectedCategory,
  onSelectCategory,
  cart,
  onAddToCart,
  onUpdateQty,
  welcomeDismissed,
  onDismissWelcome,
  onOpenCart,
  cartItemCount,
}: CatalogueViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [failedCats, setFailedCats] = useState<Record<string, boolean>>({});
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const qtyByProduct = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      map[item.productId] = item.quantity;
    }
    return map;
  }, [cart]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleQuickAdd = (product: Product) => {
    if (product.status === 'Out of Stock') return;
    onAddToCart(product.id);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 600);
  };

  const firstName = user.fullName.split(' ')[0] || user.fullName;

  return (
    <div className="space-y-8">
      {/* First-Login Onboarding & Problem Framing Banner */}
      {!welcomeDismissed && (
        <section
          aria-label="Welcome to CampusCart"
          className="rounded-xl border border-[#CFE0D5] bg-[#F2F7F4] p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0F5132]">
                Welcome, {firstName} · Delivering to {user.hostelBlock}, Room{' '}
                {user.roomNumber}
              </p>
              <h1 className="font-display text-xl font-bold text-[#141714] sm:text-2xl">
                Affordable campus essentials with a flat ₹10–₹15 delivery fee.
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#424942]">
                Order snacks, fresh canteen food, stationery, or hostel basics
                at student-friendly MRP without paying ₹55+ external app fees or
                walking 30 minutes off-campus. Pick a campus drop slot at
                checkout.
              </p>
            </div>
            <button
              type="button"
              onClick={onDismissWelcome}
              aria-label="Dismiss welcome banner"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#4A554E] transition-colors hover:bg-[#E1ECE5] hover:text-[#141714]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* Compact Signed-In Delivery Context Strip (when banner dismissed) */}
      {welcomeDismissed && (
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E5DF] pb-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#141714] sm:text-3xl">
              Campus Catalogue
            </h1>
            <p className="mt-0.5 text-sm text-[#596059]">
              Delivering to {user.hostelBlock} · Room {user.roomNumber} · Flat
              ₹10–₹15 convenience fee
            </p>
          </div>
          {cartItemCount > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              className="text-sm font-semibold text-[#0F5132] underline underline-offset-4 hover:text-[#0B3D25]"
            >
              Review cart ({cartItemCount}) →
            </button>
          )}
        </div>
      )}

      {/* 4-Category Visual Navigator */}
      <section aria-label="Browse by category">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  onSelectCategory(isSelected ? 'All' : cat.id)
                }
                aria-pressed={isSelected}
                className={`group relative overflow-hidden rounded-xl border text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] ${
                  isSelected
                    ? 'border-[#0F5132] ring-2 ring-[#0F5132]/25'
                    : 'border-[#E2E2DC]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAEAE3]">
                  {!failedCats[cat.id] ? (
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCats((prev) => ({ ...prev, [cat.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#E8ECE9] text-sm font-semibold text-[#0F5132]">
                      {cat.title}
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-base font-bold sm:text-lg">
                        {cat.title}
                      </span>
                      <span className="font-mono text-xs text-white/85 tabular-nums">
                        {count} items
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-white/85">
                      {cat.tagline}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter Segmented Bar + Instant Search */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#EFEFE9] p-1"
          role="tablist"
          aria-label="Category filter"
        >
          {(
            ['All', 'Snacks', 'Food', 'Stationery', 'Daily Essentials'] as const
          ).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                  active
                    ? 'bg-white text-[#141714] shadow-xs'
                    : 'text-[#525852] hover:text-[#141714]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F766F]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search snacks, pens, chai..."
            aria-label="Search campus products"
            className="min-h-[40px] w-full rounded-lg border border-[#D8D8D0] bg-white py-2 pl-9 pr-3 text-sm text-[#141714] placeholder:text-[#868C86] focus:border-[#0F5132] focus:outline-none"
          />
        </div>
      </section>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-[#E2E2DC] bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-[#141714]">
            No matching campus items found
          </p>
          <p className="mt-1 text-sm text-[#596059]">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onSelectCategory('All');
            }}
            className="mt-4 rounded-lg bg-[#0F5132] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B3D25]"
          >
            Show All Items
          </button>
        </div>
      ) : (
        <section
          aria-label="Product catalogue"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredProducts.map((product) => {
            const qty = qtyByProduct[product.id] ?? 0;
            const isOutOfStock = product.status === 'Out of Stock';
            const isLowStock = product.status === 'Low Stock';
            const justAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between rounded-xl border border-[#E2E2DC] bg-white p-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <ProductVisual
                    kind={product.visual}
                    name={product.name}
                    outOfStock={isOutOfStock}
                  />

                  {/* Unboxed Metadata with Clean Typographic Separator */}
                  <div className="mt-3.5 flex items-center gap-1.5 text-xs">
                    <span className="font-medium text-[#5C635C]">
                      {product.category}
                    </span>
                    <span aria-hidden="true" className="text-[#A8AEA8]">
                      ·
                    </span>
                    <span
                      className={`font-semibold ${
                        isOutOfStock
                          ? 'text-[#991B1B]'
                          : isLowStock
                            ? 'text-[#B45309]'
                            : 'text-[#0F5132]'
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#141714]">
                    {product.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#666D66]">
                    {product.unitLabel}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#525852]">
                    {product.description}
                  </p>
                </div>

                {/* Price + Add to Cart / Quantity Stepper */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F0F0EA] pt-3.5">
                  <span className="font-mono text-lg font-semibold text-[#141714] tabular-nums">
                    {formatINR(product.price)}
                  </span>

                  {isOutOfStock ? (
                    <button
                      type="button"
                      disabled
                      className="min-h-[40px] cursor-not-allowed rounded-lg border border-[#E2E2DC] bg-[#F5F5F0] px-3.5 py-2 text-xs font-semibold text-[#8A908A] whitespace-nowrap"
                    >
                      Unavailable
                    </button>
                  ) : qty > 0 ? (
                    <div
                      className="flex min-h-[40px] items-center rounded-lg border border-[#0F5132] bg-[#F2F7F4]"
                      aria-label={`Quantity controls for ${product.name}`}
                    >
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="flex h-10 w-9 items-center justify-center text-[#0F5132] transition-colors hover:bg-[#E1ECE5]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[26px] text-center font-mono text-sm font-semibold text-[#141714] tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="flex h-10 w-9 items-center justify-center text-[#0F5132] transition-colors hover:bg-[#E1ECE5]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="min-h-[40px] rounded-lg bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3D25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] whitespace-nowrap"
                    >
                      {justAdded ? 'Added' : 'Add to Cart'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
