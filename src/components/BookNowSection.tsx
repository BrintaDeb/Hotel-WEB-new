import React, { useState } from 'react';
import { Calendar, ChevronDown, Minus, Plus, Tag, FileEdit, CheckCircle2 } from 'lucide-react';
import { COPY, IMAGES, type Language } from '../data/hotelData';
import {
  addDaysIso,
  calculateNights,
  formatBookingDateParts,
  formatMoney,
  validatePromoCode,
} from '../utils/bookingEngine';
import { BubbleSplitHeading, ResilientImage } from './ScrollAnimations';

export interface BookingSearchState {
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  promoCode: string;
}

interface BookNowSectionProps {
  lang: Language;
  currency: 'CHF' | 'EUR' | 'USD';
  activeReservationCount: number;
  search: BookingSearchState;
  onChangeSearch: (next: BookingSearchState) => void;
  onCheckAvailability: () => void;
  onOpenManageReservation: () => void;
}

export function BookNowSection({
  lang,
  currency,
  activeReservationCount,
  search,
  onChangeSearch,
  onCheckAvailability,
  onOpenManageReservation,
}: BookNowSectionProps) {
  const t = COPY[lang];
  const [guestsPopoverOpen, setGuestsPopoverOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(Boolean(search.promoCode));
  const [dateError, setDateError] = useState('');

  const nights = calculateNights(search.checkIn, search.checkOut);
  const checkInParts = formatBookingDateParts(search.checkIn, lang);
  const checkOutParts = formatBookingDateParts(search.checkOut, lang);
  const promoStatus = validatePromoCode(search.promoCode, Math.max(1, nights));

  const handleCheckInChange = (value: string) => {
    setDateError('');
    const nextCheckOut =
      calculateNights(value, search.checkOut) < 1 ? addDaysIso(value, 1) : search.checkOut;
    onChangeSearch({ ...search, checkIn: value, checkOut: nextCheckOut });
  };

  const handleCheckOutChange = (value: string) => {
    setDateError('');
    if (calculateNights(search.checkIn, value) < 1) {
      setDateError('Check-out date must be after check-in date.');
      return;
    }
    onChangeSearch({ ...search, checkOut: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nights < 1) {
      setDateError('Please choose at least 1 night.');
      return;
    }
    setGuestsPopoverOpen(false);
    onCheckAvailability();
  };

  return (
    <section
      id="book-now"
      className="relative py-28 sm:py-36 px-4 sm:px-10 bg-[#111111] overflow-hidden scroll-mt-14"
    >
      {/* Full-Bleed Boutique Bedroom Backdrop */}
      <div className="absolute inset-0">
        <ResilientImage
          src={IMAGES.roomSuite}
          alt="Hotel 6000 colorful boutique room with red headboard and crisp white bedspread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/58 via-black/48 to-black/75" />
      </div>

      <div className="relative z-10 max-w-[1120px] mx-auto text-center">
        <BubbleSplitHeading
          line1={t.bookTitle}
          colorClass="text-white"
          align="center"
          sizeClass="text-[clamp(4rem,13.5vw,12rem)]"
        />

        <p className="mt-5 font-editorial text-lg sm:text-[22px] text-white/95 max-w-2xl mx-auto leading-relaxed">
          {t.bookSub}
        </p>

        {/* Floating White Rounded Booking Bar (matching Hotel 6000 reference) */}
        <form
          onSubmit={handleSubmit}
          aria-label="Room availability search"
          className="mt-12 bg-white text-[#111111] rounded-[28px] p-5 sm:p-7 shadow-2xl text-left"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
            {/* Check-In Date Picker */}
            <div className="md:col-span-3 relative">
              <label
                htmlFor="booking-checkin"
                className="block font-ui text-[11px] font-semibold text-[#111111]/65 mb-1.5 pl-2"
              >
                Check-In:
              </label>
              <div className="relative flex items-center justify-between rounded-full border border-black/15 hover:border-[#DE527D] px-4 py-2.5 bg-white transition-colors">
                <div className="flex items-center gap-3 pointer-events-none">
                  <span className="font-ui text-2xl sm:text-[28px] font-extrabold leading-none tabular-nums">
                    {checkInParts.day}
                  </span>
                  <div className="leading-tight">
                    <span className="block font-ui text-[11px] font-extrabold tracking-wide uppercase">
                      {checkInParts.monthYear}
                    </span>
                    <span className="block font-ui text-xs text-[#111111]/65">
                      {checkInParts.weekday}
                    </span>
                  </div>
                </div>
                <Calendar className="w-5 h-5 text-[#DE527D] shrink-0 pointer-events-none" aria-hidden="true" />
                <input
                  id="booking-checkin"
                  type="date"
                  value={search.checkIn}
                  min="2026-12-13"
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  aria-label="Check-In Date"
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
              </div>
            </div>

            {/* Check-Out Date Picker */}
            <div className="md:col-span-3 relative">
              <label
                htmlFor="booking-checkout"
                className="block font-ui text-[11px] font-semibold text-[#111111]/65 mb-1.5 pl-2"
              >
                Check-Out:
              </label>
              <div className="relative flex items-center justify-between rounded-full border border-black/15 hover:border-[#DE527D] px-4 py-2.5 bg-white transition-colors">
                <div className="flex items-center gap-3 pointer-events-none">
                  <span className="font-ui text-2xl sm:text-[28px] font-extrabold leading-none tabular-nums">
                    {checkOutParts.day}
                  </span>
                  <div className="leading-tight">
                    <span className="block font-ui text-[11px] font-extrabold tracking-wide uppercase">
                      {checkOutParts.monthYear}
                    </span>
                    <span className="block font-ui text-xs text-[#111111]/65">
                      {checkOutParts.weekday}
                    </span>
                  </div>
                </div>
                <Calendar className="w-5 h-5 text-[#DE527D] shrink-0 pointer-events-none" aria-hidden="true" />
                <input
                  id="booking-checkout"
                  type="date"
                  value={search.checkOut}
                  min={addDaysIso(search.checkIn, 1)}
                  onChange={(e) => handleCheckOutChange(e.target.value)}
                  aria-label="Check-Out Date"
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
              </div>
            </div>

            {/* Persons & Rooms Selector Popover */}
            <div className="md:col-span-3 relative">
              <span className="block font-ui text-[11px] font-semibold text-[#111111]/65 mb-1.5 pl-2">
                Persons:
              </span>
              <button
                type="button"
                aria-expanded={guestsPopoverOpen}
                aria-label={`Select guests and rooms: ${search.guests} guests, ${search.rooms} rooms`}
                onClick={() => setGuestsPopoverOpen((v) => !v)}
                className="w-full flex items-center justify-between rounded-full border border-black/15 hover:border-[#DE527D] px-4 py-2.5 bg-white transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 text-left">
                  <span className="font-ui text-2xl sm:text-[28px] font-extrabold leading-none tabular-nums">
                    {search.guests}
                  </span>
                  <div className="leading-tight">
                    <span className="block font-ui text-[11px] font-extrabold tracking-wide uppercase">
                      GUESTS & ROOMS:
                    </span>
                    <span className="block font-ui text-xs text-[#111111]/65 tabular-nums">
                      Rooms: {search.rooms}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#DE527D] transition-transform ${
                    guestsPopoverOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {guestsPopoverOpen && (
                <div className="absolute left-0 right-0 sm:w-72 top-full mt-2 z-30 bg-white rounded-2xl border border-black/15 shadow-2xl p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-ui text-sm font-bold">Guests</p>
                      <p className="text-xs text-black/60">1 – 8 travellers</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        onClick={() =>
                          onChangeSearch({
                            ...search,
                            guests: Math.max(1, search.guests - 1),
                          })
                        }
                        className="w-8 h-8 rounded-full border border-black/15 hover:border-[#111111] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-ui font-bold tabular-nums">
                        {search.guests}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        onClick={() =>
                          onChangeSearch({
                            ...search,
                            guests: Math.min(8, search.guests + 1),
                          })
                        }
                        className="w-8 h-8 rounded-full border border-black/15 hover:border-[#111111] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-black/10">
                    <div>
                      <p className="font-ui text-sm font-bold">Rooms</p>
                      <p className="text-xs text-black/60">Up to 4 rooms</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        aria-label="Decrease rooms"
                        onClick={() =>
                          onChangeSearch({
                            ...search,
                            rooms: Math.max(1, search.rooms - 1),
                          })
                        }
                        className="w-8 h-8 rounded-full border border-black/15 hover:border-[#111111] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-ui font-bold tabular-nums">
                        {search.rooms}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase rooms"
                        onClick={() =>
                          onChangeSearch({
                            ...search,
                            rooms: Math.min(4, search.rooms + 1),
                          })
                        }
                        className="w-8 h-8 rounded-full border border-black/15 hover:border-[#111111] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setGuestsPopoverOpen(false)}
                    className="w-full py-2 rounded-full bg-[#111111] text-white font-ui text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="md:col-span-3 flex flex-col justify-end">
              <button
                type="submit"
                className="w-full h-[56px] rounded-full bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shadow-md"
              >
                {t.checkAvailability}
              </button>
            </div>
          </div>

          {/* Sub-row: Promo Code + Modify/Cancel Reservation */}
          <div className="mt-4 pt-3 border-t border-black/8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-ui">
            <button
              type="button"
              onClick={() => setPromoOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#DE527D] hover:text-[#111111] transition-colors cursor-pointer"
            >
              <Tag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Promo code{search.promoCode ? `: ${search.promoCode.toUpperCase()}` : ':'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenManageReservation}
              className="inline-flex items-center gap-1.5 font-semibold text-[#DE527D] hover:text-[#111111] transition-colors cursor-pointer"
            >
              <FileEdit className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                modify/cancel an existing reservation
                {activeReservationCount > 0 ? ` (${activeReservationCount})` : ''}
              </span>
            </button>

            <span className="text-black/55 font-medium tabular-nums">
              Direct rates from {formatMoney(185, currency, 0)} / night
            </span>
          </div>

          {/* Expandable Promo Code Field */}
          {promoOpen && (
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3 bg-[#F6F5F3] rounded-2xl p-3.5">
              <label htmlFor="promo-code-input" className="text-xs font-ui font-bold text-black/75">
                Enter Promo Code:
              </label>
              <input
                id="promo-code-input"
                type="text"
                value={search.promoCode}
                onChange={(e) =>
                  onChangeSearch({ ...search, promoCode: e.target.value.toUpperCase() })
                }
                placeholder="e.g. OPEN2027"
                className="px-4 py-2 rounded-full border border-black/15 bg-white text-xs font-ui font-bold uppercase tracking-wider w-44 focus:outline-2 focus:outline-[#DE527D]"
              />
              {search.promoCode.trim() && (
                <span
                  className={`text-xs font-ui font-semibold inline-flex items-center gap-1 ${
                    promoStatus.valid ? 'text-emerald-700' : 'text-[#b42318]'
                  }`}
                >
                  {promoStatus.valid && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                  {promoStatus.message}
                </span>
              )}
            </div>
          )}

          {dateError && (
            <p role="alert" className="mt-3 text-center text-xs font-ui font-bold text-[#b42318]">
              {dateError}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
