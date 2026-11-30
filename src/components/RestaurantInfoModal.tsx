import React, { useState } from 'react';
import { X, MapPin, Clock, Phone, Instagram, FileText } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

interface RestaurantInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RestaurantInfoModal: React.FC<RestaurantInfoModalProps> = ({ isOpen, onClose }) => {
  const [showPoster, setShowPoster] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="restaurant-info-title"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white text-[#121316] shadow-2xl border border-neutral-200">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src={RESTAURANT_INFO.logoUrl}
              alt="Chop House GH Logo"
              className="h-11 w-11 rounded-full object-cover border border-neutral-200"
            />
            <div>
              <h2 id="restaurant-info-title" className="text-base font-bold">
                {RESTAURANT_INFO.name}
              </h2>
              <p className="text-xs text-neutral-500">
                {RESTAURANT_INFO.handle} · {RESTAURANT_INFO.tagline}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close restaurant details"
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-[#121316]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Quick Profile Stats matching Chop House GH brief */}
          <div className="grid grid-cols-3 gap-3 rounded-xl bg-neutral-50 border border-neutral-200 p-3.5 text-center tabular-nums">
            <div>
              <div className="text-base font-bold text-[#121316]">22+</div>
              <div className="text-[11px] text-neutral-500">Menu Dishes</div>
            </div>
            <div className="border-x border-neutral-200">
              <div className="text-base font-bold text-[#121316]">1,774</div>
              <div className="text-[11px] text-neutral-500">Followers</div>
            </div>
            <div>
              <div className="text-base font-bold text-[#121316]">Tue–Sun</div>
              <div className="text-[11px] text-neutral-500">Open Weekly</div>
            </div>
          </div>

          <div className="space-y-3.5 text-sm">
            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-[#D9231D] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#121316]">Opening Hours</p>
                <p className="text-xs text-neutral-600">{RESTAURANT_INFO.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#D9231D] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#121316]">{RESTAURANT_INFO.area}</p>
                <p className="text-xs text-neutral-600">
                  {RESTAURANT_INFO.address} · GPS: {RESTAURANT_INFO.gps}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-[#D9231D] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#121316]">Call to Order</p>
                <div className="mt-1 flex flex-wrap gap-3 text-xs font-semibold tabular-nums">
                  <a
                    href={`tel:${RESTAURANT_INFO.phonePrimary}`}
                    className="text-[#D9231D] hover:underline"
                  >
                    {RESTAURANT_INFO.phonePrimary}
                  </a>
                  <span className="text-neutral-300">/</span>
                  <a
                    href={`tel:${RESTAURANT_INFO.phoneSecondary}`}
                    className="text-[#D9231D] hover:underline"
                  >
                    {RESTAURANT_INFO.phoneSecondary}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Instagram className="h-4 w-4 text-[#D9231D] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#121316]">Instagram</p>
                <p className="text-xs text-neutral-600">{RESTAURANT_INFO.handle}</p>
              </div>
            </div>
          </div>

          {/* Toggle Original Printed Menu Poster */}
          <div className="pt-3 border-t border-neutral-200">
            <button
              type="button"
              onClick={() => setShowPoster((prev) => !prev)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#121316] hover:bg-neutral-50 transition-colors"
            >
              <FileText className="h-4 w-4 text-[#D9231D]" />
              <span>{showPoster ? 'Hide Printed Menu Flyer' : 'View Printed Menu Flyer'}</span>
            </button>

            {showPoster && (
              <div className="mt-3 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
                <img
                  src={RESTAURANT_INFO.menuPosterUrl}
                  alt="Chop House GH Official Printed Menu"
                  className="w-full h-auto object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
