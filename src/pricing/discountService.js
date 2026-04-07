const DISCOUNT_CODES = {
  SAVE10:  { rate: 0.10 },
  SAVE20:  { rate: 0.20 },
  NEWUSER: { rate: 0.15, maxSubtotal: 500.00 },
  SUMMER21: { rate: 0.15, expiresAt: new Date('2021-09-01') },
};

function applyDiscountCode(subtotal, code) {
  if (!code) return 0;

  const discount = DISCOUNT_CODES[code];

  if (!discount) {
    throw new Error(`invalid discount code: ${code}`);
  }

  if (discount.expiresAt && discount.expiresAt < new Date()) {
    throw new Error(`discount code expired: ${code}`);
  }

  if (discount.maxSubtotal && subtotal > discount.maxSubtotal) {
    throw new Error(`${code} code is only valid for orders up to $${discount.maxSubtotal}`);
  }

  return subtotal * discount.rate;
}

module.exports = { applyDiscountCode };
