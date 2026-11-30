import React, { useRef, useState } from 'react';
import { Upload, X, ImagePlus, Check } from 'lucide-react';
import { DISH_IMAGE_PRESETS } from '../data/menuData';
import { DishItem, MenuCategory } from '../types/menu';

interface UploadDishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDish: (dish: DishItem) => void;
}

const CATEGORIES: MenuCategory[] = ['Main', 'Burgers & Wraps', 'Sides', 'Drinks & Combos'];

export const UploadDishModal: React.FC<UploadDishModalProps> = ({
  isOpen,
  onClose,
  onAddDish,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<MenuCategory>('Main');
  const [description, setDescription] = useState('');
  const [priceRegular, setPriceRegular] = useState('');
  const [priceLarge, setPriceLarge] = useState('');
  const [highlight, setHighlight] = useState('');
  const [imagePreview, setImagePreview] = useState<string>(DISH_IMAGE_PRESETS[0].url);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, or WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const regularNum = Number(priceRegular);
    const largeNum = priceLarge.trim() ? Number(priceLarge) : undefined;

    if (!trimmedName) {
      setError('Please enter a dish name.');
      return;
    }
    if (!regularNum || regularNum <= 0) {
      setError('Please enter a valid price in GH₵.');
      return;
    }
    if (largeNum !== undefined && (Number.isNaN(largeNum) || largeNum <= regularNum)) {
      setError('Large portion price should be higher than the regular price.');
      return;
    }

    const newDish: DishItem = {
      id: `custom-${Date.now()}`,
      name: trimmedName,
      category,
      subGroup: 'custom',
      description:
        description.trim() ||
        'Freshly prepared Chop House special made to order in Airport Residential Area.',
      priceRegular: regularNum,
      priceLarge: largeNum,
      image: imagePreview,
      highlight: highlight.trim() || undefined,
      popular: true,
      rating: 5.0,
      reviewCount: 'New',
      isCustom: true,
    };

    onAddDish(newDish);
    setName('');
    setDescription('');
    setPriceRegular('');
    setPriceLarge('');
    setHighlight('');
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-dish-title"
    >
      <div className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white text-[#121316] shadow-2xl border border-neutral-200">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <div>
            <h2 id="upload-dish-title" className="text-lg font-bold text-[#121316]">
              Upload New Menu Product
            </h2>
            <p className="text-xs text-neutral-500">
              Add a dish photo, category, and GH₵ pricing to the live Chop House menu
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-[#121316] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {/* Photo Upload + Presets */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-2">
              Dish Photography
            </label>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <div className="relative h-32 w-full sm:w-44 shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                <img
                  src={imagePreview}
                  alt="Dish preview"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 w-full space-y-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-2.5 text-xs font-semibold text-[#121316] hover:border-[#D9231D] hover:bg-red-50/40 transition-colors"
                >
                  <Upload className="h-4 w-4 text-[#D9231D]" />
                  <span>Upload Photo From Device</span>
                </button>
                <div>
                  <span className="block text-[11px] font-medium text-neutral-500 mb-1.5">
                    Or pick a Chop House kitchen photo:
                  </span>
                  <div className="grid grid-cols-6 gap-1.5">
                    {DISH_IMAGE_PRESETS.map((preset) => {
                      const active = imagePreview === preset.url;
                      return (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() => setImagePreview(preset.url)}
                          title={preset.label}
                          className={`relative aspect-square overflow-hidden rounded-lg border transition-all ${
                            active
                              ? 'border-[#D9231D] ring-2 ring-[#D9231D]/30'
                              : 'border-neutral-200 opacity-80 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={preset.url}
                            alt={preset.label}
                            className="h-full w-full object-cover"
                          />
                          {active && (
                            <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-white">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dish Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dish-name" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Dish Name
              </label>
              <input
                id="dish-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Special Kelewele & Tilapia"
                className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#121316] placeholder:text-neutral-400 focus:border-[#D9231D] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="dish-category" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Category
              </label>
              <select
                id="dish-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as MenuCategory)}
                className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#D9231D] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="dish-price-reg" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Regular Price (GH₵)
              </label>
              <input
                id="dish-price-reg"
                type="number"
                min="1"
                step="1"
                value={priceRegular}
                onChange={(e) => setPriceRegular(e.target.value)}
                placeholder="75"
                className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#121316] placeholder:text-neutral-400 focus:border-[#D9231D] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="dish-price-lrg" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Large Price (Optional)
              </label>
              <input
                id="dish-price-lrg"
                type="number"
                min="1"
                step="1"
                value={priceLarge}
                onChange={(e) => setPriceLarge(e.target.value)}
                placeholder="105"
                className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#121316] placeholder:text-neutral-400 focus:border-[#D9231D] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="dish-highlight" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Menu Label
              </label>
              <select
                id="dish-highlight"
                value={highlight}
                onChange={(e) => setHighlight(e.target.value)}
                className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#D9231D] focus:outline-none"
              >
                <option value="">Standard</option>
                <option value="Chef's Pick">Chef&apos;s Pick</option>
                <option value="Bestseller">Bestseller</option>
                <option value="New Dish">New Dish</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="dish-desc" className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Description
            </label>
            <textarea
              id="dish-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe ingredients, sides, and spice profile..."
              className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#121316] placeholder:text-neutral-400 focus:border-[#D9231D] focus:outline-none resize-none"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-neutral-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D9231D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#b91c17] transition-colors"
            >
              <ImagePlus className="h-4 w-4" />
              <span>Save Product to Menu</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
