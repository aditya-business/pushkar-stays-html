import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateNights,
  createBookingReference,
  estimateStayTotalInr,
  filterSpaces,
  formatInr,
  validateInquiryForm,
} from './bookingLogic.js';

const SAMPLE_SPACES = [
  { id: 'dorm', name: 'AC Dorm', category: 'dorm', ratePerNightInr: 550, maxGuests: 6, pricingUnit: 'bed' },
  { id: 'private', name: 'Deluxe AC Double', category: 'private', ratePerNightInr: 1450, maxGuests: 2, pricingUnit: 'room' },
  { id: 'suite', name: 'Family Suite', category: 'private', ratePerNightInr: 1850, maxGuests: 4, pricingUnit: 'room' },
  { id: 'hall', name: 'Gathering Lounge', category: 'gathering', ratePerNightInr: 2200, maxGuests: 16, pricingUnit: 'session' },
];

test('calculateNights computes exact date differences and rejects invalid ranges', () => {
  assert.equal(calculateNights('2026-12-10', '2026-12-13'), 3);
  assert.equal(calculateNights('2026-12-10', '2026-12-10'), 0);
  assert.equal(calculateNights('2026-12-14', '2026-12-12'), 0);
});

test('filterSpaces filters by category, guest capacity, and tariff tier', () => {
  const budgetDorm = filterSpaces(SAMPLE_SPACES, { category: 'dorm', guests: 1, tariffTier: 'budget' });
  assert.deepEqual(budgetDorm.map((s) => s.id), ['dorm']);

  const forThreeGuests = filterSpaces(SAMPLE_SPACES, { category: 'private', guests: 3, tariffTier: 'any' });
  assert.deepEqual(forThreeGuests.map((s) => s.id), ['suite']);

  const groupTier = filterSpaces(SAMPLE_SPACES, { category: 'all', guests: 4, tariffTier: 'group' });
  assert.deepEqual(groupTier.map((s) => s.id), ['suite', 'hall']);
});

test('estimateStayTotalInr prices beds per guest, rooms per capacity, and sessions per day', () => {
  assert.equal(estimateStayTotalInr(SAMPLE_SPACES[0], 2, 3), 3300);
  assert.equal(estimateStayTotalInr(SAMPLE_SPACES[1], 3, 2), 4350);
  assert.equal(estimateStayTotalInr(SAMPLE_SPACES[3], 2, 12), 4400);
});

test('validateInquiryForm catches missing/invalid fields and accepts complete valid submissions', () => {
  const invalid = validateInquiryForm({
    fullName: 'A',
    phone: '123',
    email: 'bad-email',
    checkIn: '2026-12-12',
    checkOut: '2026-12-10',
    guests: 0,
    spaceId: 'private',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.checkOut);
  assert.ok(invalid.errors.guests);

  const valid = validateInquiryForm({
    fullName: 'Aarav Mishra',
    phone: '+91 91511 15183',
    email: 'aarav@example.com',
    checkIn: '2026-12-15',
    checkOut: '2026-12-17',
    guests: 2,
    spaceId: 'private',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatInr and createBookingReference format deterministically', () => {
  assert.equal(formatInr(1450), '₹1,450');
  assert.equal(createBookingReference('Shalu Kumari', '2026-12-15'), 'PSK-SHA-1215');
});
