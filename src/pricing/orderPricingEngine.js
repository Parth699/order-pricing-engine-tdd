const { applyBulkPricing }  = require('./bulkPricingService');
const { applyDiscountCode } = require('./discountService');
const { calculateTax }      = require('./taxService');
const { calculateShipping } = require('./shippingService');

function calculateOrderTotal({ items, region, shippingMethod, discountCode }) {
  const pricedItems = applyBulkPricing(items);
  const subtotal = pricedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const discountAmount = applyDiscountCode(subtotal, discountCode);
  const discountedSubtotal = subtotal - discountAmount;

  const tax      = calculateTax(discountedSubtotal, region);
  const shipping = calculateShipping(shippingMethod, discountedSubtotal);
  const total    = discountedSubtotal + tax + shipping;

  return { subtotal, discountAmount, tax, shipping, total };
}

module.exports = { calculateOrderTotal };
