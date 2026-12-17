import React, { useEffect, useState } from 'react';
import { type Language, type RoomCategory } from './data/hotelData';
import {
  cancelReservationByCode,
  type CurrencyCode,
  type ReservationRecord,
} from './utils/bookingEngine';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialSections } from './components/EditorialSections';
import { BookNowSection, type BookingSearchState } from './components/BookNowSection';
import { FooterSection } from './components/FooterSection';
import { ModalsAndDrawers } from './components/ModalsAndDrawers';

const RESERVATIONS_STORAGE_KEY = 'hotel6000_reservations_v1';

function loadSavedReservations(): ReservationRecord[] {
  try {
    const raw = localStorage.getItem(RESERVATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('CHF');
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    loadSavedReservations()
  );

  const [bookingSearch, setBookingSearch] = useState<BookingSearchState>({
    checkIn: '2027-07-15',
    checkOut: '2027-07-17',
    guests: 2,
    rooms: 1,
    promoCode: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota issues in restricted frames
    }
  }, [reservations]);

  const activeReservationCount = reservations.filter((r) => r.status === 'confirmed').length;

  const scrollToBookNow = () => {
    const el = document.getElementById('book-now');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleOpenModal = (modalId: string) => {
    setSelectedRoom(null);
    setActiveModal(modalId);
  };

  const handleSelectRoomDetail = (room: RoomCategory) => {
    setActiveModal(null);
    setSelectedRoom(room);
  };

  const handleStartBookingForRoom = (room: RoomCategory) => {
    setSelectedRoom(room);
    setActiveModal('availability');
  };

  const handleApplyPromoAndBook = (promoCode: string) => {
    setBookingSearch((prev) => ({ ...prev, promoCode: promoCode.toUpperCase() }));
    setActiveModal(null);
    setSelectedRoom(null);
    scrollToBookNow();
  };

  const handleCreateReservation = (record: ReservationRecord) => {
    setReservations((prev) => [record, ...prev]);
  };

  const handleCancelReservation = (code: string) => {
    setReservations((prev) => cancelReservationByCode(prev, code));
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] font-ui">
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        onBookNowClick={scrollToBookNow}
        onOpenModal={handleOpenModal}
      />

      <main>
        <HeroSection
          lang={lang}
          onOpenBestPrice={() => handleOpenModal('best-price')}
          onOpenConstruction={() => handleOpenModal('construction')}
        />

        <EditorialSections
          lang={lang}
          currency={currency}
          onCurrencyChange={setCurrency}
          onOpenModal={handleOpenModal}
          onOpenRoomCompare={() => handleOpenModal('room-compare')}
          onSelectRoomDetail={handleSelectRoomDetail}
          onApplyPromoAndBook={handleApplyPromoAndBook}
        />

        <BookNowSection
          lang={lang}
          currency={currency}
          activeReservationCount={activeReservationCount}
          search={bookingSearch}
          onChangeSearch={setBookingSearch}
          onCheckAvailability={() => {
            setSelectedRoom(null);
            setActiveModal('availability');
          }}
          onOpenManageReservation={() => handleOpenModal('manage-booking')}
        />
      </main>

      <FooterSection
        lang={lang}
        onOpenModal={handleOpenModal}
        onBookNowClick={scrollToBookNow}
      />

      <ModalsAndDrawers
        activeModal={activeModal}
        selectedRoom={selectedRoom}
        currency={currency}
        bookingSearch={bookingSearch}
        reservations={reservations}
        onClose={() => {
          setActiveModal(null);
          setSelectedRoom(null);
        }}
        onStartBookingForRoom={handleStartBookingForRoom}
        onCreateReservation={handleCreateReservation}
        onCancelReservation={handleCancelReservation}
        onApplyPromoAndBook={handleApplyPromoAndBook}
      />
    </div>
  );
}
