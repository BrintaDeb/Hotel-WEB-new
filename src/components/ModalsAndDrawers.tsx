import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Check,
  CheckCircle2,
  MapPin,
  Clock,
  Smartphone,
  ShieldCheck,
  Train,
  Sparkles,
  AlertCircle,
  Search,
  Briefcase,
  Newspaper,
  Scale,
  Cookie,
  Copy,
  Download,
  KeyRound,
} from 'lucide-react';
import {
  CONSTRUCTION_UPDATES,
  DINING_VENUES,
  FAQ_ITEMS,
  GUEST_PROFILES,
  IMAGES,
  JOB_OPENINGS,
  LUCERNE_SPOTS,
  MEETING_SPACES,
  ROOM_CATEGORIES,
  type RoomCategory,
} from '../data/hotelData';
import {
  BREAKFAST_PER_GUEST_NIGHT,
  STAY_ADDONS,
  buildReservationIcs,
  calculateNights,
  calculateStayPricing,
  filterEligibleRooms,
  findReservationByCode,
  formatMoney,
  generateConfirmationCode,
  isValidEmail,
  type CurrencyCode,
  type ReservationRecord,
} from '../utils/bookingEngine';
import type { BookingSearchState } from './BookNowSection';
import { ResilientImage } from './ScrollAnimations';
import { LucerneWalkingMap, RoomCompareModal } from './LucerneMapModal';

function triggerIcsDownload(record: ReservationRecord) {
  const ics = buildReservationIcs(record);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Hotel6000-${record.confirmationCode}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

interface ModalsAndDrawersProps {
  activeModal: string | null;
  selectedRoom: RoomCategory | null;
  currency: CurrencyCode;
  bookingSearch: BookingSearchState;
  reservations: ReservationRecord[];
  onClose: () => void;
  onStartBookingForRoom: (room: RoomCategory) => void;
  onCreateReservation: (record: ReservationRecord) => void;
  onCancelReservation: (code: string) => void;
  onApplyPromoAndBook: (promoCode: string) => void;
}

export function ModalsAndDrawers({
  activeModal,
  selectedRoom,
  currency,
  bookingSearch,
  reservations,
  onClose,
  onStartBookingForRoom,
  onCreateReservation,
  onCancelReservation,
  onApplyPromoAndBook,
}: ModalsAndDrawersProps) {
  useEffect(() => {
    if (!activeModal && !selectedRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, selectedRoom, onClose]);

  const isOpen = Boolean(activeModal || selectedRoom);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Hotel 6000 Details"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/72 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-white text-[#111111] rounded-[28px] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="sticky top-4 float-right mr-4 mt-4 z-20 w-10 h-10 rounded-full bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer shadow-md"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="p-6 sm:p-9 clear-both">
              {selectedRoom && activeModal !== 'availability' && (
                <RoomDetailModalContent
                  room={selectedRoom}
                  currency={currency}
                  onBook={() => onStartBookingForRoom(selectedRoom)}
                />
              )}

              {activeModal === 'room-compare' && (
                <RoomCompareModal
                  currency={currency}
                  onSelectRoom={(room) => onStartBookingForRoom(room)}
                />
              )}

              {activeModal === 'availability' && (
                <AvailabilityCheckoutModal
                  bookingSearch={bookingSearch}
                  currency={currency}
                  initialRoomId={selectedRoom?.id ?? null}
                  onConfirm={onCreateReservation}
                  onClose={onClose}
                />
              )}

              {activeModal === 'manage-booking' && (
                <ManageBookingModal
                  reservations={reservations}
                  currency={currency}
                  onCancelReservation={onCancelReservation}
                />
              )}

              {activeModal === 'best-price' && (
                <BestPriceModal onApplyPromo={() => onApplyPromoAndBook('OPEN2027')} />
              )}

              {activeModal === 'dining' && <DiningModal />}
              {activeModal === 'meetings' && <MeetingsModal />}
              {(activeModal === 'lucerne' || activeModal?.startsWith('lucerne:')) && (
                <LucerneGuideModal
                  initialCategory={
                    (activeModal.startsWith('lucerne:')
                      ? activeModal.replace('lucerne:', '')
                      : 'all') as 'all' | 'lake' | 'mountains' | 'culture' | 'food'
                  }
                />
              )}
              {activeModal === 'about' && <AboutModal />}
              {activeModal === 'self-checkin' && <SelfCheckinModal />}
              {activeModal === 'construction' && <ConstructionModal />}
              {activeModal === 'faq' && <FaqModal />}
              {activeModal === 'location' && <LocationModal />}
              {activeModal === 'careers' && <CareersModal />}
              {activeModal === 'media' && <MediaModal />}
              {activeModal === 'imprint' && <ImprintModal />}
              {activeModal === 'privacy' && <PrivacyModal />}
              {activeModal === 'cookies' && <CookieSettingsModal onClose={onClose} />}
              {activeModal?.startsWith('guest:') && (
                <GuestProfileModal
                  profileId={activeModal.replace('guest:', '')}
                  currency={currency}
                  onSelectRoom={(room) => onStartBookingForRoom(room)}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function RoomDetailModalContent({
  room,
  currency,
  onBook,
}: {
  room: RoomCategory;
  currency: CurrencyCode;
  onBook: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl overflow-hidden aspect-[16/9]">
        <ResilientImage
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover"
          style={{ objectPosition: room.imagePosition }}
        />
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <p className="font-ui text-xs font-bold uppercase tracking-[0.18em] text-[#DE527D]">
            {room.tag} · {room.sizeSqm} m² · {room.floorRange}
          </p>
          <h3 className="mt-1 font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
            {room.name}
          </h3>
        </div>
        <div className="text-right">
          <span className="font-ui text-2xl font-extrabold tabular-nums">
            {formatMoney(room.baseRateChf, currency, 0)}
          </span>
          <span className="block text-xs text-black/60 font-ui">per night · direct rate</span>
        </div>
      </div>

      <p className="font-editorial text-lg text-[#111111]/85 leading-relaxed">
        {room.summary}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-black/10 text-sm">
        <div>
          <span className="font-ui text-[11px] font-bold uppercase tracking-wider text-black/55 block">
            Capacity
          </span>
          <span className="font-editorial text-base">{room.capacityLabel}</span>
        </div>
        <div>
          <span className="font-ui text-[11px] font-bold uppercase tracking-wider text-black/55 block">
            Bedding
          </span>
          <span className="font-editorial text-base">{room.bedConfig}</span>
        </div>
      </div>

      <div>
        <h4 className="font-ui text-xs font-bold uppercase tracking-[0.18em] text-black/60 mb-3">
          Included in every room
        </h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {room.amenities.map((amenity) => (
            <li key={amenity} className="flex items-center gap-2 text-sm font-editorial">
              <Check className="w-4 h-4 text-[#DE527D] shrink-0" aria-hidden="true" />
              <span>{amenity}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={onBook}
          className="px-8 py-3.5 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          Reserve {room.name}
        </button>
      </div>
    </div>
  );
}

function AvailabilityCheckoutModal({
  bookingSearch,
  currency,
  initialRoomId,
  onConfirm,
  onClose,
}: {
  bookingSearch: BookingSearchState;
  currency: CurrencyCode;
  initialRoomId: string | null;
  onConfirm: (record: ReservationRecord) => void;
  onClose: () => void;
}) {
  const nights = Math.max(1, calculateNights(bookingSearch.checkIn, bookingSearch.checkOut));
  const eligibleRooms = filterEligibleRooms(
    ROOM_CATEGORIES,
    bookingSearch.guests,
    bookingSearch.rooms
  );

  const defaultSelected =
    eligibleRooms.find((r) => r.id === initialRoomId) ?? eligibleRooms[0] ?? null;

  const [chosenRoomId, setChosenRoomId] = useState<string>(defaultSelected?.id ?? '');
  const [includeBreakfast, setIncludeBreakfast] = useState(true);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState<ReservationRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const chosenRoom = eligibleRooms.find((r) => r.id === chosenRoomId) ?? eligibleRooms[0] ?? null;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const pricing = chosenRoom
    ? calculateStayPricing({
        baseRateChf: chosenRoom.baseRateChf,
        nights,
        rooms: bookingSearch.rooms,
        guests: bookingSearch.guests,
        includeBreakfast,
        addonIds: selectedAddons,
        promoCode: bookingSearch.promoCode,
      })
    : null;

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!chosenRoom || !pricing) {
      setFormError('Please select a room category.');
      return;
    }
    if (!guestName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!isValidEmail(guestEmail)) {
      setFormError('Please enter a valid e-mail address for your digital key link.');
      return;
    }

    const record: ReservationRecord = {
      confirmationCode: generateConfirmationCode(),
      roomId: chosenRoom.id,
      roomName: chosenRoom.name,
      checkIn: bookingSearch.checkIn,
      checkOut: bookingSearch.checkOut,
      nights,
      guests: bookingSearch.guests,
      rooms: bookingSearch.rooms,
      includeBreakfast,
      addons: selectedAddons,
      promoCode: pricing.appliedPromoLabel ? bookingSearch.promoCode.toUpperCase() : null,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      specialRequests: specialRequests.trim(),
      totalChf: pricing.totalChf,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    onConfirm(record);
    setConfirmedRecord(record);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      // Clipboard API may be restricted in sandbox
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  if (confirmedRecord) {
    return (
      <div className="text-center py-6 space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
        </div>
        <div>
          <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
            Direct Booking Confirmed
          </p>
          <h3 className="mt-2 font-mega uppercase text-3xl sm:text-4xl text-[#111111]">
            See you in Lucerne!
          </h3>
        </div>

        <div className="max-w-md mx-auto rounded-2xl bg-[#F6F5F3] p-6 text-left space-y-2.5 text-sm">
          <div className="flex justify-between items-center pb-2.5 border-b border-black/10">
            <span className="font-ui text-xs uppercase font-bold text-black/55">
              Confirmation Code
            </span>
            <div className="flex items-center gap-2">
              <span
                data-testid="booking-confirmation-code"
                className="font-ui font-extrabold text-base text-[#DE527D] tabular-nums"
              >
                {confirmedRecord.confirmationCode}
              </span>
              <button
                type="button"
                onClick={() => handleCopyCode(confirmedRecord.confirmationCode)}
                aria-label="Copy confirmation code"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-black/10 hover:border-[#DE527D] text-[11px] font-ui font-bold text-[#111111] cursor-pointer"
              >
                <Copy className="w-3 h-3" aria-hidden="true" />
                <span>{copiedCode ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-black/65">Guest</span>
            <span className="font-semibold">{confirmedRecord.guestName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-black/65">Room</span>
            <span className="font-semibold">
              {confirmedRecord.rooms} × {confirmedRecord.roomName}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-black/65">Dates</span>
            <span className="font-semibold tabular-nums">
              {confirmedRecord.checkIn} → {confirmedRecord.checkOut} ({confirmedRecord.nights}n)
            </span>
          </div>
          <div className="flex justify-between pt-2.5 border-t border-black/10 text-base font-bold">
            <span>Total Paid at Check-in</span>
            <span className="tabular-nums">{formatMoney(confirmedRecord.totalChf, currency, 2)}</span>
          </div>
        </div>

        <p className="font-editorial text-sm text-black/70 max-w-md mx-auto">
          Your digital Self-Check-in link and complimentary Lucerne Visitor Card have been saved for{' '}
          <strong>{confirmedRecord.guestEmail}</strong>. You can look up or cancel anytime using your confirmation code.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => triggerIcsDownload(confirmedRecord)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[14px] border border-[#111111] hover:bg-[#F6F5F3] text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Add to Calendar (.ics)</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-3 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            Back to Hotel 6000
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
          Direct Availability · Best Price Guarantee
        </p>
        <h3 className="mt-1 font-mega uppercase text-3xl sm:text-4xl text-[#111111]">
          Choose Your Room
        </h3>
        <p className="mt-1 font-ui text-xs text-black/65 tabular-nums">
          {bookingSearch.checkIn} to {bookingSearch.checkOut} · {nights}{' '}
          {nights === 1 ? 'night' : 'nights'} · {bookingSearch.guests}{' '}
          {bookingSearch.guests === 1 ? 'guest' : 'guests'} · {bookingSearch.rooms}{' '}
          {bookingSearch.rooms === 1 ? 'room' : 'rooms'}
        </p>
      </div>

      {eligibleRooms.length === 0 ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-ui font-bold text-amber-900">
              Increase room count for {bookingSearch.guests} guests
            </p>
            <p className="font-editorial text-amber-800 mt-1">
              Our largest rooms accommodate up to 4 guests per room. Please select 2 or more rooms in the booking bar.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleConfirmSubmit} className="space-y-6" noValidate>
          {/* Eligible Room Options */}
          <div className="space-y-3">
            {eligibleRooms.map((room) => {
              const isSelected = chosenRoom?.id === room.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setChosenRoomId(room.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'border-[#DE527D] bg-[#DE527D]/5'
                      : 'border-black/10 hover:border-black/30'
                  }`}
                >
                  <div>
                    <p className="font-ui font-extrabold text-base text-[#111111]">
                      {room.name}
                    </p>
                    <p className="font-ui text-xs text-black/60 mt-0.5">
                      {room.capacityLabel} · {room.sizeSqm} m² · {room.bedConfig}
                    </p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <span className="font-ui text-lg font-extrabold tabular-nums">
                      {formatMoney(room.baseRateChf, currency, 0)}
                    </span>
                    <span className="block text-[11px] text-black/55 font-ui">per night</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Eats 6000 Breakfast + Curated Direct Stay Add-Ons */}
          <div className="space-y-2.5">
            <p className="font-ui text-xs font-extrabold uppercase tracking-[0.16em] text-black/55">
              Customize Your Stay
            </p>

            <label className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F6F5F3] cursor-pointer">
              <div>
                <span className="font-ui font-bold text-sm block">
                  Eats 6000 Breakfast Buffet
                </span>
                <span className="font-editorial text-xs text-black/65">
                  Artisan sourdough, Alpine cheeses & barista coffee (+{formatMoney(BREAKFAST_PER_GUEST_NIGHT, currency, 0)}/guest/night)
                </span>
              </div>
              <input
                type="checkbox"
                checked={includeBreakfast}
                onChange={(e) => setIncludeBreakfast(e.target.checked)}
                className="w-5 h-5 accent-[#DE527D] cursor-pointer shrink-0"
              />
            </label>

            {STAY_ADDONS.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-black/10 hover:border-black/25 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="font-ui font-bold text-sm block">{addon.label}</span>
                    <span className="font-editorial text-xs text-black/65">
                      {addon.description} (+{formatMoney(addon.priceChf, currency, 0)}/{addon.billing === 'per-guest' ? 'guest' : 'stay'})
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAddon(addon.id)}
                    className="w-5 h-5 accent-[#DE527D] cursor-pointer shrink-0"
                  />
                </label>
              );
            })}
          </div>

          {/* Price Breakdown */}
          {pricing && (
            <div className="rounded-2xl border border-black/10 p-5 space-y-2 text-sm font-ui">
              <div className="flex justify-between">
                <span className="text-black/70">
                  Room subtotal ({pricing.rooms} × {pricing.nights}n)
                </span>
                <span className="tabular-nums font-semibold">
                  {formatMoney(pricing.roomSubtotal, currency, 2)}
                </span>
              </div>
              {pricing.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>{pricing.appliedPromoLabel}</span>
                  <span className="tabular-nums">-{formatMoney(pricing.discountAmount, currency, 2)}</span>
                </div>
              )}
              {pricing.breakfastTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-black/70">Eats 6000 Breakfast</span>
                  <span className="tabular-nums font-semibold">
                    {formatMoney(pricing.breakfastTotal, currency, 2)}
                  </span>
                </div>
              )}
              {pricing.addonsTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-black/70">Stay Enhancements ({selectedAddons.length})</span>
                  <span className="tabular-nums font-semibold">
                    {formatMoney(pricing.addonsTotal, currency, 2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-black/70">Lucerne City Tax & Visitor Card</span>
                <span className="tabular-nums font-semibold">
                  {formatMoney(pricing.cityTax, currency, 2)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-black/10 text-base font-extrabold">
                <span>Total ({currency})</span>
                <span className="tabular-nums">{formatMoney(pricing.totalChf, currency, 2)}</span>
              </div>
            </div>
          )}

          {/* Guest Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="checkout-name" className="block font-ui text-xs font-bold mb-1.5">
                Full Name *
              </label>
              <input
                id="checkout-name"
                type="text"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  setFormError('');
                }}
                placeholder="e.g. Elena Meier"
                className="w-full px-4 py-3 rounded-xl border border-black/20 text-sm focus:outline-2 focus:outline-[#DE527D]"
              />
            </div>
            <div>
              <label htmlFor="checkout-email" className="block font-ui text-xs font-bold mb-1.5">
                E-Mail Address *
              </label>
              <input
                id="checkout-email"
                type="email"
                value={guestEmail}
                onChange={(e) => {
                  setGuestEmail(e.target.value);
                  setFormError('');
                }}
                placeholder="elena@example.ch"
                className="w-full px-4 py-3 rounded-xl border border-black/20 text-sm focus:outline-2 focus:outline-[#DE527D]"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="checkout-notes" className="block font-ui text-xs font-bold mb-1.5">
                Special Requests (Optional)
              </label>
              <input
                id="checkout-notes"
                type="text"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="High floor, baby cot, late arrival, bike storage..."
                className="w-full px-4 py-3 rounded-xl border border-black/20 text-sm focus:outline-2 focus:outline-[#DE527D]"
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-ui font-bold text-[#b42318]">
              {formError}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-[14px] border border-black/15 font-ui text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-3.5 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Confirm Direct Reservation
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function ManageBookingModal({
  reservations,
  currency,
  onCancelReservation,
}: {
  reservations: ReservationRecord[];
  currency: CurrencyCode;
  onCancelReservation: (code: string) => void;
}) {
  const [queryCode, setQueryCode] = useState(
    reservations[0]?.confirmationCode ?? ''
  );
  const [lookupResult, setLookupResult] = useState<ReservationRecord | null>(
    reservations[0] ?? null
  );
  const [notFound, setNotFound] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findReservationByCode(reservations, queryCode);
    setLookupResult(found);
    setNotFound(!found);
  };

  // Sync status if cancelled
  const liveRecord = lookupResult
    ? findReservationByCode(reservations, lookupResult.confirmationCode)
    : null;

  return (
    <div className="space-y-6">
      <div>
        <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
          Self-Service Booking Portal
        </p>
        <h3 className="mt-1 font-mega uppercase text-3xl sm:text-4xl text-[#111111]">
          Manage Reservation
        </h3>
        <p className="mt-2 font-editorial text-base text-black/75">
          Enter your Hotel 6000 confirmation code to inspect your booking, preview your digital mobile key, export to calendar, or cancel free up to 24 hours before arrival.
        </p>
      </div>

      <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
        <label htmlFor="lookup-code" className="sr-only">
          Confirmation Code
        </label>
        <input
          id="lookup-code"
          type="text"
          value={queryCode}
          onChange={(e) => {
            setQueryCode(e.target.value.toUpperCase());
            setNotFound(false);
          }}
          placeholder="H6000-XXXXXX"
          className="flex-1 px-4 py-3 rounded-full border border-black/20 font-ui text-sm font-bold uppercase tracking-wider focus:outline-2 focus:outline-[#DE527D]"
        />
        <button
          type="submit"
          className="px-7 py-3 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          Find Booking
        </button>
      </form>

      {notFound && (
        <p role="alert" className="text-sm font-ui text-[#b42318]">
          No reservation found matching “{queryCode}”. Complete a reservation first or check your confirmation code.
        </p>
      )}

      {liveRecord && (
        <div className="space-y-4">
          {/* Digital Mobile Key & Visitor Card Preview for Confirmed Stays */}
          {liveRecord.status === 'confirmed' && (
            <div className="rounded-2xl bg-[#111111] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 font-ui text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
                  <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                  Hotel 6000 Digital Mobile Key · Ready 24h Pre-Arrival
                </div>
                <p className="font-mega uppercase text-2xl tracking-tight">
                  {liveRecord.roomName}
                </p>
                <p className="font-editorial text-xs text-white/75">
                  Includes complimentary Lucerne Zone 10 Visitor Card for {liveRecord.guests}{' '}
                  {liveRecord.guests === 1 ? 'guest' : 'guests'}
                </p>
              </div>
              <div className="sm:text-right font-ui text-xs tabular-nums">
                <span className="block text-white/55 uppercase tracking-wider">Code</span>
                <span className="text-base font-extrabold text-[#DE527D]">
                  {liveRecord.confirmationCode}
                </span>
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-black/15 p-6 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <span className="font-ui font-extrabold text-base">
                {liveRecord.confirmationCode}
              </span>
              <span
                className={`font-ui text-xs font-extrabold uppercase tracking-wider ${
                  liveRecord.status === 'confirmed' ? 'text-emerald-700' : 'text-[#b42318]'
                }`}
              >
                Status: {liveRecord.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 font-editorial">
              <div>
                <span className="block font-ui text-[11px] uppercase text-black/50">Guest</span>
                {liveRecord.guestName} ({liveRecord.guestEmail})
              </div>
              <div>
                <span className="block font-ui text-[11px] uppercase text-black/50">Room</span>
                {liveRecord.rooms} × {liveRecord.roomName}
              </div>
              <div>
                <span className="block font-ui text-[11px] uppercase text-black/50">Stay</span>
                {liveRecord.checkIn} → {liveRecord.checkOut} ({liveRecord.nights} nights)
              </div>
              <div>
                <span className="block font-ui text-[11px] uppercase text-black/50">Total</span>
                <span className="tabular-nums font-semibold">
                  {formatMoney(liveRecord.totalChf, currency, 2)}
                </span>
              </div>
            </div>

            {liveRecord.status === 'confirmed' && (
              <div className="pt-3 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => triggerIcsDownload(liveRecord)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[12px] border border-black/15 hover:border-[#111111] font-ui text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Export .ics
                </button>
                <button
                  type="button"
                  onClick={() => onCancelReservation(liveRecord.confirmationCode)}
                  className="px-6 py-2.5 rounded-[12px] border border-[#b42318] text-[#b42318] hover:bg-[#b42318] hover:text-white font-ui text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Cancel Reservation
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function BestPriceModal({ onApplyPromo }: { onApplyPromo: () => void }) {
  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
        Direct Booking Promise
      </div>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Best Price Guarantee
      </h3>
      <p className="font-editorial text-lg text-black/80 leading-relaxed">
        Booking directly on hotel6000.ch always gives you the lowest available rate in Lucerne—no hidden platform fees, instant flexibility, and exclusive direct perks.
      </p>
      <ul className="space-y-3 border-y border-black/10 py-5">
        {[
          'Guaranteed lowest online rate compared to any third-party booking platform',
          'Flexible free cancellation up to 24 hours before check-in (3 pm)',
          'Complimentary digital Lucerne Visitor Card for free local buses & trains',
          'Priority room selection & instant smartphone keyless Self-Check-in',
        ].map((item) => (
          <li key={item} className="flex items-start gap-2.5 font-editorial text-base">
            <Check className="w-5 h-5 text-[#DE527D] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onApplyPromo}
          className="px-7 py-3.5 rounded-full bg-[#DE527D] hover:bg-[#111111] text-[#111111] hover:text-white font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          Apply OPEN2027 (-15%) & Book Now
        </button>
      </div>
    </div>
  );
}

function DiningModal() {
  return (
    <div className="space-y-6">
      <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
        Eat & Drink at Tribschenstrasse 7
      </p>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Four Distinct Venues
      </h3>
      <div className="space-y-6">
        {DINING_VENUES.map((venue) => (
          <div key={venue.id} className="rounded-2xl border border-black/10 p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-ui font-extrabold text-xl">{venue.name}</h4>
              <span className="font-ui text-xs font-bold text-[#DE527D]">{venue.hours}</span>
            </div>
            <p className="font-ui text-xs uppercase tracking-wider text-black/55">
              {venue.subtitle} · {venue.floor}
            </p>
            <p className="font-editorial text-base text-black/80">{venue.description}</p>
            <ul className="pt-2 space-y-1.5 text-sm font-editorial">
              {venue.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#DE527D] shrink-0" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function MeetingsModal() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [groupSize, setGroupSize] = useState('16');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email)) {
      setError('Please enter your name and a valid work e-mail.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
        Meet & Chill · Lucerne
      </p>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Spaces for Ideas & Apéros
      </h3>

      <div className="space-y-4">
        {MEETING_SPACES.map((space) => (
          <div key={space.id} className="rounded-2xl border border-black/10 p-5 space-y-2">
            <div className="flex flex-wrap justify-between items-baseline gap-2">
              <h4 className="font-ui font-extrabold text-lg">{space.name}</h4>
              <span className="font-ui text-xs font-bold text-[#DE527D] tabular-nums">
                {space.rateHalfDayChf === 0 ? 'Free for hotel guests' : `From CHF ${space.rateHalfDayChf} / half-day`}
              </span>
            </div>
            <p className="font-ui text-xs text-black/55">
              {space.capacity} · {space.area}
            </p>
            <p className="font-editorial text-sm text-black/80">{space.description}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#F6F5F3] p-5 sm:p-6">
        <h4 className="font-ui font-extrabold text-base mb-3">Request an Event or Workshop Quote</h4>
        {submitted ? (
          <div role="status" className="flex items-center gap-2 text-emerald-700 font-ui text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span>Inquiry received for {groupSize} guests! Our Lucerne events team will reply to {email}.</span>
          </div>
        ) : (
          <form onSubmit={handleInquiry} className="grid grid-cols-1 sm:grid-cols-3 gap-3" noValidate>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              aria-label="Your Name"
              className="px-4 py-2.5 rounded-xl border border-black/15 bg-white text-sm"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work E-Mail"
              aria-label="Work E-Mail"
              className="px-4 py-2.5 rounded-xl border border-black/15 bg-white text-sm"
            />
            <input
              type="number"
              min="4"
              max="80"
              value={groupSize}
              onChange={(e) => setGroupSize(e.target.value)}
              placeholder="Guests"
              aria-label="Number of attendees"
              className="px-4 py-2.5 rounded-xl border border-black/15 bg-white text-sm tabular-nums"
            />
            {error && <p role="alert" className="sm:col-span-3 text-xs text-[#b42318] font-ui font-semibold">{error}</p>}
            <button
              type="submit"
              className="sm:col-span-3 py-3 rounded-full bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Send Space Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function LucerneGuideModal({
  initialCategory = 'all',
}: {
  initialCategory?: 'all' | 'lake' | 'mountains' | 'culture' | 'food';
}) {
  const [cat, setCat] = useState<'all' | 'lake' | 'mountains' | 'culture' | 'food'>(initialCategory);
  useEffect(() => {
    setCat(initialCategory);
  }, [initialCategory]);
  const spots = cat === 'all' ? LUCERNE_SPOTS : LUCERNE_SPOTS.filter((s) => s.category === cat);

  return (
    <div className="space-y-6">
      <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
        Curated Insider Guide · From Tribschenstrasse 7
      </p>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Experience Lucerne
      </h3>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'All Spots' },
          { id: 'lake', label: 'Lake' },
          { id: 'mountains', label: 'Mountains' },
          { id: 'culture', label: 'Culture' },
          { id: 'food', label: 'Local Food' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCat(tab.id as typeof cat)}
            className={`px-4 py-2 rounded-full font-ui text-xs font-bold cursor-pointer transition-colors ${
              cat === tab.id ? 'bg-[#111111] text-white' : 'bg-[#F6F5F3] text-black/75 hover:bg-black/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {spots.map((spot) => (
          <div key={spot.id} className="rounded-2xl border border-black/10 p-5 space-y-2">
            <div className="flex justify-between items-baseline gap-2">
              <h4 className="font-ui font-extrabold text-base">{spot.name}</h4>
              <span className="font-ui text-xs font-bold text-[#DE527D] whitespace-nowrap">
                {spot.walkTime}
              </span>
            </div>
            <p className="font-editorial text-sm text-black/80">{spot.summary}</p>
            <p className="text-xs font-ui text-black/60 pt-1">
              <strong>6000 Tip:</strong> {spot.tip}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutModal() {
  return (
    <div className="space-y-6">
      <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
        3-Star Superior · Opening Summer 2027
      </p>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        About Hotel 6000
      </h3>
      <div className="rounded-2xl overflow-hidden aspect-[16/9]">
        <ResilientImage src={IMAGES.heroNight} alt="Hotel 6000 Lucerne exterior" className="w-full h-full object-cover" />
      </div>
      <p className="font-editorial text-lg leading-relaxed text-black/85">
        Named after Lucerne’s iconic postal district, Hotel 6000 brings 150 design-forward rooms to Tribschenstrasse 7—bridging Lake Lucerne, the creative Neustadt quarter, and the Swiss Alps.
      </p>
      <div className="grid grid-cols-3 gap-4 border-y border-black/10 py-5 text-center font-ui">
        <div>
          <span className="block text-3xl font-extrabold tabular-nums">150</span>
          <span className="text-xs text-black/60">Rooms & Suites</span>
        </div>
        <div>
          <span className="block text-3xl font-extrabold tabular-nums">6 min</span>
          <span className="text-xs text-black/60">Walk to Lake</span>
        </div>
        <div>
          <span className="block text-3xl font-extrabold tabular-nums">24/7</span>
          <span className="text-xs text-black/60">Digital Check-in</span>
        </div>
      </div>
    </div>
  );
}

function SelfCheckinModal() {
  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
        <Smartphone className="w-4 h-4" aria-hidden="true" />
        Zero Reception Queues
      </div>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Digital Self-Check-in
      </h3>
      <p className="font-editorial text-lg text-black/80">
        Arrive at 3 pm or 2 am—your room is ready on your schedule. Complete registration online before arrival and unlock your door straight from your phone.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { step: '01. Pre-Check-in', desc: 'Complete ID & digital Lucerne Visitor Card on your smartphone 24h before arrival.' },
          { step: '02. Keyless Entry', desc: 'Open the hotel entrance, lift, and room door via mobile key or 20-second lobby kiosk.' },
          { step: '03. Tap & Go Out', desc: 'Check out automatically by 11 am with an instant PDF receipt sent to your inbox.' },
        ].map((item) => (
          <div key={item.step} className="rounded-2xl bg-[#F6F5F3] p-5 space-y-2">
            <h4 className="font-ui font-extrabold text-sm text-[#DE527D]">{item.step}</h4>
            <p className="font-editorial text-sm text-black/80">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConstructionModal() {
  return (
    <div className="space-y-6">
      {/* Authentic Hotel 6000 Under Construction photo with yellow/black diagonal banner */}
      <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#111111]">
        <ResilientImage
          src={IMAGES.heroNight}
          alt="Hotel 6000 Tribschenstrasse 7 architectural preview"
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none"
        >
          <div className="w-[140%] -rotate-6 bg-[#FFD600] text-[#111111] border-y-4 border-[#111111] py-2.5 text-center shadow-xl">
            <span className="font-ui font-extrabold uppercase tracking-[0.26em] text-sm sm:text-base whitespace-nowrap">
              UNDER CONSTRUCTION · OPENING SUMMER 2027 · UNDER CONSTRUCTION
            </span>
          </div>
        </div>
      </div>

      <div>
        <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          UNDER CONSTRUCTION
        </div>
        <h3 className="mt-1 font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
          OPEN FROM SUMMER 2027
        </h3>
        <p className="mt-3 font-editorial text-base sm:text-lg text-black/80 leading-relaxed">
          Hotel 6000 at Tribschenstrasse 7 in Lucerne is currently being built. Hotel interior and exterior images shown on this site are visualisations of our final design, while photographs of Lucerne, Lake Lucerne, and the mountains show the real surroundings waiting right outside our door.
        </p>
      </div>

      <div className="space-y-4 pt-2 border-t border-black/10">
        <p className="font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-black/55">
          Construction Blog · Milestones
        </p>
        {CONSTRUCTION_UPDATES.map((entry) => (
          <div key={entry.phase} className="rounded-2xl border border-black/10 p-5 space-y-1.5">
            <span className="font-ui text-xs font-bold uppercase tracking-wider text-[#DE527D]">
              {entry.date}
            </span>
            <h4 className="font-ui font-extrabold text-lg">{entry.phase}</h4>
            <p className="font-editorial text-sm text-black/80">{entry.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FaqModal() {
  return (
    <div className="space-y-6">
      <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
        Good to Know
      </p>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Frequently Asked Questions
      </h3>
      <div className="divide-y divide-black/10">
        {FAQ_ITEMS.map((item) => (
          <div key={item.q} className="py-4 space-y-1.5">
            <h4 className="font-ui font-extrabold text-base">{item.q}</h4>
            <p className="font-editorial text-sm text-black/75 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LocationModal() {
  return (
    <div className="space-y-6">
      <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
        Tribschenstrasse 7 · 6005 Lucerne
      </p>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Getting Here & Contact
      </h3>

      {/* Interactive Lucerne Architectural Walking Map */}
      <LucerneWalkingMap />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#F6F5F3] p-5 space-y-1.5">
          <Train className="w-5 h-5 text-[#DE527D]" aria-hidden="true" />
          <h4 className="font-ui font-extrabold text-sm">By Train (SBB)</h4>
          <p className="font-editorial text-xs text-black/75">
            8 minutes flat walk from Bahnhof Luzern via Inseli & Tribschenstrasse, or 2 mins by Bus 6/7/8.
          </p>
        </div>
        <div className="rounded-2xl bg-[#F6F5F3] p-5 space-y-1.5">
          <MapPin className="w-5 h-5 text-[#DE527D]" aria-hidden="true" />
          <h4 className="font-ui font-extrabold text-sm">Address</h4>
          <p className="font-editorial text-xs text-black/75">
            Hotel 6000, Tribschenstrasse 7, 6005 Lucerne, Switzerland.
          </p>
        </div>
        <div className="rounded-2xl bg-[#F6F5F3] p-5 space-y-1.5">
          <Clock className="w-5 h-5 text-[#DE527D]" aria-hidden="true" />
          <h4 className="font-ui font-extrabold text-sm">Direct Contact</h4>
          <p className="font-editorial text-xs text-black/75">
            hello@hotel6000.ch · Digital guest concierge available 24/7.
          </p>
        </div>
      </div>
    </div>
  );
}

function GuestProfileModal({
  profileId,
  currency,
  onSelectRoom,
}: {
  profileId: string;
  currency: CurrencyCode;
  onSelectRoom: (room: RoomCategory) => void;
}) {
  const profile =
    GUEST_PROFILES.find((g) => g.id === profileId) ?? GUEST_PROFILES[0];
  const recommendedRoom =
    ROOM_CATEGORIES.find((r) => r.id === profile.recommendedRoomId) ?? ROOM_CATEGORIES[0];

  return (
    <div className="space-y-6">
      <p className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#DE527D]">
        Tailored for {profile.title}
      </p>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        {profile.title}
      </h3>
      <p className="font-editorial text-xl text-black/90">{profile.tagline}</p>
      <p className="font-editorial text-base text-black/75 leading-relaxed">{profile.description}</p>
      <ul className="space-y-2.5 border-y border-black/10 py-5">
        {profile.perks.map((perk) => (
          <li key={perk} className="flex items-center gap-2.5 font-editorial text-base">
            <Check className="w-4 h-4 text-[#DE527D] shrink-0" aria-hidden="true" />
            <span>{perk}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="font-ui text-xs font-bold text-black/60 tabular-nums">
          Recommended: {recommendedRoom.name} (from {formatMoney(recommendedRoom.baseRateChf, currency, 0)}/night)
        </span>
        <button
          type="button"
          onClick={() => onSelectRoom(recommendedRoom)}
          className="px-7 py-3 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          Book {recommendedRoom.name}
        </button>
      </div>
    </div>
  );
}

function CareersModal() {
  const [selectedRole, setSelectedRole] = useState(JOB_OPENINGS[0].title);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !isValidEmail(applicantEmail)) {
      setError('Please enter your name and a valid e-mail address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
        <Briefcase className="w-4 h-4" aria-hidden="true" />
        Team 6000 · Lucerne
      </div>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Careers & Jobs
      </h3>
      <p className="font-editorial text-lg text-black/80 leading-relaxed">
        We are building Lucerne’s freshest 3-star superior hotel team ahead of our Summer 2027 opening. Curious, warm, and digitally minded? Join us at Tribschenstrasse 7.
      </p>

      <div className="space-y-3">
        {JOB_OPENINGS.map((job) => (
          <div
            key={job.id}
            className="rounded-2xl border border-black/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="font-ui text-[11px] font-bold uppercase tracking-wider text-[#DE527D]">
                {job.department} · {job.workload} · Start {job.start}
              </span>
              <h4 className="font-ui font-extrabold text-lg text-[#111111]">{job.title}</h4>
              <p className="font-editorial text-sm text-black/75">{job.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedRole(job.title);
                setSubmitted(false);
              }}
              className={`px-4 py-2.5 rounded-[12px] font-ui text-xs font-extrabold uppercase tracking-wider shrink-0 transition-colors cursor-pointer ${
                selectedRole === job.title
                  ? 'bg-[#DE527D] text-[#111111]'
                  : 'bg-[#F6F5F3] text-[#111111] hover:bg-black/10'
              }`}
            >
              {selectedRole === job.title ? 'Selected' : 'Select Role'}
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#F6F5F3] p-5 sm:p-6">
        <h4 className="font-ui font-extrabold text-base mb-1">Quick Pre-Opening Application</h4>
        <p className="font-editorial text-xs text-black/65 mb-4">
          Applying for: <strong>{selectedRole}</strong>
        </p>

        {submitted ? (
          <div role="status" className="flex items-center gap-2 text-emerald-700 font-ui text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>
              Thank you, {applicantName}! Our HR team received your interest for {selectedRole} and will reach out to {applicantEmail}.
            </span>
          </div>
        ) : (
          <form onSubmit={handleApply} className="grid grid-cols-1 sm:grid-cols-2 gap-3" noValidate>
            <input
              type="text"
              value={applicantName}
              onChange={(e) => {
                setApplicantName(e.target.value);
                setError('');
              }}
              placeholder="Your Full Name"
              aria-label="Your Full Name"
              className="px-4 py-2.5 rounded-xl border border-black/15 bg-white text-sm"
            />
            <input
              type="email"
              value={applicantEmail}
              onChange={(e) => {
                setApplicantEmail(e.target.value);
                setError('');
              }}
              placeholder="Your E-Mail"
              aria-label="Your E-Mail"
              className="px-4 py-2.5 rounded-xl border border-black/15 bg-white text-sm"
            />
            {error && (
              <p role="alert" className="sm:col-span-2 text-xs font-ui font-semibold text-[#b42318]">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="sm:col-span-2 py-3 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Send Application Interest
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function MediaModal() {
  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
        <Newspaper className="w-4 h-4" aria-hidden="true" />
        Press & Media Room
      </div>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Media & Press Kit
      </h3>
      <p className="font-editorial text-lg text-black/80 leading-relaxed">
        Editorial resources, architectural facts, and press contacts for journalists covering Hotel 6000’s Summer 2027 debut in Lucerne.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#F6F5F3] p-5 space-y-2">
          <h4 className="font-ui font-extrabold text-sm uppercase tracking-wider text-[#DE527D]">
            Key Factsheet
          </h4>
          <ul className="space-y-1.5 font-editorial text-sm text-black/80">
            <li>• Category: 3-Star Superior City Hotel</li>
            <li>• Capacity: 150 Design Rooms & Suites</li>
            <li>• Location: Tribschenstrasse 7, 6005 Lucerne</li>
            <li>• Opening: Summer 2027</li>
            <li>• Gastronomy: Eats 6000, Lobby Bar, Shop 6000 & Roof 6000</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-black/10 p-5 space-y-2">
          <h4 className="font-ui font-extrabold text-sm uppercase tracking-wider text-[#DE527D]">
            Media Inquiries
          </h4>
          <p className="font-editorial text-sm text-black/80 leading-relaxed">
            For high-resolution visualisations, interviews with the Lucerne design team, or site visits during construction, please contact our press desk:
          </p>
          <a
            href="mailto:media@hotel6000.ch"
            className="inline-block pt-1 font-ui text-sm font-extrabold text-[#111111] border-b-2 border-[#DE527D] hover:text-[#DE527D] transition-colors"
          >
            media@hotel6000.ch
          </a>
        </div>
      </div>
    </div>
  );
}

function ImprintModal() {
  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
        <Scale className="w-4 h-4" aria-hidden="true" />
        Legal Notice · Switzerland
      </div>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Imprint
      </h3>
      <div className="rounded-2xl bg-[#F6F5F3] p-6 space-y-4 font-editorial text-base text-black/85">
        <div>
          <p className="font-ui text-xs font-bold uppercase tracking-wider text-black/55 mb-1">
            Operator & Address
          </p>
          <p>
            Hotel 6000 AG
            <br />
            Tribschenstrasse 7
            <br />
            6005 Lucerne, Switzerland
          </p>
        </div>
        <div>
          <p className="font-ui text-xs font-bold uppercase tracking-wider text-black/55 mb-1">
            Contact
          </p>
          <p>E-Mail: hello@hotel6000.ch · Web: www.hotel6000.ch</p>
        </div>
        <div>
          <p className="font-ui text-xs font-bold uppercase tracking-wider text-black/55 mb-1">
            Commercial Register
          </p>
          <p>Commercial Register of the Canton of Lucerne · UID CHE-600.020.270</p>
        </div>
      </div>
    </div>
  );
}

function PrivacyModal() {
  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
        Swiss FADP & EU GDPR
      </div>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Privacy Policy
      </h3>
      <div className="space-y-4 font-editorial text-base text-black/80 leading-relaxed">
        <p>
          Protecting your personal data is central to our digital-first hospitality concept. Hotel 6000 AG processes personal data strictly in compliance with the Swiss Federal Act on Data Protection (FADP) and the EU General Data Protection Regulation (GDPR).
        </p>
        <div className="rounded-2xl border border-black/10 p-5 space-y-2 text-sm">
          <h4 className="font-ui font-extrabold text-sm text-[#111111]">
            What data we collect & why
          </h4>
          <p>
            Reservation details, digital Self-Check-in registration, and newsletter preferences are used solely to deliver your stay, issue your digital Lucerne Visitor Card, and respond to direct inquiries. We never sell guest profiles to third-party brokers.
          </p>
        </div>
        <p className="text-sm text-black/65">
          Data protection questions? Write to <strong>privacy@hotel6000.ch</strong>.
        </p>
      </div>
    </div>
  );
}

const COOKIE_PREFS_KEY = 'hotel6000_cookie_prefs_v1';

interface CookiePrefs {
  necessary: boolean;
  statistics: boolean;
  marketing: boolean;
}

function loadCookiePrefs(): CookiePrefs {
  try {
    const raw = localStorage.getItem(COOKIE_PREFS_KEY);
    if (!raw) return { necessary: true, statistics: false, marketing: false };
    const parsed = JSON.parse(raw);
    return {
      necessary: true,
      statistics: Boolean(parsed.statistics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return { necessary: true, statistics: false, marketing: false };
  }
}

function CookieSettingsModal({ onClose }: { onClose: () => void }) {
  const [prefs, setPrefs] = useState<CookiePrefs>(() => loadCookiePrefs());
  const [savedBanner, setSavedBanner] = useState(false);

  const persistPrefs = (next: CookiePrefs) => {
    setPrefs(next);
    try {
      localStorage.setItem(COOKIE_PREFS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage restrictions
    }
    setSavedBanner(true);
    setTimeout(() => {
      onClose();
    }, 550);
  };

  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
        <Cookie className="w-4 h-4" aria-hidden="true" />
        Cookie Preferences
      </div>
      <h3 className="font-mega uppercase text-3xl sm:text-4xl text-[#111111]">
        Your privacy is important
      </h3>
      <p className="font-editorial text-base text-black/80 leading-relaxed">
        We use cookies to deliver a smooth direct booking experience, remember your language preference, and improve Hotel 6000’s digital services. Choose your preferences below.
      </p>

      <div className="space-y-3">
        {/* Necessary cookies (locked on) */}
        <div className="rounded-2xl bg-[#F6F5F3] p-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-ui font-extrabold text-sm text-[#111111]">
              Allow necessary cookies
            </p>
            <p className="font-editorial text-xs text-black/65">
              Required for booking bar state, reservation lookup, and security. Always active.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={true}
            aria-label="Allow necessary cookies"
            disabled
            className="w-12 h-7 rounded-full bg-[#111111]/40 p-1 flex items-center justify-end cursor-not-allowed shrink-0"
          >
            <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
          </button>
        </div>

        {/* Statistics cookies */}
        <div className="rounded-2xl border border-black/10 p-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-ui font-extrabold text-sm text-[#111111]">
              Allow statistics cookies
            </p>
            <p className="font-editorial text-xs text-black/65">
              Helps us understand anonymous visitor journeys and improve room availability speed.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={prefs.statistics}
            aria-label="Allow statistics cookies"
            onClick={() => setPrefs((p) => ({ ...p, statistics: !p.statistics }))}
            className={`w-12 h-7 rounded-full p-1 flex items-center transition-colors cursor-pointer shrink-0 ${
              prefs.statistics ? 'bg-[#DE527D] justify-end' : 'bg-black/20 justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
          </button>
        </div>

        {/* Marketing cookies */}
        <div className="rounded-2xl border border-black/10 p-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-ui font-extrabold text-sm text-[#111111]">
              Allow marketing cookies
            </p>
            <p className="font-editorial text-xs text-black/65">
              Enables tailored Summer 2027 opening specials and Lucerne seasonal package offers.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={prefs.marketing}
            aria-label="Allow marketing cookies"
            onClick={() => setPrefs((p) => ({ ...p, marketing: !p.marketing }))}
            className={`w-12 h-7 rounded-full p-1 flex items-center transition-colors cursor-pointer shrink-0 ${
              prefs.marketing ? 'bg-[#DE527D] justify-end' : 'bg-black/20 justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
          </button>
        </div>
      </div>

      {savedBanner && (
        <p role="status" className="text-sm font-ui font-semibold text-emerald-700 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          Cookie preferences saved.
        </p>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => persistPrefs({ necessary: true, statistics: false, marketing: false })}
          className="px-5 py-3 rounded-[14px] border border-black/20 hover:border-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111] transition-colors cursor-pointer"
        >
          Accept None
        </button>
        <button
          type="button"
          onClick={() => persistPrefs(prefs)}
          className="px-5 py-3 rounded-[14px] border border-[#111111] bg-white hover:bg-[#F6F5F3] font-ui text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111] transition-colors cursor-pointer"
        >
          Save Selection
        </button>
        <button
          type="button"
          onClick={() => persistPrefs({ necessary: true, statistics: true, marketing: true })}
          className="px-6 py-3 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
