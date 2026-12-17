import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDaysIso,
  buildReservationIcs,
  calculateAddonsTotal,
  calculateNights,
  calculateStayPricing,
  cancelReservationByCode,
  convertCurrency,
  filterEligibleRooms,
  findReservationByCode,
  formatBookingDateParts,
  formatMoney,
  generateConfirmationCode,
  isValidEmail,
  validatePromoCode,
  wrapIndex,
  type ReservationRecord,
} from './bookingEngine';
import { ROOM_CATEGORIES } from '../data/hotelData';

test('calculateNights computes exact night count and guards invalid order', () => {
  assert.equal(calculateNights('2027-07-10', '2027-07-13'), 3);
  assert.equal(calculateNights('2027-07-10', '2027-07-10'), 0);
  assert.equal(calculateNights('2027-07-15', '2027-07-12'), 0);
  assert.equal(addDaysIso('2027-07-31', 2), '2027-08-02');
});

test('formatBookingDateParts formats day, uppercase month-year, and weekday', () => {
  const parts = formatBookingDateParts('2027-07-15', 'en');
  assert.equal(parts.day, '15');
  assert.equal(parts.monthYear, 'JULY 2027');
  assert.equal(parts.weekday, 'Thursday');
});

test('validatePromoCode enforces valid codes and minimum night thresholds', () => {
  const open = validatePromoCode('open2027', 1);
  assert.equal(open.valid, true);
  assert.equal(open.rule?.discountPercent, 15);

  const lakeShort = validatePromoCode('LAKE6000', 1);
  assert.equal(lakeShort.valid, false);

  const lakeValid = validatePromoCode('LAKE6000', 2);
  assert.equal(lakeValid.valid, true);
  assert.equal(lakeValid.rule?.discountPercent, 12);

  const invalid = validatePromoCode('FAKECODE', 3);
  assert.equal(invalid.valid, false);
});

test('filterEligibleRooms filters rooms by guests per room accurately', () => {
  const twoGuestsOneRoom = filterEligibleRooms(ROOM_CATEGORIES, 2, 1);
  assert.equal(twoGuestsOneRoom.length, 5);

  const fourGuestsOneRoom = filterEligibleRooms(ROOM_CATEGORIES, 4, 1);
  assert.deepEqual(
    fourGuestsOneRoom.map((r) => r.id),
    ['urban-quad', 'rooftop-suite']
  );

  const fourGuestsTwoRooms = filterEligibleRooms(ROOM_CATEGORIES, 4, 2);
  assert.equal(fourGuestsTwoRooms.length, 5);
});

test('calculateStayPricing computes room subtotal, promo discount, breakfast, stay add-ons, and Lucerne city tax', () => {
  const pricing = calculateStayPricing({
    baseRateChf: 200,
    nights: 2,
    rooms: 1,
    guests: 2,
    includeBreakfast: true,
    addonIds: ['late-checkout', 'roof-aperitif'],
    promoCode: 'OPEN2027',
  });
  // Room: 200 * 2 = 400; 15% discount = 60 -> 340
  // Breakfast: 24 * 2 guests * 2 nights = 96
  // Add-ons: 35 (per stay) + 18 * 2 guests = 71
  // City tax: 4.4 * 2 guests * 2 nights = 17.6
  // Total: 340 + 96 + 71 + 17.6 = 524.6
  assert.equal(pricing.roomSubtotal, 400);
  assert.equal(pricing.discountAmount, 60);
  assert.equal(pricing.breakfastTotal, 96);
  assert.equal(pricing.addonsTotal, 71);
  assert.equal(pricing.cityTax, 17.6);
  assert.equal(pricing.totalChf, 524.6);
  assert.equal(calculateAddonsTotal(['bike-locker'], 3), 15);
});

test('multi-currency conversion and ICS itinerary export behave deterministically', () => {
  assert.equal(convertCurrency(200, 'CHF'), 200);
  assert.equal(convertCurrency(200, 'EUR'), 212);
  assert.equal(formatMoney(200, 'USD', 0), 'USD 228');

  const ics = buildReservationIcs({
    confirmationCode: 'H6000-TEST99',
    roomId: 'junior-suite',
    roomName: 'Junior Suite',
    checkIn: '2027-07-15',
    checkOut: '2027-07-17',
    nights: 2,
    guests: 2,
    rooms: 1,
    includeBreakfast: true,
    promoCode: 'OPEN2027',
    guestName: 'Elena Meier',
    guestEmail: 'elena@example.ch',
    specialRequests: '',
    totalChf: 550,
    status: 'confirmed',
    createdAt: '2026-12-13T12:00:00.000Z',
  });
  assert.match(ics, /BEGIN:VCALENDAR/);
  assert.match(ics, /DTSTART;VALUE=DATE:20270715/);
  assert.match(ics, /SUMMARY:Hotel 6000 Lucerne — Junior Suite \(H6000-TEST99\)/);
});

test('reservation lookup, cancellation, email validation, and carousel wrapping work deterministically', () => {
  const code = generateConfirmationCode(424242);
  assert.match(code, /^H6000-[A-Z0-9]{6}$/);

  const sample: ReservationRecord[] = [
    {
      confirmationCode: code,
      roomId: 'urban-double',
      roomName: 'Urban Double',
      checkIn: '2027-07-10',
      checkOut: '2027-07-12',
      nights: 2,
      guests: 2,
      rooms: 1,
      includeBreakfast: false,
      promoCode: 'OPEN2027',
      guestName: 'Elena Meier',
      guestEmail: 'elena@example.ch',
      specialRequests: '',
      totalChf: 304.9,
      status: 'confirmed',
      createdAt: '2026-12-13T12:00:00.000Z',
    },
  ];

  assert.equal(findReservationByCode(sample, code.toLowerCase())?.guestName, 'Elena Meier');
  const updated = cancelReservationByCode(sample, code);
  assert.equal(updated[0].status, 'cancelled');

  assert.equal(isValidEmail('guest@lucerne.ch'), true);
  assert.equal(isValidEmail('invalid-email'), false);

  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(5, 5), 0);
  assert.equal(wrapIndex(2, 5), 2);
});
