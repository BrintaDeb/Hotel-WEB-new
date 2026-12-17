import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COPY, DISCOVER_CARDS, type Language } from '../data/hotelData';
import { isValidEmail } from '../utils/bookingEngine';
import { BestPriceSticker, ResilientImage, SocialIconSvg } from './ScrollAnimations';

interface FooterSectionProps {
  lang: Language;
  onOpenModal: (modalId: string) => void;
  onBookNowClick: () => void;
}

export function FooterSection({
  lang,
  onOpenModal,
  onBookNowClick,
}: FooterSectionProps) {
  const t = COPY[lang];
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Newsletter form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollDiscover = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const handleDiscoverClick = (actionType: 'scroll' | 'modal', target: string) => {
    if (actionType === 'scroll') {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onOpenModal(target);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError('');
    if (!firstName.trim()) {
      setNewsletterError('Please enter your first name.');
      return;
    }
    if (!isValidEmail(email)) {
      setNewsletterError('Please enter a valid e-mail address.');
      return;
    }
    setSubscribed(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#111111] text-white pt-20 sm:pt-28 overflow-hidden">
      {/* =====================================================================
          DISCOVER MORE HORIZONTAL CAROUSEL (All 16 live cards, title top / Discover bottom)
         ===================================================================== */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        <div className="flex items-center justify-between gap-4 mb-8">
          <p className="font-ui text-xs font-bold uppercase tracking-[0.22em] text-white/65">
            {t.discoverMore}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollDiscover(-1)}
              aria-label="Scroll discover cards left"
              className="w-10 h-10 rounded-full border border-white/25 hover:bg-white hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollDiscover(1)}
              aria-label="Scroll discover cards right"
              className="w-10 h-10 rounded-full border border-white/25 hover:bg-white hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
        >
          {DISCOVER_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handleDiscoverClick(card.actionType, card.target)}
              className="group relative w-[260px] sm:w-[300px] h-[340px] rounded-2xl overflow-hidden shrink-0 snap-start text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE527D]"
            >
              <ResilientImage
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                style={{ objectPosition: card.imagePosition ?? 'center center' }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/75" />
              <div className="absolute inset-0 p-6 flex flex-col items-center justify-between">
                <h3 className="font-ui font-extrabold uppercase tracking-[0.06em] text-xl sm:text-[22px] text-white leading-tight drop-shadow-sm">
                  {card.title}
                </h3>
                <span className="font-editorial text-sm text-white/90 group-hover:text-[#DE527D] transition-colors tracking-wide">
                  Discover
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* =====================================================================
          NEWSLETTER CONNECTED PILL-CHAIN FORM (exact match to Hotel 6000!)
         ===================================================================== */}
      <div
        id="newsletter"
        className="max-w-[1320px] mx-auto px-5 sm:px-10 pt-20 sm:pt-28 pb-20 border-b border-white/12 scroll-mt-20"
      >
        <p className="font-ui text-xs font-bold uppercase tracking-[0.24em] text-white/65">
          {t.newsletterKicker}
        </p>
        <h2 className="mt-4 font-editorial text-3xl sm:text-[42px] leading-[1.2] text-white max-w-2xl">
          {t.newsletterTitle}
        </h2>

        {subscribed ? (
          <div
            role="status"
            className="mt-10 rounded-full border border-[#DE527D]/60 bg-[#DE527D]/15 px-7 py-5 inline-flex items-center gap-3 text-white font-editorial text-lg"
          >
            <CheckCircle2 className="w-5 h-5 text-[#DE527D] shrink-0" aria-hidden="true" />
            <span>
              Welcome to the 6000 club, <strong>{firstName}</strong>! Opening updates and early-bird drops will arrive at {email}.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleNewsletterSubmit}
            aria-label="Newsletter signup"
            className="mt-10"
            noValidate
          >
            <div className="flex flex-col md:flex-row items-stretch gap-3 md:gap-0">
              <div className="flex-1">
                <label htmlFor="nl-first-name" className="sr-only">
                  First Name
                </label>
                <input
                  id="nl-first-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    setNewsletterError('');
                  }}
                  placeholder="First Name"
                  className="w-full h-14 px-6 rounded-full bg-transparent border border-white/45 focus:border-[#DE527D] text-white placeholder:text-white/55 font-editorial text-base focus:outline-none transition-colors"
                />
              </div>

              <div className="flex-1">
                <label htmlFor="nl-last-name" className="sr-only">
                  Last Name
                </label>
                <input
                  id="nl-last-name"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last Name"
                  className="w-full h-14 px-6 rounded-full bg-transparent border border-white/45 focus:border-[#DE527D] text-white placeholder:text-white/55 font-editorial text-base focus:outline-none transition-colors"
                />
              </div>

              <div className="flex-1">
                <label htmlFor="nl-email" className="sr-only">
                  E-Mail
                </label>
                <input
                  id="nl-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setNewsletterError('');
                  }}
                  placeholder="E-Mail"
                  className="w-full h-14 px-6 rounded-full bg-transparent border border-white/45 focus:border-[#DE527D] text-white placeholder:text-white/55 font-editorial text-base focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="h-14 px-9 rounded-full bg-white hover:bg-[#DE527D] text-[#111111] font-editorial text-lg font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.subscribe}
              </button>
            </div>

            {newsletterError && (
              <p role="alert" className="mt-3 text-sm font-ui text-[#ff88a9]">
                {newsletterError}
              </p>
            )}
          </form>
        )}
      </div>

      {/* =====================================================================
          5-COLUMN SWISS FOOTER GRID (exact match to view-8-footer.png)
         ===================================================================== */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 text-sm">
          {/* Col 1: Contact, Location & Social Media */}
          <div className="space-y-8">
            <div>
              <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
                Contact
              </p>
              <a
                href="mailto:hello@hotel6000.ch"
                className="font-editorial text-white/90 hover:text-[#DE527D] transition-colors"
              >
                hello@hotel6000.ch
              </a>
            </div>

            <div>
              <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
                Location
              </p>
              <address className="not-italic font-editorial text-white/90 leading-relaxed">
                Hotel 6000
                <br />
                Tribschenstrasse 7
                <br />
                6005 Lucerne
              </address>
              <button
                type="button"
                onClick={() => onOpenModal('location')}
                className="mt-4 inline-block font-ui text-xs font-bold uppercase tracking-[0.14em] text-white border-b border-white/60 hover:border-[#DE527D] hover:text-[#DE527D] pb-1 transition-colors cursor-pointer"
              >
                Open on Map
              </button>
            </div>

            <div>
              <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
                Social Media
              </p>
              <div className="flex items-center gap-2.5">
                {(['instagram', 'facebook', 'linkedin'] as const).map((network) => (
                  <button
                    key={network}
                    type="button"
                    aria-label={`Hotel 6000 on ${network}`}
                    onClick={() => onOpenModal('about')}
                    className="w-10 h-10 rounded-xl border border-white/40 hover:border-[#DE527D] hover:text-[#DE527D] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <SocialIconSvg network={network} className="w-[18px] h-[18px]" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Check-in & Check-out + Breakfast */}
          <div className="space-y-8">
            <div>
              <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
                Check-in & Check-out
              </p>
              <p className="font-editorial text-white/90 leading-relaxed">
                Check-out: 11 am
                <br />
                Check-in: 3 pm
              </p>
            </div>

            <div>
              <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
                Breakfast
              </p>
              <p className="font-ui text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
                Mon – Fri:
              </p>
              <p className="font-editorial text-white/90 mb-3">7 am – 11 am</p>
              <p className="font-ui text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
                Sat, Sun & Public Holidays:
              </p>
              <p className="font-editorial text-white/90">7 am – 12 pm</p>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
              Navigation
            </p>
            <ul className="space-y-2 font-editorial text-white/90">
              <li>
                <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('about')} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Hotel
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('rooms')} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Rooms
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('eat-drink')} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Eat & Drink
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('meet-chill')} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Meet & Chill
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('lucerne')} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Experiences
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('faq')} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  FAQ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('self-checkin')} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Self-Check-in
                </button>
              </li>
              <li>
                <button type="button" onClick={onBookNowClick} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Book now
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('location')} className="hover:text-[#DE527D] transition-colors cursor-pointer">
                  Getting Here & Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Guests */}
          <div>
            <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
              Guests
            </p>
            <ul className="space-y-2 font-editorial text-white/90">
              {[
                { label: 'Independent travellers', modal: 'guest:independent' },
                { label: 'Families', modal: 'guest:families' },
                { label: 'Business', modal: 'guest:business' },
                { label: 'Groups', modal: 'guest:groups' },
                { label: 'Clubs', modal: 'guest:groups' },
                { label: 'Bike', modal: 'guest:bike' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onOpenModal(item.modal)}
                    className="hover:text-[#DE527D] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: More (exact 9 links from live site) */}
          <div>
            <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
              More
            </p>
            <ul className="space-y-2 font-editorial text-white/90">
              {[
                { label: 'Construction blog', action: () => onOpenModal('construction') },
                { label: 'Deals & Packages', action: () => scrollToSection('deals') },
                { label: 'Eats 6000', action: () => onOpenModal('dining') },
                { label: 'Shop 6000', action: () => onOpenModal('dining') },
                { label: 'Careers & Jobs', action: () => onOpenModal('careers') },
                { label: 'Media', action: () => onOpenModal('media') },
                { label: 'Imprint', action: () => onOpenModal('imprint') },
                { label: 'Privacy Policy', action: () => onOpenModal('privacy') },
                { label: 'Cookie Settings', action: () => onOpenModal('cookies') },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="hover:text-[#DE527D] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* =====================================================================
          GIANT EDGE-TO-EDGE BOTTOM "HOTEL 6000" + FLOATING BEST PRICE STICKER
         ===================================================================== */}
      <div className="relative w-full pt-10 sm:pt-14 pb-0 overflow-hidden select-none">
        {/* Floating tilted pink Best Price Guarantee sticker overlapping top-right shoulder */}
        <div className="relative z-20 flex justify-end px-6 sm:px-14 md:absolute md:right-[8%] md:top-4 lg:top-6">
          <BestPriceSticker
            title={t.bestPrice}
            moreInfo={t.moreInfo}
            onClick={() => onOpenModal('best-price')}
          />
        </div>

        {/* Stacked HOTEL + Massive edge-to-edge white 6000 rising from bottom */}
        <div className="w-full text-center px-2 pt-2 sm:pt-6">
          <span className="block font-mega uppercase text-white/95 text-[clamp(1.7rem,4.5vw,4rem)] leading-none tracking-[0.06em] mb-1">
            HOTEL
          </span>
          <div className="font-mega uppercase text-white text-[clamp(6.8rem,28vw,26rem)] leading-[0.74] tracking-[-0.02em] -mb-[0.14em]">
            6000
          </div>
        </div>
      </div>
    </footer>
  );
}
