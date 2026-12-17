import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { COPY, IMAGES, type Language } from '../data/hotelData';
import { BestPriceSticker, ResilientImage } from './ScrollAnimations';

interface HeroSectionProps {
  lang: Language;
  onOpenBestPrice: () => void;
  onOpenConstruction: () => void;
}

export function HeroSection({
  lang,
  onOpenBestPrice,
  onOpenConstruction,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const t = COPY[lang];
  const [activeSection, setActiveSection] = useState<string>('');

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Smooth compositor-only scroll parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [1.02, 1.14]);
  const titleY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -70]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const stickerY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -110]);
  const megaDigitsY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 72]);

  useEffect(() => {
    const ids = ['rooms', 'eat-drink', 'meet-chill', 'lucerne', 'deals'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const titleWords = t.heroTitle.split(' ');
  const digits = ['6', '0', '0', '0'];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="top">
      <section
        ref={heroRef}
        className="relative h-[100svh] min-h-[680px] max-h-[1040px] w-full overflow-hidden bg-[#111111] flex flex-col justify-between"
      >
        {/* Full-Bleed Architectural Twilight Backdrop with Scroll Parallax + Fine Film Grain */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <ResilientImage
            src={IMAGES.heroNight}
            alt="Hotel 6000 in Lucerne at twilight with glowing warm windows and Swiss mountain silhouette"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/48 via-black/26 to-black/58" />
          <div aria-hidden="true" className="hotel-grain absolute inset-0 pointer-events-none" />
        </motion.div>

        {/* Top Spacer for Fixed Header */}
        <div className="h-20 shrink-0" />

        {/* Tilted Floating Berry-Pink Best Price Guarantee Sticker */}
        <motion.div
          style={{ y: stickerY }}
          className="absolute left-5 sm:left-12 lg:left-[7.5%] top-[18%] sm:top-[20%] z-20 will-change-transform"
        >
          <BestPriceSticker
            title={t.bestPrice}
            moreInfo={t.moreInfo}
            onClick={onOpenBestPrice}
          />
        </motion.div>

        {/* Center Hero Statement */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center my-auto pb-12 sm:pb-16 will-change-transform"
        >
          <h1
            className="font-ui font-black uppercase text-white text-[clamp(2.05rem,4.2vw,3.55rem)] leading-[1.08] tracking-[-0.015em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
            style={{ textWrap: 'balance' }}
          >
            {titleWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-block overflow-hidden align-top mr-[0.25em]"
              >
                <motion.span
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '105%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{
                    duration: 0.65,
                    delay: prefersReduced ? 0 : 0.1 + idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block will-change-transform"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4"
          >
            <button
              type="button"
              onClick={onOpenConstruction}
              className="font-editorial text-lg sm:text-[21px] text-white/95 hover:text-[#DE527D] transition-colors drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] cursor-pointer border-b border-transparent hover:border-[#DE527D] pb-0.5"
            >
              {t.heroSub}
            </button>
          </motion.div>
        </motion.div>

        {/* Giant Bottom-Anchored "6000" Chunky Wordmark Spanning Full Hero Width */}
        <motion.div
          style={{ y: megaDigitsY }}
          aria-hidden="true"
          className="relative z-10 w-full flex justify-center items-end overflow-hidden pointer-events-none select-none -mb-[0.17em] will-change-transform"
        >
          <div className="font-mega text-white text-[clamp(7.2rem,29.5vw,28rem)] leading-[0.74] tracking-[-0.025em] flex items-end justify-center">
            {digits.map((digit, idx) => (
              <motion.span
                key={`hero-digit-${idx}`}
                initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '48%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.78,
                  delay: prefersReduced ? 0 : 0.22 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {digit}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Quick-Jump Section Anchor Bar with Live Active Section Highlight */}
      <nav
        aria-label="Quick section jump"
        className="w-full bg-white border-b border-black/8 relative z-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 h-[72px] flex items-center justify-center sm:justify-around gap-6 sm:gap-10 overflow-x-auto no-scrollbar">
          {[
            { id: 'rooms', label: t.navRooms },
            { id: 'eat-drink', label: t.navEatDrink },
            { id: 'meet-chill', label: t.navMeetChill },
            { id: 'lucerne', label: t.navLucerne },
            { id: 'deals', label: t.dealsTitle },
          ].map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`group relative py-2 px-2 rounded-[8px] font-ui text-xs sm:text-sm font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DE527D] ${
                  isActive ? 'text-[#111111]' : 'text-[#111111]/75 hover:text-[#111111]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-2 right-2 bottom-0.5 h-[2px] origin-left bg-[#DE527D] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
