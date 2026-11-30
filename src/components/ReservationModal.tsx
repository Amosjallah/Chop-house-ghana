import React, { useState } from 'react';
import {
  X,
  CalendarDays,
  Clock,
  Users,
  CheckCircle2,
  MapPin,
  Phone,
  Copy,
  Check,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  '12:00 PM',
  '1:30 PM',
  '3:00 PM',
  '5:30 PM',
  '7:00 PM',
  '8:30 PM',
  '10:00 PM',
];

const SEATING_OPTIONS = ['Indoor Dining', 'Outdoor Patio', 'Group Table'] as const;

function getDefaultOpenDate(): string {
  const d = new Date();
  // Chop House GH is open Tue–Sun (closed Mondays, day 1)
  if (d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [date, setDate] = useState(getDefaultOpenDate);
  const [timeSlot, setTimeSlot] = useState('7:00 PM');
  const [seating, setSeating] = useState<(typeof SEATING_OPTIONS)[number]>('Indoor Dining');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    code: string;
    summaryText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const isMondaySelected = date ? new Date(`${date}T12:00:00`).getDay() === 1 : false;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) {
      setError('Please enter your name and phone number to confirm your table.');
      return;
    }
    if (isMondaySelected) {
      setError('Chop House GH is open Tuesday to Sunday. Please choose another day.');
      return;
    }

    const code = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
    const summaryText = [
      `CHOP HOUSE GH TABLE RESERVATION (${code})`,
      `Guest: ${guestName.trim()} (${guestPhone.trim()})`,
      `Party Size: ${partySize} ${partySize === '1' ? 'Guest' : 'Guests'}`,
      `Date & Time: ${date} at ${timeSlot}`,
      `Seating: ${seating}`,
      `Location: ${RESTAURANT_INFO.area}, ${RESTAURANT_INFO.address}`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setError(null);
    setConfirmed({ code, summaryText });
  };

  const handleCopy = async () => {
    if (!confirmed) return;
    try {
      await navigator.clipboard.writeText(confirmed.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleClose = () => {
    setConfirmed(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white text-[#121316] shadow-2xl border border-neutral-200"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9231D]/10 text-[#D9231D]">
              <CalendarDays className="h-4 w-4" />
            </div>
            <div>
              <h2 id="reservation-modal-title" className="text-base font-bold text-[#121316]">
                Book a Table at Chop House GH
              </h2>
              <p className="text-xs text-neutral-500">{RESTAURANT_INFO.hours}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close reservation form"
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-[#121316] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {confirmed ? (
            <div className="space-y-5 py-2">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 mb-3">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-[#121316]">
                  Table Reserved · {confirmed.code}
                </h3>
                <p className="mt-1 text-xs text-neutral-600 max-w-xs">
                  We look forward to welcoming you at 44 Kofi Annan Street, Airport Residential Area.
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-xs font-mono whitespace-pre-wrap text-neutral-700 leading-relaxed">
                {confirmed.summaryText}
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-[#121316] hover:bg-neutral-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Reservation Details Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Reservation Details</span>
                    </>
                  )}
                </button>

                <a
                  href={`tel:${RESTAURANT_INFO.phonePrimary}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D9231D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#b91c17] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Host Desk ({RESTAURANT_INFO.phonePrimary})</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <div className="flex items-start gap-2.5 rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-xs text-neutral-600">
                <MapPin className="h-4 w-4 text-[#D9231D] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#121316]">{RESTAURANT_INFO.area}</span>
                  <span className="block text-neutral-500">
                    {RESTAURANT_INFO.address} · {RESTAURANT_INFO.gps}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="res-name" className="block text-xs font-semibold text-neutral-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ama Serwaa"
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#D9231D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="res-phone" className="block text-xs font-semibold text-neutral-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="059 433 5727"
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#121316] focus:border-[#D9231D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="res-date" className="block text-xs font-semibold text-neutral-700 mb-1">
                    Date (Tue – Sun)
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#121316] focus:border-[#D9231D] focus:outline-none"
                  />
                  {isMondaySelected && (
                    <p className="mt-1 text-[11px] font-medium text-red-600">
                      Closed on Mondays — please pick Tue–Sun.
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-guests" className="block text-xs font-semibold text-neutral-700 mb-1">
                    Party Size
                  </label>
                  <div className="relative">
                    <Users className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <select
                      id="res-guests"
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="w-full rounded-xl border border-neutral-300 bg-white pl-9 pr-3 py-2.5 text-sm text-[#121316] focus:border-[#D9231D] focus:outline-none"
                    >
                      {['1', '2', '3', '4', '5', '6', '8', '10', '12+'].map((count) => (
                        <option key={count} value={count}>
                          {count} {count === '1' ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700 mb-2">
                  <Clock className="h-3.5 w-3.5 text-[#D9231D]" />
                  <span>Select Time</span>
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-lg py-2 px-1.5 text-xs font-semibold tabular-nums transition-colors ${
                        timeSlot === slot
                          ? 'bg-[#121316] text-white'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-neutral-700 mb-2">
                  Seating Preference
                </span>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-neutral-100 p-1">
                  {SEATING_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSeating(opt)}
                      className={`rounded-lg py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        seating === opt
                          ? 'bg-white text-[#121316] shadow-xs'
                          : 'text-neutral-600 hover:text-[#121316]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="res-notes" className="block text-xs font-semibold text-neutral-700 mb-1">
                  Special Requests (Optional)
                </label>
                <input
                  id="res-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Birthday dinner, high chair, quiet corner..."
                  className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#121316] placeholder:text-neutral-400 focus:border-[#D9231D] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-neutral-600 hover:bg-neutral-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D9231D] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#b91c17] transition-colors"
                >
                  <CalendarDays className="h-4 w-4" />
                  <span>Confirm Reservation</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
