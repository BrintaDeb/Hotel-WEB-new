import React, { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Tag, Columns3, Compass } from 'lucide-react';
import {
  COPY,
  DEALS_PACKAGES,
  DINING_VENUES,
  IMAGES,
  MEETING_SPACES,
  ROOM_CATEGORIES,
  type Language,
  type RoomCategory,
} from '../data/hotelData';
import {
  formatMoney,
  wrapIndex,
  type CurrencyCode,
} from '../utils/bookingEngine';
import {
  BubbleSplitHeading,
  ChapelBridgeStampSvg,
  ParallaxFrame,
  ResilientImage,
  WordReveal,
} from './ScrollAnimations';

interface EditorialSectionsProps {
  lang: Language;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onOpenModal: (modalId: string) => void;
  onOpenRoomCompare: () => void;
  onSelectRoomDetail: (room: RoomCategory) => void;
  onApplyPromoAndBook: (promoCode: string) => void;
}

export function EditorialSections({
  lang,
  currency,
  onCurrencyChange,
  onOpenModal,
  onOpenRoomCompare,
  onSelectRoomDetail,
  onApplyPromoAndBook,
}: EditorialSectionsProps) {
  const t = COPY[lang];
  const [activeRoomIdx, setActiveRoomIdx] = useState(0);
  const [activeVenueIdx, setActiveVenueIdx] = useState(0);
  const [activeSpaceIdx, setActiveSpaceIdx] = useState(0);
  const [dealFilter, setDealFilter] = useState<'all' | 'opening' | 'weekend' | 'work'>('all');

  const activeRoom = ROOM_CATEGORIES[activeRoomIdx];
  const prevRoom = ROOM_CATEGORIES[wrapIndex(activeRoomIdx - 1, ROOM_CATEGORIES.length)];
  const nextRoom = ROOM_CATEGORIES[wrapIndex(activeRoomIdx + 1, ROOM_CATEGORIES.length)];
  const activeVenue = DINING_VENUES[activeVenueIdx];
  const activeSpace = MEETING_SPACES[activeSpaceIdx];

  const filteredDeals =
    dealFilter === 'all'
      ? DEALS_PACKAGES
      : DEALS_PACKAGES.filter((d) => d.category === dealFilter);

  const stepRoom = (delta: -1 | 1) => {
    setActiveRoomIdx((i) => wrapIndex(i + delta, ROOM_CATEGORIES.length));
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepRoom(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepRoom(1);
    }
  };

  const handleCarouselDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55) stepRoom(1);
    else if (info.offset.x > 55) stepRoom(-1);
  };

  return (
    <>
      {/* =====================================================================
          SECTION 1: WELCOME TO THE HOTEL (White Editorial Canvas)
         ===================================================================== */}
      <section className="bg-white text-[#111111] py-24 sm:py-36 px-5 sm:px-10">
        <div className="max-w-[1280px] mx-auto">
          {/* Centered Manifesto Header */}
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-ui text-xs font-bold uppercase tracking-[0.24em] text-[#111111]/65 mb-6">
              {t.welcomeKicker}
            </p>
            <WordReveal
              as="h2"
              text={t.welcomeManifesto}
              className="font-editorial text-[clamp(1.85rem,3.6vw,3.15rem)] leading-[1.22] tracking-[-0.01em] text-[#111111]"
            />

            {/* Unboxed Swiss Architectural Proof Strip (Zero Pills) */}
            <div className="mt-10 pt-6 border-t border-black/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-ui font-semibold text-[#111111]/65 tabular-nums">
              <span>150 Design Rooms</span>
              <span aria-hidden="true" className="text-[#DE527D]">·</span>
              <span>6 min Walk to Lake Lucerne</span>
              <span aria-hidden="true" className="text-[#DE527D]">·</span>
              <span>24/7 Keyless Self-Check-in</span>
              <span aria-hidden="true" className="text-[#DE527D]">·</span>
              <span>Tribschenstrasse 7</span>
            </div>
          </div>

          {/* Asymmetric Multi-Speed Parallax Editorial Collage */}
          <div className="mt-18 sm:mt-26 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Tall Editorial Lounge Photo */}
            <div className="lg:col-span-6">
              <ParallaxFrame
                src={IMAGES.loungeWelcome}
                alt="Sunlit Hotel 6000 lobby lounge with mustard yellow and berry pink armchairs and guest working on a laptop"
                offset={36}
                className="rounded-xl aspect-[3/4] w-full"
              />
            </div>

            {/* Right Column: Pure Editorial Prose + Squircle CTA + Offset Lower Bedroom Photo */}
            <div className="lg:col-span-6 lg:pt-4 flex flex-col gap-16 lg:gap-24">
              <div className="max-w-[490px] space-y-6">
                <p className="font-editorial text-lg sm:text-[19px] leading-[1.68] text-[#111111]/90">
                  {t.welcomeP1}
                </p>
                <p className="font-editorial text-lg sm:text-[19px] leading-[1.68] text-[#111111]/90">
                  {t.welcomeP2}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('about')}
                    className="px-7 py-3.5 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                  >
                    {t.aboutCta}
                  </button>
                </div>
              </div>

              <ParallaxFrame
                src={IMAGES.roomSuite}
                alt="Bold Swiss boutique bedroom at Hotel 6000 featuring graphic wall mural, red headboard, and crisp white bedding"
                offset={-30}
                className="rounded-xl aspect-[4/3] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: ROOMS & SUITES (Deep Black #111111 + Edge-to-Edge Carousel)
         ===================================================================== */}
      <section
        id="rooms"
        className="relative bg-[#111111] text-white py-24 sm:py-36 overflow-hidden scroll-mt-14"
      >
        <div aria-hidden="true" className="hotel-grain absolute inset-0 pointer-events-none" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-10">
          <BubbleSplitHeading
            line1={t.roomsLine1}
            line2={t.roomsLine2}
            colorClass="text-white"
            align="staggered"
            sizeClass="text-[clamp(3.8rem,13.5vw,12.5rem)]"
          />

          <div className="max-w-[540px] mx-auto mt-14 sm:mt-20 space-y-6 font-editorial text-base sm:text-[18px] leading-[1.68] text-white/90">
            <p>{t.roomsP1}</p>
            <p>{t.roomsP2}</p>
          </div>
        </div>

        {/* Full-Bleed Edge-to-Edge Interactive Room Carousel (Keyboard & Swipe Enabled) */}
        <div
          className="relative z-10 mt-16 sm:mt-24 w-full focus-visible:outline-none"
          tabIndex={0}
          onKeyDown={handleCarouselKeyDown}
          aria-label="Room showcase carousel — use left and right arrows to browse"
        >
          <div className="relative flex items-center justify-between gap-4 sm:gap-7">
            {/* Left Edge Peek Slide (Desktop) */}
            <button
              type="button"
              onClick={() => stepRoom(-1)}
              aria-label={`Previous room: ${prevRoom.name}`}
              className="hidden md:block w-[9%] lg:w-[11%] h-[500px] sm:h-[580px] rounded-r-xl overflow-hidden opacity-60 hover:opacity-85 transition-opacity shrink-0 cursor-pointer relative"
            >
              <ResilientImage
                src={prevRoom.image}
                alt={prevRoom.name}
                className="w-full h-full object-cover"
                style={{ objectPosition: prevRoom.imagePosition }}
              />
              <div className="absolute inset-0 bg-black/35" />
            </button>

            {/* Center Active Room Showcase Slide */}
            <div className="relative flex-1 mx-4 md:mx-0 h-[470px] sm:h-[600px] rounded-xl overflow-hidden bg-[#1a1a1d] shadow-2xl">
              {/* Subtle top architectural index + nightly rate */}
              <div className="absolute top-5 inset-x-5 sm:inset-x-7 z-20 flex items-center justify-between text-xs font-ui font-bold uppercase tracking-[0.16em] text-white/90 pointer-events-none tabular-nums">
                <span>
                  {String(activeRoomIdx + 1).padStart(2, '0')} / {String(ROOM_CATEGORIES.length).padStart(2, '0')}
                </span>
                <span>
                  {activeRoom.sizeSqm} m² · From {formatMoney(activeRoom.baseRateChf, currency, 0)} / night
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoom.id}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleCarouselDragEnd}
                  initial={{ opacity: 0.35, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35, scale: 0.98 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <ResilientImage
                    src={activeRoom.image}
                    alt={`${activeRoom.name} room interior at Hotel 6000 Lucerne`}
                    className="w-full h-full object-cover pointer-events-none select-none"
                    style={{ objectPosition: activeRoom.imagePosition }}
                  />
                  {/* Smooth lower & top contrast scrims */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/84 via-black/26 to-black/35" />

                  <div className="absolute inset-0 flex flex-col justify-end items-center text-center px-6 pb-8 sm:pb-12">
                    <h3
                      className="font-mega uppercase text-white text-[clamp(2.4rem,5.8vw,5.1rem)] leading-[0.92] tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
                      style={{ textWrap: 'balance' }}
                    >
                      {lang === 'de' ? activeRoom.nameDe : activeRoom.name}
                    </h3>
                    <p className="mt-3 font-editorial text-base sm:text-lg text-white/95">
                      {lang === 'de' ? activeRoom.capacityLabelDe : activeRoom.capacityLabel} · {activeRoom.floorRange}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectRoomDetail(activeRoom)}
                      className="mt-5 px-6 py-2.5 rounded-[10px] border border-white/55 hover:border-white bg-black/30 hover:bg-white text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap backdrop-blur-[2px]"
                    >
                      {t.viewRooms}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Circular Pure White Navigation Arrows */}
              <button
                type="button"
                onClick={() => stepRoom(-1)}
                aria-label="Previous slide"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#DE527D] text-[#111111] flex items-center justify-center shadow-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepRoom(1)}
                aria-label="Next slide"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#DE527D] text-[#111111] flex items-center justify-center shadow-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowRight className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
              </button>
            </div>

            {/* Right Edge Peek Slide (Desktop) */}
            <button
              type="button"
              onClick={() => stepRoom(1)}
              aria-label={`Next room: ${nextRoom.name}`}
              className="hidden md:block w-[9%] lg:w-[11%] h-[500px] sm:h-[580px] rounded-l-xl overflow-hidden opacity-60 hover:opacity-85 transition-opacity shrink-0 cursor-pointer relative"
            >
              <ResilientImage
                src={nextRoom.image}
                alt={nextRoom.name}
                className="w-full h-full object-cover"
                style={{ objectPosition: nextRoom.imagePosition }}
              />
              <div className="absolute inset-0 bg-black/35" />
            </button>
          </div>

          {/* Interactive Room Category Tabs + Currency Selector + Compare Matrix Action */}
          <div className="max-w-[1280px] mx-auto mt-8 px-4 sm:px-10 flex flex-col lg:flex-row items-center justify-between gap-5">
            <div
              role="tablist"
              aria-label="Room categories"
              className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap"
            >
              {ROOM_CATEGORIES.map((room, idx) => (
                <button
                  key={room.id}
                  role="tab"
                  type="button"
                  aria-selected={idx === activeRoomIdx}
                  onClick={() => setActiveRoomIdx(idx)}
                  className={`px-4 py-2 rounded-[10px] font-ui text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                    idx === activeRoomIdx
                      ? 'bg-[#DE527D] text-[#111111]'
                      : 'bg-white/8 text-white/75 hover:bg-white/18 hover:text-white'
                  }`}
                >
                  {lang === 'de' ? room.nameDe : room.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              {/* Currency Selector */}
              <div
                role="group"
                aria-label="Display currency"
                className="inline-flex items-center p-1 rounded-[10px] bg-white/8 border border-white/12"
              >
                {(['CHF', 'EUR', 'USD'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={currency === code}
                    onClick={() => onCurrencyChange(code)}
                    className={`px-2.5 py-1 rounded-[7px] font-ui text-[11px] font-extrabold tracking-wider transition-colors cursor-pointer ${
                      currency === code
                        ? 'bg-white text-[#111111]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onOpenRoomCompare}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-white/25 hover:border-[#DE527D] text-white/90 hover:text-[#DE527D] font-ui text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Columns3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Compare all rooms</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: EAT & DRINK (Signature Berry Pink #DE527D)
         ===================================================================== */}
      <section
        id="eat-drink"
        className="bg-[#DE527D] text-[#111111] py-24 sm:py-36 px-5 sm:px-10 overflow-hidden scroll-mt-14"
      >
        <div className="max-w-[1280px] mx-auto">
          <BubbleSplitHeading
            line1={t.eatLine1}
            line2={t.eatLine2}
            colorClass="text-[#111111]"
            align="staggered"
            sizeClass="text-[clamp(3.8rem,13vw,12rem)]"
          />

          <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Moody Cocktail / Champagne Editorial Photo */}
            <div className="lg:col-span-6">
              <ParallaxFrame
                src={IMAGES.eatDrinkCocktail}
                alt="Chilled sparkling wine bottle and ruby-red aperitif cocktail with ice on a warm stone table"
                offset={36}
                className="rounded-xl aspect-[4/5] w-full"
              />
            </div>

            {/* Right Editorial Copy + Interactive 4-Venue Spotlight + Dark Squircle Button */}
            <div className="lg:col-span-6 lg:pt-6 lg:pl-4 max-w-[520px] space-y-8">
              <p className="font-editorial text-xl sm:text-[22px] leading-[1.6] text-[#111111]">
                {t.eatBody}
              </p>

              {/* Interactive Venue Selector Strip (clean typographic tabs, zero pills) */}
              <div className="border-t border-black/20 pt-6">
                <div
                  role="tablist"
                  aria-label="Hotel 6000 dining venues"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-4 border-b border-black/15"
                >
                  {DINING_VENUES.map((venue, idx) => {
                    const selected = idx === activeVenueIdx;
                    return (
                      <button
                        key={venue.id}
                        role="tab"
                        type="button"
                        aria-selected={selected}
                        onClick={() => setActiveVenueIdx(idx)}
                        className={`relative pb-1.5 font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                          selected ? 'text-[#111111]' : 'text-[#111111]/55 hover:text-[#111111]'
                        }`}
                      >
                        {venue.name}
                        {selected && (
                          <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#111111]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 space-y-2 min-h-[116px]">
                  <p className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-[#111111]/70">
                    {activeVenue.floor} · {activeVenue.hours}
                  </p>
                  <p className="font-editorial text-base leading-relaxed text-[#111111]/90">
                    {activeVenue.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('dining')}
                className="px-7 py-3.5 rounded-[14px] bg-[#111111] hover:bg-white text-[#DE527D] hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap shadow-sm"
              >
                {t.eatCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: MEET & CHILL (Crisp White #FFFFFF)
         ===================================================================== */}
      <section
        id="meet-chill"
        className="bg-white text-[#111111] py-24 sm:py-36 px-5 sm:px-10 overflow-hidden scroll-mt-14"
      >
        <div className="max-w-[1280px] mx-auto">
          <BubbleSplitHeading
            line1={t.meetLine1}
            line2={t.meetLine2}
            colorClass="text-[#111111]"
            align="staggered"
            sizeClass="text-[clamp(3.8rem,13vw,12rem)]"
          />

          <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Sunlit Backgammon & Cocktail Lounge Photo */}
            <div className="lg:col-span-6">
              <ParallaxFrame
                src={IMAGES.meetChillLounge}
                alt="Overhead view of oak lounge table with wooden backgammon board, chilled pink cocktail, and olives in warm daylight"
                offset={32}
                className="rounded-xl aspect-[4/3] w-full"
              />
            </div>

            {/* Right Editorial Prose + Interactive Space Preview + Dark Squircle CTA */}
            <div className="lg:col-span-6 lg:pt-4 lg:pl-4 max-w-[520px] space-y-8">
              <p className="font-editorial text-xl sm:text-[22px] leading-[1.6] text-[#111111]/90">
                {t.meetBody}
              </p>

              {/* Interactive Meeting Space Strip */}
              <div className="border-t border-black/12 pt-6">
                <div
                  role="tablist"
                  aria-label="Meeting and lounge spaces"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-4 border-b border-black/10"
                >
                  {MEETING_SPACES.map((space, idx) => {
                    const selected = idx === activeSpaceIdx;
                    return (
                      <button
                        key={space.id}
                        role="tab"
                        type="button"
                        aria-selected={selected}
                        onClick={() => setActiveSpaceIdx(idx)}
                        className={`relative pb-1.5 font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                          selected ? 'text-[#111111]' : 'text-[#111111]/55 hover:text-[#111111]'
                        }`}
                      >
                        {space.name}
                        {selected && (
                          <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#DE527D]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 space-y-2 min-h-[112px]">
                  <p className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-[#DE527D] tabular-nums">
                    {activeSpace.capacity} · {activeSpace.area} ·{' '}
                    {activeSpace.rateHalfDayChf === 0
                      ? 'Free for guests'
                      : `From ${formatMoney(activeSpace.rateHalfDayChf, currency, 0)} / half-day`}
                  </p>
                  <p className="font-editorial text-base leading-relaxed text-[#111111]/80">
                    {activeSpace.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('meetings')}
                className="px-7 py-3.5 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.meetCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: EXPERIENCE LUCERNE (Scalloped Perforated Postage-Stamp Card)
         ===================================================================== */}
      <section
        id="lucerne"
        className="relative py-20 sm:py-28 px-4 sm:px-10 overflow-hidden scroll-mt-14"
      >
        {/* Full-Bleed Sunlit Lake Lucerne & Chapel Bridge Backdrop */}
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.lucerneBridge}
            alt="Lake Lucerne, Chapel Bridge, paddle steamer, and Swiss Alps on a crisp sunny day"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/15" />
        </div>

        {/* Centered White Scalloped Perforated Postage-Stamp Card */}
        <div className="relative z-10 max-w-[1220px] mx-auto">
          <div className="relative px-8 sm:px-14 lg:px-20 py-14 sm:py-20 drop-shadow-[0_24px_48px_rgba(0,0,0,0.28)]">
            {/* Scalloped perforated white stamp background layer */}
            <div aria-hidden="true" className="stamp-surface absolute inset-0 pointer-events-none" />

            {/* Unmasked foreground stamp content */}
            <div className="relative z-10">
              {/* Top-Right Tilted Illustrated Lucerne Chapel Bridge Stamp */}
              <motion.div
                initial={{ rotate: 8, opacity: 0, scale: 0.9 }}
                whileInView={{ rotate: 5, opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:block absolute -top-2 right-0 lg:-top-4 lg:right-0 w-28 lg:w-36 drop-shadow-md pointer-events-none"
              >
                <ChapelBridgeStampSvg className="w-full h-auto" />
              </motion.div>

              {/* Giant Staggered EXPERIENCE / LUCERNE Display */}
              <div className="sm:pr-28 lg:pr-40">
                <BubbleSplitHeading
                  line1={t.lucerneLine1}
                  line2={t.lucerneLine2}
                  colorClass="text-[#111111]"
                  align="staggered"
                  sizeClass="text-[clamp(2.8rem,8.8vw,7.8rem)]"
                />
              </div>

              {/* Bottom Row inside Stamp: Tilted Framed Lake Snapshot + Editorial Copy + Walking Distances */}
              <div className="mt-8 sm:mt-6 lg:-mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 flex justify-center lg:justify-start lg:pl-10">
                  <motion.div
                    initial={{ rotate: -6, y: 20, opacity: 0 }}
                    whileInView={{ rotate: -4, y: 0, opacity: 1 }}
                    whileHover={{ rotate: -1, scale: 1.03 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="w-64 sm:w-72 aspect-[3/4] rounded-xl overflow-hidden shadow-xl border-4 border-white bg-white"
                  >
                    <ResilientImage
                      src={IMAGES.lucerneBridge}
                      alt="Framed snapshot of Lake Lucerne paddle steamer and Mount Pilatus"
                      className="w-full h-full object-cover object-right"
                    />
                  </motion.div>
                </div>

                <div className="lg:col-span-7 lg:pt-12 max-w-[520px] space-y-6">
                  <p className="font-editorial text-lg sm:text-[20px] leading-[1.64] text-[#111111]/90">
                    {t.lucerneBody}
                  </p>

                  {/* Interactive Lucerne Landmark Walking Distances */}
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-black/10">
                    {[
                      { name: 'Lake Lucerne', time: '6 min walk', modal: 'lucerne:lake' },
                      { name: 'Main Station & KKL', time: '8 min walk', modal: 'lucerne:culture' },
                      { name: 'Chapel Bridge', time: '11 min walk', modal: 'lucerne:culture' },
                      { name: 'Mount Pilatus', time: '20 min transit', modal: 'lucerne:mountains' },
                    ].map((spot) => (
                      <button
                        key={spot.name}
                        type="button"
                        onClick={() => onOpenModal(spot.modal)}
                        className="group text-left py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE527D] rounded"
                      >
                        <span className="block font-ui text-xs font-extrabold uppercase tracking-[0.1em] text-[#DE527D] tabular-nums">
                          {spot.time}
                        </span>
                        <span className="font-editorial text-base text-[#111111] group-hover:text-[#DE527D] transition-colors">
                          {spot.name}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenModal('lucerne')}
                      className="px-7 py-3.5 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.lucerneCta}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal('location')}
                      className="inline-flex items-center gap-1.5 font-ui text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111]/80 hover:text-[#DE527D] border-b border-black/30 hover:border-[#DE527D] pb-1 transition-colors cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Walking Map</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: DEALS & PACKAGES (Clean White + One-Click Promo Codes)
         ===================================================================== */}
      <section
        id="deals"
        className="bg-white text-[#111111] py-24 sm:py-32 px-5 sm:px-10 scroll-mt-14"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
            <div>
              <p className="font-ui text-xs font-bold uppercase tracking-[0.22em] text-[#DE527D] mb-2">
                {t.dealsTitle}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#111111]">
                {t.dealsSub}
              </h2>
            </div>

            {/* Interactive Offer Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter deals and packages"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F6F5F3] rounded-[16px] w-fit max-w-full"
            >
              {[
                { id: 'all', label: 'All Offers' },
                { id: 'opening', label: 'Opening 2027' },
                { id: 'weekend', label: 'Weekend' },
                { id: 'work', label: 'Work & Stay' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={dealFilter === tab.id}
                  onClick={() => setDealFilter(tab.id as typeof dealFilter)}
                  className={`px-4 py-2 rounded-[12px] font-ui text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    dealFilter === tab.id
                      ? 'bg-[#111111] text-white'
                      : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Launch Packages Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredDeals.map((deal) => (
              <article
                key={deal.id}
                className="flex flex-col justify-between rounded-2xl border border-black/10 overflow-hidden bg-white hover:border-[#DE527D] transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <ResilientImage
                      src={deal.image}
                      alt={deal.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between text-xs font-ui font-bold text-[#111111]/60 mb-2">
                      <span>{deal.validUntil}</span>
                      <span className="text-[#DE527D] tabular-nums">-{deal.discountPercent}%</span>
                    </div>
                    <h3 className="font-ui font-extrabold text-xl text-[#111111]">
                      {deal.title}
                    </h3>
                    <p className="mt-1.5 font-editorial text-sm text-[#111111]/75">
                      {deal.subtitle}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-black/8 pt-4">
                      {deal.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2 text-sm text-[#111111]/85 font-editorial">
                          <Check className="w-4 h-4 text-[#DE527D] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 font-ui text-xs font-bold tracking-wider text-[#111111]/70">
                    <Tag className="w-3.5 h-3.5 text-[#DE527D]" aria-hidden="true" />
                    {deal.promoCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => onApplyPromoAndBook(deal.promoCode)}
                    className="px-5 py-2.5 rounded-[14px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Apply & Book
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            <a
              href="#newsletter"
              className="px-6 py-3 rounded-[14px] border border-[#111111] hover:bg-[#111111] hover:text-white font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors"
            >
              Subscribe to newsletter
            </a>
            <button
              type="button"
              onClick={() => setDealFilter('all')}
              className="font-ui text-xs font-extrabold uppercase tracking-[0.14em] text-[#111111]/80 hover:text-[#DE527D] border-b border-black/30 hover:border-[#DE527D] pb-1 transition-colors cursor-pointer"
            >
              View all packages
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
