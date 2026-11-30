import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  Phone,
  MapPin,
  Copy,
  Check,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import { CartItem } from '../types/menu';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

const DELIVERY_ZONES = [
  { id: 'airport', label: 'Airport Residential (Franpep)', fee: 15 },
  { id: 'cantonments', label: 'Cantonments / Labone', fee: 20 },
  { id: 'osu', label: 'Osu / Ridge', fee: 25 },
  { id: 'east-legon', label: 'East Legon / Shiashie', fee: 25 },
  { id: 'other', label: 'Other Greater Accra Area', fee: 35 },
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [zoneId, setZoneId] = useState('airport');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    summaryText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const selectedZone = DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0];
  const deliveryFee = fulfillment === 'delivery' && items.length > 0 ? selectedZone.fee : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderNum = `CH-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = items.map(
      (i) => `• ${i.quantity}x ${i.name} (${i.size}) — GH₵ ${i.unitPrice * i.quantity}`
    );
    const summaryText = [
      `CHOP HOUSE GH ORDER #${orderNum}`,
      `Customer: ${customerName.trim() || 'Guest'} (${customerPhone.trim()})`,
      fulfillment === 'delivery'
        ? `Delivery: ${selectedZone.label} — ${streetAddress.trim()}`
        : `Pickup: ${RESTAURANT_INFO.address}`,
      '',
      ...lines,
      '',
      `Subtotal: GH₵ ${subtotal}`,
      fulfillment === 'delivery' ? `Delivery Fee: GH₵ ${deliveryFee}` : 'Pickup: Free',
      `Total: GH₵ ${total}`,
      orderNote.trim() ? `Note: ${orderNote.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setConfirmedOrder({
      orderNumber: orderNum,
      total,
      summaryText,
    });
    onClearCart();
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not critical
    }
  };

  const handleCloseAndReset = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white text-[#121316] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9231D]/10 text-[#D9231D]">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 id="cart-drawer-title" className="text-base font-bold">
                Your Order Bag
              </h2>
              <p className="text-xs text-neutral-500">
                {RESTAURANT_INFO.name} · {RESTAURANT_INFO.area}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Close order bag"
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-[#121316] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {confirmedOrder ? (
            <div className="py-6 space-y-5">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 mb-3">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-[#121316]">
                  Order {confirmedOrder.orderNumber} Confirmed
                </h3>
                <p className="mt-1 text-sm text-neutral-600 max-w-xs">
                  Thank you for ordering from Chop House GH. Kitchen prep begins right away.
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-xs font-mono whitespace-pre-wrap text-neutral-700 leading-relaxed">
                {confirmedOrder.summaryText}
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-[#121316] hover:bg-neutral-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Order Receipt Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Order Summary</span>
                    </>
                  )}
                </button>

                <a
                  href={`tel:${RESTAURANT_INFO.phonePrimary}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D9231D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#b91c17] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Kitchen ({RESTAURANT_INFO.phonePrimary})</span>
                </a>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400 mb-4">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-[#121316]">Your order bag is empty</h3>
              <p className="mt-1 text-xs text-neutral-500 max-w-[240px]">
                Tap the red + button on any Jollof, Yam Chips, Shawarma, or Wings dish to start your order.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <div className="divide-y divide-neutral-100">
                {items.map((item) => (
                  <div key={item.cartKey} className="flex items-center gap-3 py-3.5 first:pt-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover bg-neutral-100"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-[#121316] truncate">{item.name}</h4>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs text-neutral-500">
                        <span>{item.size}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums font-medium text-neutral-700">
                          GH₵ {item.unitPrice}
                        </span>
                      </div>
                      {item.note && (
                        <p className="mt-1 text-[11px] text-neutral-500 italic line-clamp-1">
                          Note: {item.note}
                        </p>
                      )}
                      <div className="mt-2 flex items-center gap-2">
                        <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-neutral-50">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-neutral-700 hover:bg-neutral-200/70 rounded-l-lg"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-neutral-700 hover:bg-neutral-200/70 rounded-r-lg"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartKey)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-neutral-400 hover:text-[#D9231D] transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right tabular-nums text-sm font-bold text-[#121316]">
                      GH₵ {item.unitPrice * item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment & Customer Verification Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4 pt-2 border-t border-neutral-200">
                <div>
                  <span className="block text-xs font-semibold text-neutral-700 mb-2">
                    Order Type
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-neutral-100 p-1">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                        fulfillment === 'delivery'
                          ? 'bg-white text-[#121316] shadow-xs'
                          : 'text-neutral-600 hover:text-[#121316]'
                      }`}
                    >
                      Accra Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                        fulfillment === 'pickup'
                          ? 'bg-white text-[#121316] shadow-xs'
                          : 'text-neutral-600 hover:text-[#121316]'
                      }`}
                    >
                      Self Pickup
                    </button>
                  </div>
                </div>

                {fulfillment === 'pickup' ? (
                  <div className="flex items-start gap-2.5 rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-xs text-neutral-700">
                    <MapPin className="h-4 w-4 text-[#D9231D] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#121316]">
                        {RESTAURANT_INFO.area} ({RESTAURANT_INFO.gps})
                      </p>
                      <p className="text-neutral-500 mt-0.5">{RESTAURANT_INFO.address}</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="delivery-zone" className="block text-xs font-semibold text-neutral-700 mb-1">
                        Accra Delivery Zone
                      </label>
                      <select
                        id="delivery-zone"
                        value={zoneId}
                        onChange={(e) => setZoneId(e.target.value)}
                        className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs text-[#121316] focus:border-[#D9231D] focus:outline-none"
                      >
                        {DELIVERY_ZONES.map((z) => (
                          <option key={z.id} value={z.id}>
                            {z.label} (+GH₵ {z.fee})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="delivery-address" className="block text-xs font-semibold text-neutral-700 mb-1">
                        Street / Landmark / GPS Code
                      </label>
                      <input
                        id="delivery-address"
                        type="text"
                        required
                        value={streetAddress}
                        onChange={(e) => setStreetAddress(e.target.value)}
                        placeholder="e.g. 12 Patrice Lumumba Rd, Airport"
                        className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs text-[#121316] focus:border-[#D9231D] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cust-name" className="block text-xs font-semibold text-neutral-700 mb-1">
                      Your Name
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Kwame Mensah"
                      className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs text-[#121316] focus:border-[#D9231D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cust-phone" className="block text-xs font-semibold text-neutral-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="053 400 0295"
                      className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs text-[#121316] focus:border-[#D9231D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="order-note" className="block text-xs font-semibold text-neutral-700 mb-1">
                    Kitchen Notes (Optional)
                  </label>
                  <input
                    id="order-note"
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Extra shito, no coleslaw, etc."
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs text-[#121316] focus:border-[#D9231D] focus:outline-none"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {!confirmedOrder && items.length > 0 && (
          <div className="border-t border-neutral-200 bg-white px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-neutral-500">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-neutral-800">GH₵ {subtotal}</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>{fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}</span>
                <span className="tabular-nums font-medium text-neutral-800">
                  {fulfillment === 'delivery' ? `GH₵ ${deliveryFee}` : 'Free'}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#121316] pt-1.5 border-t border-neutral-100">
                <span>Total (Pay on Delivery / MoMo)</span>
                <span className="tabular-nums text-base">GH₵ {total}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full rounded-xl bg-[#D9231D] py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#b91c17] active:scale-[0.99] transition-all"
            >
              Place Order · GH₵ {total}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
