import type { RoomCategory } from '../data/hotelData';

export type CurrencyCode = 'CHF' | 'EUR' | 'USD';

export const CURRENCY_RATES: Record<CurrencyCode, { rate: number; symbol: string }> = {
  CHF: { rate: 1, symbol: 'CHF' },
  EUR: { rate: 1.06, symbol: 'EUR' },
  USD: { rate: 1.14, symbol: 'USD' },
};

export interface StayAddonOption {
  id: 'late-checkout' | 'roof-aperitif' | 'bike-locker';
  label: string;
  description: string;
  priceChf: number;
  billing: 'per-stay' | 'per-guest';
}

export const STAY_ADDONS: StayAddonOption[] = [
  {
    id: 'late-checkout',
    label: 'Late Digital Check-Out (1 pm)',
    description: 'Keep your room and mobile key active two extra hours on departure morning.',
    priceChf: 35,
    billing: 'per-stay',
  },
  {
    id: 'roof-aperitif',
    label: 'Roof 6000 Welcome Aperitif',
    description: 'Signature Lucerne Berry Spritz or Swiss sparkling wine high above the city.',
    priceChf: 18,
    billing: 'per-guest',
  },
  {
    id: 'bike-locker',
    label: 'E-Bike Storage & Charging Bay',
    description: 'Reserved ground-floor secure bike bay with e-bike charger and wash corner.',
    priceChf: 15,
    billing: 'per-stay',
  },
];

export interface PromoRule {
  code: string;
  discountPercent: number;
  label: string;
  minNights?: number;
}

export const PROMO_CODES: Record<string, PromoRule> = {
  OPEN2027: {
    code: 'OPEN2027',
    discountPercent: 15,
    label: 'Summer 2027 Opening Special (-15%)',
  },
  LAKE6000: {
    code: 'LAKE6000',
    discountPercent: 12,
    label: 'Lake, City & Mountains Escape (-12%)',
    minNights: 2,
  },
  WORK6000: {
    code: 'WORK6000',
    discountPercent: 10,
    label: 'Work & Chill Smart Stay (-10%)',
  },
};

export const LUCERNE_CITY_TAX_PER_GUEST_NIGHT = 4.4;
export const BREAKFAST_PER_GUEST_NIGHT = 24;

export interface PricingBreakdown {
  nights: number;
  rooms: number;
  guests: number;
  roomSubtotal: number;
  breakfastTotal: number;
  addonsTotal: number;
  discountPercent: number;
  discountAmount: number;
  cityTax: number;
  totalChf: number;
  appliedPromoLabel: string | null;
}

export interface ReservationRecord {
  confirmationCode: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  rooms: number;
  includeBreakfast: boolean;
  addons?: string[];
  promoCode: string | null;
  guestName: string;
  guestEmail: string;
  specialRequests: string;
  totalChf: number;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export function convertCurrency(amountChf: number, currency: CurrencyCode): number {
  const { rate } = CURRENCY_RATES[currency];
  return roundCurrency(amountChf * rate);
}

export function formatMoney(
  amountChf: number,
  currency: CurrencyCode = 'CHF',
  decimals: 0 | 2 = 0
): string {
  const converted = convertCurrency(amountChf, currency);
  return `${CURRENCY_RATES[currency].symbol} ${converted.toFixed(decimals)}`;
}

export function parseIsoDate(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function addDaysIso(dateStr: string, days: number): string {
  const dt = parseIsoDate(dateStr);
  if (!dt) return dateStr;
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseIsoDate(checkIn);
  const end = parseIsoDate(checkOut);
  if (!start || !end) return 0;
  const diffMs = end.getTime() - start.getTime();
  return Math.max(0, Math.round(diffMs / 86400000));
}

export function formatBookingDateParts(dateStr: string, locale: 'en' | 'de' = 'en'): {
  day: string;
  monthYear: string;
  weekday: string;
} {
  const dt = parseIsoDate(dateStr);
  if (!dt) {
    return { day: '--', monthYear: 'INVALID DATE', weekday: '' };
  }
  const intlLocale = locale === 'de' ? 'de-CH' : 'en-GB';
  const day = String(dt.getUTCDate());
  const month = new Intl.DateTimeFormat(intlLocale, {
    month: 'long',
    timeZone: 'UTC',
  })
    .format(dt)
    .toUpperCase();
  const year = dt.getUTCFullYear();
  const weekday = new Intl.DateTimeFormat(intlLocale, {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(dt);
  return {
    day,
    monthYear: `${month} ${year}`,
    weekday,
  };
}

export function validatePromoCode(
  rawCode: string,
  nights: number
): { valid: boolean; rule: PromoRule | null; message: string } {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, rule: null, message: '' };
  }
  const rule = PROMO_CODES[normalized];
  if (!rule) {
    return {
      valid: false,
      rule: null,
      message: 'Unknown promo code. Try OPEN2027, LAKE6000, or WORK6000.',
    };
  }
  if (rule.minNights && nights < rule.minNights) {
    return {
      valid: false,
      rule: null,
      message: `${rule.code} requires at least ${rule.minNights} nights.`,
    };
  }
  return {
    valid: true,
    rule,
    message: `Applied: ${rule.label}`,
  };
}

export function filterEligibleRooms(
  allRooms: RoomCategory[],
  guests: number,
  roomCount: number
): RoomCategory[] {
  const safeRooms = Math.max(1, roomCount);
  const guestsPerRoom = Math.ceil(Math.max(1, guests) / safeRooms);
  return allRooms.filter((r) => r.maxGuests >= guestsPerRoom);
}

export function calculateAddonsTotal(addonIds: string[], guests: number): number {
  const safeGuests = Math.max(1, guests);
  let sum = 0;
  for (const id of addonIds) {
    const opt = STAY_ADDONS.find((a) => a.id === id);
    if (!opt) continue;
    sum += opt.billing === 'per-guest' ? opt.priceChf * safeGuests : opt.priceChf;
  }
  return roundCurrency(sum);
}

export function calculateStayPricing(params: {
  baseRateChf: number;
  nights: number;
  rooms: number;
  guests: number;
  includeBreakfast: boolean;
  addonIds?: string[];
  promoCode?: string;
}): PricingBreakdown {
  const nights = Math.max(1, params.nights);
  const rooms = Math.max(1, params.rooms);
  const guests = Math.max(1, params.guests);

  const roomSubtotal = roundCurrency(params.baseRateChf * nights * rooms);
  const breakfastTotal = params.includeBreakfast
    ? roundCurrency(BREAKFAST_PER_GUEST_NIGHT * guests * nights)
    : 0;
  const addonsTotal = calculateAddonsTotal(params.addonIds ?? [], guests);

  const promoCheck = params.promoCode
    ? validatePromoCode(params.promoCode, nights)
    : { valid: false, rule: null, message: '' };

  const discountPercent = promoCheck.valid && promoCheck.rule ? promoCheck.rule.discountPercent : 0;
  const discountAmount = roundCurrency((roomSubtotal * discountPercent) / 100);
  const cityTax = roundCurrency(LUCERNE_CITY_TAX_PER_GUEST_NIGHT * guests * nights);
  const totalChf = roundCurrency(
    roomSubtotal - discountAmount + breakfastTotal + addonsTotal + cityTax
  );

  return {
    nights,
    rooms,
    guests,
    roomSubtotal,
    breakfastTotal,
    addonsTotal,
    discountPercent,
    discountAmount,
    cityTax,
    totalChf,
    appliedPromoLabel: promoCheck.valid && promoCheck.rule ? promoCheck.rule.label : null,
  };
}

export function buildReservationIcs(record: ReservationRecord): string {
  const start = record.checkIn.replace(/-/g, '');
  const end = record.checkOut.replace(/-/g, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hotel 6000 Lucerne//Direct Booking//EN',
    'BEGIN:VEVENT',
    `UID:${record.confirmationCode}@hotel6000.ch`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:Hotel 6000 Lucerne — ${record.roomName} (${record.confirmationCode})`,
    'LOCATION:Hotel 6000, Tribschenstrasse 7, 6005 Lucerne, Switzerland',
    `DESCRIPTION:Guest: ${record.guestName}\\nRooms: ${record.rooms} x ${record.roomName}\\nCheck-in: 3 pm | Check-out: 11 am\\nTotal: CHF ${record.totalChf.toFixed(2)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n');
}

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function generateConfirmationCode(seedNumber?: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  let n = seedNumber ?? Date.now() + Math.floor(Math.random() * 100000);
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.abs(n) % chars.length];
    n = Math.floor(n / 7) + (i + 1) * 19;
  }
  return `H6000-${suffix}`;
}

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function findReservationByCode(
  reservations: ReservationRecord[],
  code: string
): ReservationRecord | null {
  const target = code.trim().toUpperCase();
  if (!target) return null;
  return (
    reservations.find((r) => r.confirmationCode.toUpperCase() === target) ?? null
  );
}

export function cancelReservationByCode(
  reservations: ReservationRecord[],
  code: string
): ReservationRecord[] {
  const target = code.trim().toUpperCase();
  return reservations.map((r) =>
    r.confirmationCode.toUpperCase() === target
      ? { ...r, status: 'cancelled' }
      : r
  );
}
