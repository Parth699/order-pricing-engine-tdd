const SHIPPING_RATES = {
  standard:  { cost: 5.99, freeThreshold: 50.00 },
  express:   { cost: 14.99 },
  overnight: { cost: 29.99 },
};

function calculateShipping(method, subtotal) {
  const rate = SHIPPING_RATES[method];

  if (!rate) {
    throw new Error(`unknown shipping method: ${method}`);
  }

  if (rate.freeThreshold && subtotal >= rate.freeThreshold) {
    return 0;
  }

  return rate.cost;
}

module.exports = { calculateShipping };
