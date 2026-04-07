const TAX_RATES = {
  CA: 0.085,
  NY: 0.080,
  TX: 0.0625,
  UK: 0.20,
};

function calculateTax(subtotal, region) {
  const rate = TAX_RATES[region] ?? 0;
  return subtotal * rate;
}

module.exports = { calculateTax };
