import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Menu, X, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { COPY, IMAGES, type Language } from '../data/hotelData';
import { ResilientImage, SocialIconSvg } from './ScrollAnimations';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onBookNowClick: () => void;
  onOpenModal: (modalId: string) => void;
}

interface MenuItemPreview {
  key: string;
  label: string;
  image: string;
  kicker: string;
  caption: string;
  action: () => void;
}

export function Navbar({
  lang,
  onLanguageChange,
  onBookNowClick,
  onOpenModal,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string>('hotel');
  const t = COPY[lang];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const primaryMenuItems: MenuItemPreview[] = [
    {
      key: 'hotel',
      label: 'Hotel',
      image: IMAGES.heroNight,
      kicker: 'Tribschenstrasse 7 · 6005 Lucerne',
      caption: '150 design rooms, 100% digital self-check-in, opening Summer 2027.',
      action: () => {
        setMenuOpen(false);
        onOpenModal('about');
      },
    },
    {
      key: 'rooms',
      label: t.navRooms,
      image: IMAGES.roomSuite,
      kicker: '5 Urban Categories · 18–52 m²',
      caption: 'Co-created with Lucerne artists—from Urban Double to Rooftop Suite.',
      action: () => scrollToSection('rooms'),
    },
    {
      key: 'eat',
      label: t.navEatDrink,
      image: IMAGES.eatDrinkCocktail,
      kicker: 'Eats 6000 · Lobby Bar · Shop · Roof 6000',
      caption: 'Slow Alpine breakfast, 24/7 gourmet pantry, and sunset rooftop aperitifs.',
      action: () => scrollToSection('eat-drink'),
    },
    {
      key: 'meet',
      label: t.navMeetChill,
      image: IMAGES.meetChillLounge,
      kicker: 'Co-Working · Atelier 6000 · Terrace',
      caption: 'Sunlit workshop studios, acoustic pods, and unhurried evening backgammon.',
      action: () => scrollToSection('meet-chill'),
    },
    {
      key: 'lucerne',
      label: 'Experiences',
      image: IMAGES.lucerneBridge,
      kicker: 'Lake · City · Swiss Alps',
      caption: '6 minutes to Lake Lucerne, 11 minutes to Chapel Bridge, free Visitor Card.',
      action: () => scrollToSection('lucerne'),
    },
    {
      key: 'deals',
      label: 'Packages',
      image: IMAGES.loungeWelcome,
      kicker: 'Direct Pre-Opening Specials',
      caption: 'Up to 15% off Summer 2027 stays with complimentary rooftop welcome drink.',
      action: () => scrollToSection('deals'),
    },
    {
      key: 'book',
      label: t.bookNow,
      image: IMAGES.roomSuite,
      kicker: 'Best Price Guarantee',
      caption: 'Flexible 24h cancellation, instant mobile key, and lowest online direct rate.',
      action: () => {
        setMenuOpen(false);
        onBookNowClick();
      },
    },
  ];

  const activePreview =
    primaryMenuItems.find((m) => m.key === hoveredKey) ?? primaryMenuItems[0];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#111111]/88 backdrop-blur-md py-3 shadow-lg'
            : 'bg-gradient-to-b from-black/45 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          {/* Left Zone: Squircle Menu trigger + DE / EN language switcher */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-[14px] bg-white/94 hover:bg-white text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE527D]"
            >
              {menuOpen ? (
                <X className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              )}
              <span>{t.menu}</span>
            </button>

            <div
              role="group"
              aria-label="Language switcher"
              className="hidden sm:flex items-center gap-1 text-xs font-ui font-bold uppercase tracking-wider"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('de')}
                aria-pressed={lang === 'de'}
                className={`px-2.5 py-1.5 rounded-[7px] transition-colors cursor-pointer ${
                  lang === 'de'
                    ? 'border border-white/80 text-white bg-white/10'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                DE
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 rounded-[7px] transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'border border-white/80 text-white bg-white/10'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Center Zone: Signature stacked HOTEL 6000 mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Hotel 6000 Home"
            className="flex flex-col items-center leading-none text-white hover:text-[#DE527D] transition-colors shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DE527D] rounded"
          >
            <span className="font-ui text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.26em] text-white/95 group-hover:text-[#DE527D] transition-colors">
              HOTEL
            </span>
            <span className="font-mega text-[28px] sm:text-[34px] leading-[0.86] tracking-tight">
              6000
            </span>
          </a>

          {/* Right Zone: Primary Book Now Squircle CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onBookNowClick}
              className="px-4 sm:px-6 py-2.5 rounded-[14px] bg-[#DE527D] hover:bg-[#ef628e] text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.bookNow}
            </button>
          </div>
        </div>

        {/* Hairline Scroll-Progress Reading Bar (GPU scaleX) */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DE527D] origin-left pointer-events-none"
        />
      </header>

      {/* Full-Screen Animated Menu Overlay (Deep Plum-Berry #72253E + Live Hover Preview Photography) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Hotel 6000 Main Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#72253E] text-white overflow-y-auto"
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-5 min-h-screen flex flex-col justify-between">
              {/* Overlay Header (mirrors fixed header in place) */}
              <div className="flex items-center justify-between gap-4 pb-5">
                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-[14px] bg-[#DE527D]/35 hover:bg-white text-white hover:text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                    <span>{t.menu}</span>
                  </button>

                  <div className="flex items-center gap-1 text-xs font-ui font-bold uppercase">
                    <button
                      type="button"
                      onClick={() => onLanguageChange('de')}
                      className={`px-2.5 py-1.5 rounded-[7px] cursor-pointer ${
                        lang === 'de' ? 'border border-white/75 text-white' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      DE
                    </button>
                    <button
                      type="button"
                      onClick={() => onLanguageChange('en')}
                      className={`px-2.5 py-1.5 rounded-[7px] cursor-pointer ${
                        lang === 'en' ? 'border border-white/75 text-white' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-center leading-none text-[#DE527D]">
                  <span className="font-ui text-[10px] font-extrabold uppercase tracking-[0.26em] text-white/85">
                    HOTEL
                  </span>
                  <span className="font-mega text-[34px] leading-[0.86]">6000</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onBookNowClick();
                  }}
                  className="px-4 sm:px-6 py-2.5 rounded-[14px] bg-[#DE527D] text-[#111111] font-ui text-xs font-extrabold uppercase tracking-[0.12em] hover:bg-white transition-colors cursor-pointer"
                >
                  {t.bookNow}
                </button>
              </div>

              {/* Left Giant Pink Navigation + Right Live Editorial Preview & Info Column */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-6 my-auto">
                <div className="lg:col-span-7 flex flex-col justify-between gap-7">
                  <nav aria-label="Primary sections" className="flex flex-col gap-0.5">
                    {primaryMenuItems.map((item, idx) => (
                      <motion.button
                        key={item.key}
                        type="button"
                        onClick={item.action}
                        onMouseEnter={() => setHoveredKey(item.key)}
                        onFocus={() => setHoveredKey(item.key)}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="group text-left font-mega uppercase text-4xl sm:text-[54px] leading-[0.98] text-[#DE527D] hover:text-white focus-visible:text-white transition-colors py-0.5 cursor-pointer w-fit inline-flex items-center gap-3 focus-visible:outline-none"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          className="w-7 h-7 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-white"
                          aria-hidden="true"
                        />
                      </motion.button>
                    ))}
                  </nav>

                  {/* Secondary Uppercase Links directly below */}
                  <div className="space-y-2 pt-2">
                    {[
                      { label: 'F.A.Q', modal: 'faq' },
                      { label: 'GETTING HERE & CONTACT', modal: 'location' },
                      { label: 'SELF CHECK-IN', modal: 'self-checkin' },
                    ].map((item) => (
                      <button
                        key={item.modal}
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenModal(item.modal);
                        }}
                        className="block text-left font-ui font-extrabold uppercase text-base sm:text-lg tracking-[0.06em] text-[#DE527D] hover:text-white transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Social Media Rounded Squares */}
                  <div>
                    <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-3">
                      Social Media
                    </p>
                    <div className="flex items-center gap-2.5">
                      {(['instagram', 'facebook', 'linkedin'] as const).map((net) => (
                        <button
                          key={net}
                          type="button"
                          aria-label={`Hotel 6000 on ${net}`}
                          onClick={() => {
                            setMenuOpen(false);
                            onOpenModal('about');
                          }}
                          className="w-10 h-10 rounded-xl border border-white/35 text-white/85 hover:border-white hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <SocialIconSvg network={net} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Editorial Live Hover Preview + Services & Hotel Info Column */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-10">
                  {/* Live Crossfading Editorial Preview Frame (Desktop) */}
                  <div className="hidden lg:block">
                    <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-black/30 shadow-2xl">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activePreview.key}
                          initial={{ opacity: 0.25, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.25, scale: 0.98 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0"
                        >
                          <ResilientImage
                            src={activePreview.image}
                            alt={activePreview.label}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 p-5">
                            <p className="font-ui text-[11px] font-bold uppercase tracking-[0.18em] text-[#ffb4ca]">
                              {activePreview.kicker}
                            </p>
                            <p className="mt-1 font-editorial text-sm text-white/95 leading-snug">
                              {activePreview.caption}
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="space-y-7">
                    <div>
                      <p className="font-ui text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-4">
                        More at Hotel 6000
                      </p>
                      <div className="grid grid-cols-2 gap-3 font-editorial text-base">
                        {[
                          { label: 'Eats 6000 & Roof 6000', modal: 'dining' },
                          { label: 'Best Price Guarantee', modal: 'best-price' },
                          { label: 'Construction Blog', modal: 'construction' },
                          { label: 'Careers & Jobs', modal: 'careers' },
                          { label: 'Manage Booking', modal: 'manage-booking' },
                          { label: 'Cookie Settings', modal: 'cookies' },
                        ].map((link) => (
                          <button
                            key={link.modal}
                            type="button"
                            onClick={() => {
                              setMenuOpen(false);
                              onOpenModal(link.modal);
                            }}
                            className="text-left text-white/90 hover:text-[#DE527D] transition-colors py-1 cursor-pointer"
                          >
                            {link.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/15 text-sm text-white/85 font-editorial">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#DE527D] shrink-0 mt-1" aria-hidden="true" />
                        <div>
                          <p className="font-ui text-[10px] font-bold uppercase tracking-[0.18em] text-white/55 mb-1">
                            Location
                          </p>
                          <p>Hotel 6000</p>
                          <p>Tribschenstrasse 7 · 6005 Lucerne</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Clock className="w-4 h-4 text-[#DE527D] shrink-0 mt-1" aria-hidden="true" />
                        <div>
                          <p className="font-ui text-[10px] font-bold uppercase tracking-[0.18em] text-white/55 mb-1">
                            Check-in & Out
                          </p>
                          <p>Check-in: 3 pm · Check-out: 11 am</p>
                          <p className="text-[#ffb4ca] text-xs font-ui font-semibold mt-1">
                            Open from Summer 2027
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
