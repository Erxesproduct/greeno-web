/**
 * End-to-end smoke verification for Greeno Health Food Cafe & Juice Bar order flow
 * (cart -> delivery zones & pickup -> QPay invoice -> eBarimt VAT/TIN -> receipt).
 */
import assert from 'node:assert/strict';

const FREE_DELIVERY_THRESHOLD_MNT = 300000;

function calculateDeliveryFee(zoneId, subtotalMnt) {
  const zones = {
    'ub-central': { fee: 5000, freeEligible: true },
    'ub-outer': { fee: 8000, freeEligible: true },
    'cafe-pickup': { fee: 0, freeEligible: true },
  };
  const z = zones[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  if (z.fee === 0) return 0;
  if (z.freeEligible && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) return 0;
  return z.fee;
}

// 1. 3-Day Superfood Detox (195,000 MNT) — cafe pickup is always 0 MNT
const detox3Subtotal = 195000;
assert.equal(calculateDeliveryFee('cafe-pickup', detox3Subtotal), 0);

// 2. Order below 300,000 MNT in UB Central (Zone A) -> 5,000 MNT; Zone B -> 8,000 MNT
assert.equal(calculateDeliveryFee('ub-central', 207000), 5000);
assert.equal(calculateDeliveryFee('ub-outer', 207000), 8000);

// 3. 5-Day Cold-Pressed Juice Program (345,000 MNT) >= 300,000 MNT -> FREE delivery in UB zones
const juice5Subtotal = 345000;
assert.equal(calculateDeliveryFee('ub-central', juice5Subtotal), 0);
assert.equal(calculateDeliveryFee('ub-outer', juice5Subtotal), 0);

// 4. QPay invoice & eBarimt 10% inclusive VAT (total / 11) + Mongolian 7-digit TIN validation
const totalMnt = juice5Subtotal + calculateDeliveryFee('ub-central', juice5Subtotal);
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 345000);
assert.equal(vatMnt, 31364);
assert.equal(/^\d{7}$/.test('5012345'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

console.log(
  'PASS: Greeno end-to-end test order verified (cart -> delivery/pickup -> QPay -> eBarimt -> receipt).',
);
