import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateInquiryInput,
  generateBookingReference,
  buildWhatsAppUrl,
  calculateChecklistProgress,
  estimateMonthlyEarnings,
  filterGalleryPosters,
} from './travel-logic';
import {
  MALAYSIA_2026_CHECKLIST,
  OFFICIAL_POSTERS,
  VISA_PACKAGES,
} from './agency-data';

test('validateInquiryInput accepts valid Bangladeshi mobile and booking fields', () => {
  const result = validateInquiryInput({
    serviceType: 'air-ticket',
    fullName: 'Md. Rahim Uddin',
    phone: '01789-999910',
    routeOrCountry: 'Dhaka (DAC) → Kuala Lumpur (KUL)',
    preferredDate: '2026-12-15',
    passengers: 2,
    notes: 'Window seat preferred',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateInquiryInput rejects empty name and malformed phone numbers', () => {
  const result = validateInquiryInput({
    serviceType: 'date-change',
    fullName: 'A',
    phone: '12345',
    routeOrCountry: '',
    preferredDate: '',
    passengers: 0,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.routeOrCountry);
  assert.ok(result.errors.preferredDate);
  assert.ok(result.errors.passengers);
});

test('generateBookingReference formats deterministic agency codes per service', () => {
  assert.equal(generateBookingReference('air-ticket', 1), 'STA-TKT-0001');
  assert.equal(generateBookingReference('date-change', 12), 'STA-CHG-0012');
  assert.equal(generateBookingReference('work-visa', 7), 'STA-VSA-0007');
});

test('buildWhatsAppUrl encodes agency hotline and passenger summary', () => {
  const url = buildWhatsAppUrl(
    '8801789999910',
    {
      serviceType: 'date-change',
      fullName: 'Karim Ahmed',
      phone: '+880 1711-223344',
      routeOrCountry: 'Dhaka → Dubai',
      preferredDate: '2026-12-20',
      passengers: 1,
      notes: 'Extend return by 15 days',
    },
    'STA-CHG-0003'
  );

  assert.ok(url.startsWith('https://wa.me/8801789999910?text='));
  assert.ok(decodeURIComponent(url).includes('STA-CHG-0003'));
  assert.ok(decodeURIComponent(url).includes('Ticket Date Change'));
});

test('calculateChecklistProgress tracks Malaysia 2026 pre-medical readiness accurately', () => {
  const partial = calculateChecklistProgress(MALAYSIA_2026_CHECKLIST, [
    'passport',
    'photos',
    'bank-account',
    'bmet',
  ]);
  assert.equal(partial.completedCount, 4);
  assert.equal(partial.totalCount, 8);
  assert.equal(partial.percentage, 50);
  assert.equal(partial.readyForMedical, false);
  assert.ok(partial.missingCriticalIds.includes('bank-nominee'));

  const allIds = MALAYSIA_2026_CHECKLIST.map((item) => item.id);
  const full = calculateChecklistProgress(MALAYSIA_2026_CHECKLIST, allIds);
  assert.equal(full.percentage, 100);
  assert.equal(full.readyForMedical, true);
  assert.equal(full.missingCriticalIds.length, 0);
});

test('estimateMonthlyEarnings calculates Laos USD and Vietnam BDT packages with overtime', () => {
  const laos = VISA_PACKAGES.find((p) => p.id === 'laos')!;
  const vietnam = VISA_PACKAGES.find((p) => p.id === 'vietnam')!;

  const laosZeroOt = estimateMonthlyEarnings(laos, 0, 26, 120);
  assert.equal(laosZeroOt.baseBDT, 48000);
  assert.equal(laosZeroOt.totalMonthlyBDT, 48000);

  const vietnamTwoHoursOt = estimateMonthlyEarnings(vietnam, 2, 26, 120);
  assert.equal(vietnamTwoHoursOt.baseBDT, 45000);
  assert.equal(vietnamTwoHoursOt.overtimeBDT, 12480);
  assert.equal(vietnamTwoHoursOt.totalMonthlyBDT, 57480);
});

test('filterGalleryPosters filters official posters by category', () => {
  const all = filterGalleryPosters(OFFICIAL_POSTERS, 'all');
  assert.equal(all.length, 8);

  const visas = filterGalleryPosters(OFFICIAL_POSTERS, 'work-visa');
  assert.equal(visas.length, 2);
});
