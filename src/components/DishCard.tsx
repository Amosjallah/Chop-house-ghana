import React, { useState } from 'react';
import { Plus, Minus, Star, Trash2, UtensilsCrossed } from 'lucide-react';
import { CartItem, DishItem } from '../types/menu';

interface DishCardProps {
  dish: DishItem;
  cartItems: CartItem[];
  onSelectDish: (dish: DishItem) => void;
  onAddToCart: (dish: DishItem, size: 'Regular' | 'Large') => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onDeleteCustomDish?: (dishId: string) => void;
}

export const DishCard: React.FC<DishCardProps> = ({
  dish,
  cartItems,
  onSelectDish,
  onAddToCart,
  onUpdateQty,
  onDeleteCustomDish,
}) => {
  const [selectedSize, setSelectedSize] = useState<'Regular' | 'Large'>('Regular');
  const [imgError, setImgError] = useState(false);

  const activePrice =
    selectedSize === 'Large' && dish.priceLarge ? dish.priceLarge : dish.priceRegular;
  const activeCartKey = `${dish.id}::${selectedSize}`;
  const itemInCart = cartItems.find((item) => item.cartKey === activeCartKey);

  return (
    <article
      onClick={() => onSelectDish(dish)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectDish(dish);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${dish.name}`}
      className="group cursor-pointer flex flex-col bg-white rounded-[22px] border border-neutral-200/90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9231D]"
    >
      {/* Inset Framed 16:10 Culinary Photography (r_inner = r_outer - padding) */}
      <div className="p-2.5 pb-0">
        <div className="relative aspect-[16/10] w-full rounded-xl bg-neutral-900 overflow-hidden">
          {!imgError && dish.image ? (
            <img
              src={dish.image}
              alt={dish.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 px-4 text-center">
              <UtensilsCrossed className="h-8 w-8 text-amber-400/80 mb-2" />
              <span className="text-xs font-medium text-neutral-300 line-clamp-2">{dish.name}</span>
            </div>
          )}

          {dish.isCustom && onDeleteCustomDish && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteCustomDish(dish.id);
              }}
              aria-label={`Remove ${dish.name}`}
              title="Remove uploaded dish"
              className="absolute top-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-[#D9231D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-4 pt-3.5 pb-4">
        {/* Clean Unboxed Metadata Row */}
        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
          <div className="flex items-center gap-1.5 truncate">
            <span className="font-medium text-neutral-600">{dish.category}</span>
            {dish.highlight && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#D9231D]">{dish.highlight}</span>
              </>
            )}
            {dish.isCustom && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-amber-700">Added</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0 tabular-nums text-neutral-700">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold">{dish.rating.toFixed(1)}</span>
            <span className="text-neutral-400">({dish.reviewCount})</span>
          </div>
        </div>

        {/* Dish Title & Description */}
        <h3 className="mt-1.5 text-[17px] font-bold text-[#121316] leading-snug group-hover:text-[#D9231D] transition-colors">
          {dish.name}
        </h3>
        <p className="mt-1 text-[13px] leading-relaxed text-neutral-500 line-clamp-2 flex-1">
          {dish.description}
        </p>

        {/* Clean Action Footer */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="tabular-nums shrink-0">
              <span className="text-xs font-semibold text-neutral-500 mr-0.5">GH₵</span>
              <span className="text-xl font-bold text-[#121316]">{activePrice}</span>
            </div>

            {dish.priceLarge && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center rounded-lg bg-neutral-100 p-0.5 text-[11px] font-semibold"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSize('Regular')}
                  className={`rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                    selectedSize === 'Regular'
                      ? 'bg-white text-[#121316] shadow-xs'
                      : 'text-neutral-500 hover:text-[#121316]'
                  }`}
                >
                  Reg
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSize('Large')}
                  className={`rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                    selectedSize === 'Large'
                      ? 'bg-white text-[#121316] shadow-xs'
                      : 'text-neutral-500 hover:text-[#121316]'
                  }`}
                >
                  Lrg
                </button>
              </div>
            )}
          </div>

          {itemInCart ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 rounded-xl bg-[#121316] p-1 text-white shrink-0"
            >
              <button
                type="button"
                onClick={() => onUpdateQty(activeCartKey, -1)}
                aria-label={`Decrease quantity of ${dish.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white/15 transition-colors"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[22px] text-center text-xs font-bold tabular-nums">
                {itemInCart.quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(activeCartKey, 1)}
                aria-label={`Increase quantity of ${dish.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D9231D] hover:bg-[#b91c17] transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(dish, selectedSize);
              }}
              aria-label={`Add ${dish.name} to order`}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#D9231D] px-4 text-xs font-bold text-white shadow-xs transition-all duration-150 hover:bg-[#b91c17] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9231D] whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
