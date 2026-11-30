import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Star, ShoppingBag, UtensilsCrossed, Clock } from 'lucide-react';
import { DishItem } from '../types/menu';

interface DishDetailModalProps {
  dish: DishItem | null;
  onClose: () => void;
  onAddToCart: (
    dish: DishItem,
    size: 'Regular' | 'Large',
    quantity: number,
    note?: string
  ) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  onClose,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<'Regular' | 'Large'>('Regular');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedSize('Regular');
    setQuantity(1);
    setNote('');
    setImgError(false);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const activePrice =
    selectedSize === 'Large' && dish.priceLarge ? dish.priceLarge : dish.priceRegular;
  const lineTotal = activePrice * quantity;

  const handleConfirmAdd = () => {
    onAddToCart(dish, selectedSize, quantity, note.trim() || undefined);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-detail-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white text-[#121316] shadow-2xl border border-neutral-200 grid grid-cols-1 md:grid-cols-12"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3.5 right-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#121316] shadow-sm border border-neutral-200 hover:bg-neutral-100 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left / Top Culinary Image */}
        <div className="relative md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-neutral-900 overflow-hidden">
          {!imgError && dish.image ? (
            <img
              src={dish.image}
              alt={dish.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 p-6 text-center">
              <UtensilsCrossed className="h-10 w-10 text-amber-400/80 mb-2" />
              <span className="text-sm font-medium text-neutral-300">{dish.name}</span>
            </div>
          )}
        </div>

        {/* Right / Bottom Contiguous Purchase Module */}
        <div className="md:col-span-6 flex flex-col justify-between p-6 sm:p-7 space-y-5">
          <div className="space-y-3">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 pr-8">
              <span className="font-semibold text-neutral-700">{dish.category}</span>
              {dish.highlight && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#D9231D]">{dish.highlight}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-neutral-700">
                <Star className="h-3.5 w-3.5 fill-[#D9231D] text-[#D9231D]" />
                <span className="font-semibold">{dish.rating.toFixed(1)}</span>
                <span className="text-neutral-400">({dish.reviewCount})</span>
              </span>
            </div>

            <h2
              id="dish-detail-title"
              className="text-2xl font-bold tracking-tight text-[#121316] leading-snug"
            >
              {dish.name}
            </h2>

            <p className="text-sm leading-relaxed text-neutral-600">{dish.description}</p>

            <div className="flex items-center gap-1.5 text-xs text-neutral-500 pt-1">
              <Clock className="h-3.5 w-3.5 text-[#D9231D]" />
              <span>Freshly prepared to order · Ready in 15–25 mins</span>
            </div>

            {/* Portion / Size Selector */}
            {dish.priceLarge ? (
              <div className="pt-2">
                <span className="block text-xs font-semibold text-neutral-700 mb-2">
                  Choose Portion Size
                </span>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-neutral-100 p-1">
                  <button
                    type="button"
                    onClick={() => setSelectedSize('Regular')}
                    className={`rounded-lg py-2.5 px-3 text-xs font-semibold transition-colors tabular-nums ${
                      selectedSize === 'Regular'
                        ? 'bg-white text-[#121316] shadow-xs'
                        : 'text-neutral-600 hover:text-[#121316]'
                    }`}
                  >
                    Regular · GH₵ {dish.priceRegular}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSize('Large')}
                    className={`rounded-lg py-2.5 px-3 text-xs font-semibold transition-colors tabular-nums ${
                      selectedSize === 'Large'
                        ? 'bg-white text-[#121316] shadow-xs'
                        : 'text-neutral-600 hover:text-[#121316]'
                    }`}
                  >
                    Large · GH₵ {dish.priceLarge}
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-2">
                <div className="text-xs font-semibold text-neutral-500">Price</div>
                <div className="text-2xl font-bold text-[#121316] tabular-nums">
                  GH₵ {dish.priceRegular}
                </div>
              </div>
            )}

            {/* Kitchen Instructions */}
            <div className="pt-1">
              <label
                htmlFor="dish-special-note"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Special Instructions (Optional)
              </label>
              <input
                id="dish-special-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Extra shito, mild spice, no onions..."
                className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-xs text-[#121316] placeholder:text-neutral-400 focus:border-[#D9231D] focus:outline-none"
              />
            </div>
          </div>

          {/* Quantity & Primary CTA */}
          <div className="pt-4 border-t border-neutral-100 flex items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 hover:bg-neutral-200/70 transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[28px] text-center text-sm font-bold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 hover:bg-neutral-200/70 transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirmAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D9231D] py-3.5 px-5 text-sm font-bold text-white shadow-sm hover:bg-[#b91c17] active:scale-[0.98] transition-all tabular-nums whitespace-nowrap"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Order · GH₵ {lineTotal}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
