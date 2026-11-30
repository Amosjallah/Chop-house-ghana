import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  ShoppingBag,
  ArrowRight,
  Utensils,
  Flame,
  Sandwich,
  Drumstick,
  PlusCircle,
  Home,
  BookOpen,
  Info,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  CalendarDays,
} from 'lucide-react';
import { HERO_SLIDES, INITIAL_MENU, RESTAURANT_INFO } from './data/menuData';
import { CartItem, DishItem, FilterKey } from './types/menu';
import { DishCard } from './components/DishCard';
import { DishDetailModal } from './components/DishDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { UploadDishModal } from './components/UploadDishModal';
import { RestaurantInfoModal } from './components/RestaurantInfoModal';
import { ReservationModal } from './components/ReservationModal';

const STORAGE_CUSTOM_DISHES_KEY = 'chophouse_gh_custom_dishes_v1';
const STORAGE_CART_KEY = 'chophouse_gh_cart_v1';

type SortMode = 'featured' | 'price-asc' | 'price-desc';

const CATEGORY_ITEMS: { key: FilterKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'All', label: 'All Menu', icon: Utensils },
  { key: 'Main', label: 'Main', icon: Flame },
  { key: 'Rice & Yam', label: 'Rice & Yam', icon: Sparkles },
  { key: 'Burgers & Wraps', label: 'Wraps & Burgers', icon: Sandwich },
  { key: 'Sides', label: 'Sides', icon: Drumstick },
  { key: 'Custom', label: 'Uploaded', icon: PlusCircle },
];

export default function App() {
  const [customDishes, setCustomDishes] = useState<DishItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CUSTOM_DISHES_KEY);
      return saved ? (JSON.parse(saved) as DishItem[]) : [];
    } catch {
      return [];
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FilterKey>('All');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);

  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_DISHES_KEY, JSON.stringify(customDishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [customDishes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2400);
  };

  const allDishes = useMemo(() => [...customDishes, ...INITIAL_MENU], [customDishes]);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = allDishes.filter((dish) => {
      const matchesCategory =
        activeCategory === 'All'
          ? true
          : activeCategory === 'Rice & Yam'
          ? dish.subGroup === 'rice' || dish.subGroup === 'yam'
          : activeCategory === 'Custom'
          ? Boolean(dish.isCustom)
          : dish.category === activeCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q)
      );
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.priceRegular - b.priceRegular);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.priceRegular - a.priceRegular);
    }
    return list;
  }, [allDishes, activeCategory, searchQuery, sortMode]);

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (
    dish: DishItem,
    size: 'Regular' | 'Large',
    quantity = 1,
    note?: string
  ) => {
    const unitPrice = size === 'Large' && dish.priceLarge ? dish.priceLarge : dish.priceRegular;
    const cartKey = `${dish.id}::${size}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey
            ? { ...i, quantity: i.quantity + quantity, note: note ?? i.note }
            : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          dishId: dish.id,
          name: dish.name,
          size,
          unitPrice,
          quantity,
          image: dish.image,
          note,
        },
      ];
    });

    showToast(`Added ${quantity > 1 ? `${quantity}x ` : ''}${dish.name} (${size}) to bag`);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddCustomDish = (dish: DishItem) => {
    setCustomDishes((prev) => [dish, ...prev]);
    setActiveCategory('All');
    showToast(`Added "${dish.name}" to the menu`);
  };

  const handleDeleteCustomDish = (dishId: string) => {
    setCustomDishes((prev) => prev.filter((d) => d.id !== dishId));
    showToast('Removed uploaded dish');
  };

  const activeSlide = HERO_SLIDES[heroIndex];

  const handleHeroOrderClick = () => {
    const targetDish = allDishes.find((d) => d.id === activeSlide.dishId);
    if (targetDish) {
      handleAddToCart(targetDish, 'Regular');
      setIsCartOpen(true);
    } else {
      document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#121316] pb-20 md:pb-0">
      {/* Full-Bleed Hero Header & Slider Section (edge-to-edge background imagery) */}
      <div id="top" className="relative overflow-hidden bg-[#121316] text-white">
        {/* 3 Crossfading Full-Bleed Background Slider Images */}
        <div className="absolute inset-0 pointer-events-none">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.headlineAccent}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                idx === heroIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          {/* Measured Contrast Scrim keeping Header, Search & Centered Copy Crisp */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/50 to-black/80" />
        </div>

        {/* Top Bar Contract: 3 zones separated by gap-8 */}
        <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16 border-b border-white/15">
          {/* Zone 1: Brand Wordmark + Uploaded Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <img
              src={RESTAURANT_INFO.logoUrl}
              alt="Chop House GH"
              className="h-9 w-9 rounded-full object-cover bg-white shrink-0"
            />
            <span className="font-display text-xl sm:text-2xl font-extrabold tracking-wide uppercase">
              CHOP HOUSE <span className="text-[#D9231D]">GH</span>
            </span>
          </a>

          {/* Zone 2: Concise Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-200">
            <a
              href="#menu-section"
              onClick={() => setActiveCategory('All')}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Menu
            </a>
            <a
              href="#menu-section"
              onClick={() => {
                setActiveCategory('Main');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Main Dishes
            </a>
            <button
              type="button"
              onClick={() => setIsUploadOpen(true)}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Upload Dish
            </button>
            <button
              type="button"
              onClick={() => setIsInfoOpen(true)}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Location
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Order Bag (${totalBagCount})`}
              className="inline-flex h-10 w-10 sm:h-auto sm:w-auto items-center justify-center gap-2 rounded-full bg-[#D9231D] sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#b91c17] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Order Bag</span>
              <span className="hidden sm:inline tabular-nums rounded-full bg-black/25 px-2 py-0.5 text-xs font-bold">
                {totalBagCount}
              </span>
            </button>
          </div>
        </header>

        {/* Search & Filter Row + Centered Hero Copy */}
        <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pb-16 min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] flex flex-col justify-between">
          {/* Template Search + Filter Bar */}
          <div className="relative flex items-center gap-2.5 w-full max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-300" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jollof, fried rice, yam chips, shawarma..."
                aria-label="Search Chop House menu"
                className="w-full rounded-full border border-white/25 bg-black/45 backdrop-blur-sm py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-neutral-300 focus:border-[#D9231D] focus:bg-black/65 focus:outline-none"
              />
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowSortMenu((prev) => !prev)}
                aria-label="Sort menu items"
                aria-expanded={showSortMenu}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 backdrop-blur-sm text-neutral-100 hover:border-white/50 hover:text-white transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4" />
              </button>

              {showSortMenu && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-neutral-200 bg-white py-1.5 text-xs text-[#121316] shadow-xl z-30">
                  <button
                    type="button"
                    onClick={() => {
                      setSortMode('featured');
                      setShowSortMenu(false);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left hover:bg-neutral-100 ${
                      sortMode === 'featured' ? 'font-bold text-[#D9231D]' : ''
                    }`}
                  >
                    <span>Popular First</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSortMode('price-asc');
                      setShowSortMenu(false);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left hover:bg-neutral-100 ${
                      sortMode === 'price-asc' ? 'font-bold text-[#D9231D]' : ''
                    }`}
                  >
                    <span>Price: Low to High</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSortMode('price-desc');
                      setShowSortMenu(false);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left hover:bg-neutral-100 ${
                      sortMode === 'price-desc' ? 'font-bold text-[#D9231D]' : ''
                    }`}
                  >
                    <span>Price: High to Low</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Centered Hero Text & Actions */}
          <div className="flex flex-col items-center justify-center text-center mx-auto max-w-3xl px-4 sm:px-10 py-10 sm:py-14">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-amber-400 mb-3">
              {activeSlide.kicker}
            </p>

            <h1
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.94] text-white"
              style={{ textWrap: 'balance' }}
            >
              {activeSlide.headlineTop}
              <span className="block text-[#D9231D] mt-1">{activeSlide.headlineAccent}</span>
            </h1>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-neutral-200">
              <span>{RESTAURANT_INFO.hours}</span>
              <span aria-hidden="true">·</span>
              <span>{RESTAURANT_INFO.area}</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={handleHeroOrderClick}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9231D] px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#D9231D]/30 hover:bg-[#b91c17] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsReservationOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/45 backdrop-blur-xs px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-black/65 transition-colors whitespace-nowrap shrink-0"
              >
                <CalendarDays className="h-4 w-4 text-amber-400" />
                <span>Book Reservations</span>
              </button>
            </div>
          </div>

          {/* Centered Bottom Slide Indicators */}
          <div className="flex items-center justify-center gap-2.5">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setHeroIndex(idx)}
                aria-label={`Show ${slide.headlineAccent}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === heroIndex ? 'w-8 bg-[#D9231D]' : 'w-2.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Main White/Off-White Storefront Canvas */}
      <main id="menu-section" className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Template-Inspired Circular Category Icon Selector */}
        <section aria-label="Menu categories">
          <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar py-1">
            <div className="flex items-center gap-4 sm:gap-7">
              {CATEGORY_ITEMS.map(({ key, label, icon: Icon }) => {
                const isActive = activeCategory === key;
                const count =
                  key === 'Custom'
                    ? customDishes.length
                    : key === 'All'
                    ? allDishes.length
                    : undefined;

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveCategory(key)}
                    className="group flex flex-col items-center gap-2 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9231D]"
                  >
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-150 ${
                        isActive
                          ? 'border-[#D9231D] bg-[#D9231D] text-white shadow-md shadow-[#D9231D]/20'
                          : 'border-neutral-200 bg-white text-[#121316] group-hover:border-neutral-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap transition-colors ${
                        isActive ? 'text-[#D9231D]' : 'text-neutral-600 group-hover:text-[#121316]'
                      }`}
                    >
                      {label}
                      {count !== undefined ? ` (${count})` : ''}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsUploadOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#121316] hover:border-[#D9231D] hover:text-[#D9231D] transition-colors whitespace-nowrap shrink-0"
            >
              <PlusCircle className="h-4 w-4 text-[#D9231D]" />
              <span>Upload Product</span>
            </button>
          </div>
        </section>

        {/* Menu Grid */}
        <section aria-labelledby="menu-grid-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <div>
              <h2
                id="menu-grid-heading"
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#121316]"
              >
                {activeCategory === 'All' ? 'Chop House Menu' : activeCategory}
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5 tabular-nums">
                {filteredDishes.length} {filteredDishes.length === 1 ? 'dish' : 'dishes'} available
                {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold">
              {(activeCategory !== 'All' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="text-[#D9231D] hover:underline whitespace-nowrap"
                >
                  View All →
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsInfoOpen(true)}
                className="text-neutral-600 hover:text-[#121316] hover:underline whitespace-nowrap"
              >
                Printed Menu Card
              </button>
            </div>
          </div>

          {filteredDishes.length === 0 ? (
            <div className="rounded-2xl border border-neutral-200 bg-white py-14 px-6 text-center">
              <p className="text-base font-bold text-[#121316]">
                {activeCategory === 'Custom'
                  ? 'No uploaded products yet'
                  : 'No dishes match your search'}
              </p>
              <p className="mt-1 text-xs text-neutral-500 max-w-sm mx-auto">
                {activeCategory === 'Custom'
                  ? 'Add a new dish photo, price in GH₵, and description to expand your Chop House menu.'
                  : 'Try another search term or browse all dishes on the Chop House GH menu.'}
              </p>
              <div className="mt-5 flex justify-center gap-3">
                {activeCategory === 'Custom' ? (
                  <button
                    type="button"
                    onClick={() => setIsUploadOpen(true)}
                    className="rounded-full bg-[#D9231D] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b91c17]"
                  >
                    Upload First Product
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setSearchQuery('');
                    }}
                    className="rounded-full bg-[#121316] px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  cartItems={cart}
                  onSelectDish={setSelectedDish}
                  onAddToCart={handleAddToCart}
                  onUpdateQty={handleUpdateQty}
                  onDeleteCustomDish={dish.isCustom ? handleDeleteCustomDish : undefined}
                />
              ))}
            </div>
          )}
        </section>

        {/* Bottom Dark Promotional / Direct Phone Order Card (Matching Template) */}
        <section className="overflow-hidden rounded-3xl bg-[#121316] text-white border border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="p-6 sm:p-9 lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={RESTAURANT_INFO.logoUrl}
                  alt="Chop House GH"
                  className="h-12 w-12 rounded-full object-cover bg-white shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    {RESTAURANT_INFO.tagline}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
                    CALL TO ORDER OR VISIT US IN ACCRA
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#D9231D]" />
                  <span>
                    {RESTAURANT_INFO.area}, {RESTAURANT_INFO.address} ({RESTAURANT_INFO.gps})
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#D9231D]" />
                  <span>{RESTAURANT_INFO.hours}</span>
                </span>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${RESTAURANT_INFO.phonePrimary}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9231D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#b91c17] transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" />
                  <span>{RESTAURANT_INFO.phonePrimary}</span>
                </a>
                <a
                  href={`tel:${RESTAURANT_INFO.phoneSecondary}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-amber-400" />
                  <span>{RESTAURANT_INFO.phoneSecondary}</span>
                </a>
              </div>
            </div>

            <div className="relative h-48 lg:h-full lg:col-span-4 min-h-[210px]">
              <img
                src="/src/assets/images/dish_spicy_wings_1796008007790.jpg"
                alt="Hot and Spicy Wings at Chop House GH"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#121316] lg:via-[#121316]/25 lg:to-transparent" />
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-6 text-xs text-neutral-500">
          <div className="flex items-center gap-2.5">
            <img
              src={RESTAURANT_INFO.logoUrl}
              alt="Chop House Logo"
              className="h-7 w-7 rounded-full object-cover border border-neutral-200"
            />
            <span className="font-semibold text-[#121316]">{RESTAURANT_INFO.name}</span>
            <span aria-hidden="true">·</span>
            <span>{RESTAURANT_INFO.handle}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setIsUploadOpen(true)}
              className="hover:text-[#121316] transition-colors"
            >
              Upload Product
            </button>
            <button
              type="button"
              onClick={() => setIsInfoOpen(true)}
              className="hover:text-[#121316] transition-colors"
            >
              Location & Hours
            </button>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="hover:text-[#121316] transition-colors"
            >
              Order Bag ({totalBagCount})
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Navigation (Under 15% Viewport Height Cap) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-neutral-200 grid grid-cols-5 items-center px-1"
      >
        <a
          href="#top"
          className="flex flex-col items-center justify-center gap-0.5 text-[#D9231D] min-h-[44px]"
        >
          <Home className="h-5 w-5" />
          <span className="text-[10px] font-semibold">Home</span>
        </a>

        <a
          href="#menu-section"
          onClick={() => setActiveCategory('All')}
          className="flex flex-col items-center justify-center gap-0.5 text-neutral-600 hover:text-[#121316] min-h-[44px]"
        >
          <BookOpen className="h-5 w-5" />
          <span className="text-[10px] font-medium">Menu</span>
        </a>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open order bag"
            className="-mt-5 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-[#D9231D] text-white shadow-lg shadow-[#D9231D]/30 active:scale-95 transition-transform"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[9px] font-bold tabular-nums leading-none mt-0.5">
              {totalBagCount > 0 ? `(${totalBagCount})` : 'Order'}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsUploadOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-neutral-600 hover:text-[#121316] min-h-[44px]"
        >
          <PlusCircle className="h-5 w-5" />
          <span className="text-[10px] font-medium">Upload</span>
        </button>

        <button
          type="button"
          onClick={() => setIsInfoOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-neutral-600 hover:text-[#121316] min-h-[44px]"
        >
          <Info className="h-5 w-5" />
          <span className="text-[10px] font-medium">More</span>
        </button>
      </nav>

      {/* Subtle Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 rounded-xl bg-[#121316] px-4 py-3 text-xs font-semibold text-white shadow-lg border border-white/10"
        >
          {toastMessage}
        </div>
      )}

      {/* Drawers & Modals */}
      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <UploadDishModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onAddDish={handleAddCustomDish}
      />

      <RestaurantInfoModal
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
      />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
