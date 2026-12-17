import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  fallbackTitle = 'Hotel 6000 · Lucerne',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1f1f24] via-[#2b232a] to-[#DE527D]/40 text-white p-6 text-center ${className}`}
        style={style}
      >
        <span className="font-mega text-3xl tracking-tight text-white/90">6000</span>
        <span className="font-editorial text-sm text-white/75 mt-2">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}

interface BubbleSplitHeadingProps {
  line1: string;
  line2?: string;
  colorClass?: string;
  align?: 'staggered' | 'center';
  sizeClass?: string;
  className?: string;
}

export function BubbleSplitHeading({
  line1,
  line2,
  colorClass = 'text-white',
  align = 'staggered',
  sizeClass = 'text-[clamp(3.6rem,12.5vw,11.5rem)]',
  className = '',
}: BubbleSplitHeadingProps) {
  const prefersReduced = useReducedMotion();

  const renderChars = (text: string, baseDelay: number) =>
    text.split('').map((char, idx) => (
      <motion.span
        key={`${text}-${idx}`}
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 42, scale: 0.88 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.52,
          delay: prefersReduced ? 0 : baseDelay + idx * 0.038,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="inline-block will-change-transform"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    ));

  return (
    <h2
      aria-label={line2 ? `${line1} ${line2}` : line1}
      className={`font-mega uppercase leading-[0.88] select-none ${sizeClass} ${colorClass} ${className}`}
    >
      <span className={`block ${align === 'staggered' ? 'text-left' : 'text-center'}`}>
        {renderChars(line1, 0)}
      </span>
      {line2 && (
        <span
          className={`block mt-1 md:mt-2 ${
            align === 'staggered' ? 'text-right' : 'text-center'
          }`}
        >
          {renderChars(line2, 0.18)}
        </span>
      )}
    </h2>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  as?: 'p' | 'h2' | 'h3';
}

export function WordReveal({ text, className = '', as = 'p' }: WordRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const Component = as;

  return (
    <Component className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top mr-[0.27em]">
          <motion.span
            aria-hidden="true"
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.12, y: '28%' }}
            whileInView={{ opacity: 1, y: '0%' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: prefersReduced ? 0 : Math.min(idx * 0.022, 0.55),
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  offset?: number;
  className?: string;
  imgClassName?: string;
  imagePosition?: string;
}

export function ParallaxFrame({
  src,
  alt,
  offset = 36,
  className = '',
  imgClassName = '',
  imagePosition = 'center center',
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [offset, -offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], prefersReduced ? [1, 1, 1] : [1.08, 1.03, 1.08]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="w-full h-full will-change-transform">
        <ResilientImage
          src={src}
          alt={alt}
          className={`w-full h-full object-cover ${imgClassName}`}
          style={{ objectPosition: imagePosition }}
        />
      </motion.div>
    </div>
  );
}

interface BestPriceStickerProps {
  title: string;
  moreInfo: string;
  onClick: () => void;
  className?: string;
}

export function BestPriceSticker({
  title,
  moreInfo,
  onClick,
  className = '',
}: BestPriceStickerProps) {
  const prefersReduced = useReducedMotion();
  const words = title.split(' ');
  const line1 = words.slice(0, 2).join(' ');
  const line2 = words.slice(2).join(' ');

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`${title} — ${moreInfo}`}
      initial={prefersReduced ? { opacity: 1, rotate: -10 } : { opacity: 0, scale: 0.85, rotate: -14 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -10 }}
      whileHover={prefersReduced ? undefined : { scale: 1.05, rotate: -6 }}
      whileTap={{ scale: 0.97 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`group cursor-pointer bg-[#DE527D] hover:bg-[#e85d87] text-[#111111] rounded-[28px] px-7 py-5 shadow-xl text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
    >
      <span className="block font-editorial text-[21px] sm:text-[24px] leading-[1.14] font-normal">
        {line2 ? (
          <>
            <span className="block">{line1}</span>
            <span className="block">{line2}</span>
          </>
        ) : (
          title
        )}
      </span>
      <span className="mt-2 inline-block font-ui text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] border-b border-[#111111]/85 pb-0.5 group-hover:border-[#111111]">
        {moreInfo}
      </span>
    </motion.button>
  );
}

export function SocialIconSvg({
  network,
  className = 'w-4 h-4',
}: {
  network: 'instagram' | 'facebook' | 'linkedin';
  className?: string;
}) {
  if (network === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (network === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M14 8.5h2.5V5H14c-2.5 0-4 1.5-4 4v2H7.5v3.5H10V20h3.5v-5.5h2.6l.4-3.5h-3V9.2c0-.5.2-.7.5-.7Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22C14.37 8.22 13.53 9.24 13.06 9.96V8.5H9.69C9.73 9.45 9.69 19.5 9.69 19.5H13.06V13.36C13.06 13.02 13.09 12.69 13.19 12.45C13.46 11.79 14.07 11.1 15.09 11.1C16.43 11.1 17.07 12.12 17.07 13.62V19.5H20.44V13.02Z" />
    </svg>
  );
}

/**
 * Custom illustrated Swiss postage stamp depicting Lucerne's Chapel Bridge & Water Tower
 * matching Hotel 6000's iconic Experience Lucerne stamp visual.
 */
export function ChapelBridgeStampSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hotel 6000 Lucerne Chapel Bridge illustrated postage stamp"
      className={className}
    >
      {/* Perforated outer stamp frame */}
      <rect
        x="4"
        y="4"
        width="132"
        height="162"
        rx="4"
        fill="#FFFFFF"
        stroke="#D4D4D4"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {/* Sky background inside stamp */}
      <rect x="14" y="14" width="112" height="142" fill="#8CC8E8" />

      {/* Diagonal yellow Chapel Bridge roof */}
      <path d="M14 108L126 24V46L14 130V108Z" fill="#F2C94C" stroke="#111111" strokeWidth="2.5" />
      {/* Bridge wooden substructure */}
      <path d="M14 130L126 46V60L14 142V130Z" fill="#2A4C65" stroke="#111111" strokeWidth="2" />
      <path d="M24 123V135M40 111V123M56 99V111M94 70V82M110 58V70" stroke="#F2C94C" strokeWidth="2" />

      {/* Iconic Octagonal Lucerne Water Tower (Wasserturm) */}
      <path d="M58 64H84L89 124H53L58 64Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
      {/* Tower Roof */}
      <path d="M51 66L71 36L91 66H51Z" fill="#F2C94C" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M71 36V66" stroke="#111111" strokeWidth="1.8" />
      {/* Tower Windows */}
      <rect x="68" y="76" width="6" height="11" rx="2" fill="#111111" />
      <rect x="68" y="96" width="6" height="10" rx="2" fill="#111111" />

      {/* Vertical "HOTEL" stamp label */}
      <text
        x="27"
        y="78"
        fill="#111111"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="12"
        letterSpacing="1.6"
        transform="rotate(-90 27 78)"
      >
        HOTEL
      </text>

      {/* Chunky "6000" stamp denomination */}
      <text
        x="72"
        y="147"
        textAnchor="middle"
        fill="#111111"
        fontFamily="Bagel Fat One, Plus Jakarta Sans, sans-serif"
        fontSize="24"
      >
        6000
      </text>
    </svg>
  );
}
