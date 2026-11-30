import { BarChart3, LogOut, Package, ShoppingBag, Store } from 'lucide-react';
import { AppTab } from '../types/campuscart';
import { formatINR } from '../utils/storage';

interface TopBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  cartItemCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onLogout: () => void;
  activeOrderCount: number;
}

export function TopBar({
  activeTab,
  onSelectTab,
  cartItemCount,
  cartTotal,
  onOpenCart,
  onLogout,
  activeOrderCount,
}: TopBarProps) {
  return (
    <>
      {/* Strict 3-zone Desktop & Mobile Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-[#E5E5DF] bg-[#F8F8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('catalogue')}
            className="font-display text-xl font-bold tracking-tight text-[#141714] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            CampusCart
          </button>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="Workspace navigation"
            className="hidden items-center gap-7 text-sm font-medium md:flex"
          >
            <button
              type="button"
              onClick={() => onSelectTab('catalogue')}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                activeTab === 'catalogue'
                  ? 'border-b-2 border-[#0F5132] font-semibold text-[#141714]'
                  : 'text-[#525852] hover:text-[#141714]'
              }`}
            >
              Catalogue
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('orders')}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                activeTab === 'orders'
                  ? 'border-b-2 border-[#0F5132] font-semibold text-[#141714]'
                  : 'text-[#525852] hover:text-[#141714]'
              }`}
            >
              My Orders{activeOrderCount > 0 ? ` (${activeOrderCount})` : ''}
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('metrics')}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                activeTab === 'metrics'
                  ? 'border-b-2 border-[#0F5132] font-semibold text-[#141714]'
                  : 'text-[#525852] hover:text-[#141714]'
              }`}
            >
              Venture Pilot Metrics
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="whitespace-nowrap shrink-0 pb-0.5 text-[#525852] transition-colors hover:text-[#991B1B]"
            >
              Log Out
            </button>
          </nav>

          {/* Zone 3: Single primary Cart CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart, ${cartItemCount} items`}
              className="flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F5132] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                {cartItemCount > 0
                  ? `Cart (${cartItemCount}) · ${formatINR(cartTotal)}`
                  : 'Cart (0)'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Compact Mobile Thumb Navigation (height 56px, well within 15% mobile sticky cap) */}
      <nav
        aria-label="Mobile navigation"
        className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-[#E2E2DC] bg-white/95 backdrop-blur-sm md:hidden"
      >
        <button
          type="button"
          onClick={() => onSelectTab('catalogue')}
          className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
            activeTab === 'catalogue' ? 'text-[#0F5132]' : 'text-[#596059]'
          }`}
        >
          <Store className="h-4 w-4" aria-hidden="true" />
          <span>Catalogue</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('orders')}
          className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
            activeTab === 'orders' ? 'text-[#0F5132]' : 'text-[#596059]'
          }`}
        >
          <Package className="h-4 w-4" aria-hidden="true" />
          <span>Orders</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('metrics')}
          className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
            activeTab === 'metrics' ? 'text-[#0F5132]' : 'text-[#596059]'
          }`}
        >
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
          <span>Pilot</span>
        </button>
        <button
          type="button"
          onClick={onLogout}
          className="flex min-h-[54px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#596059] hover:text-[#991B1B]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Log Out</span>
        </button>
      </nav>
    </>
  );
}
