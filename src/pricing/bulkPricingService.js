const BULK_TIER_1 = { minQuantity: 10, discountRate: 0.10 };
const BULK_TIER_2 = { minQuantity: 50, discountRate: 0.20 };

function applyBulkPricing(items) {
  return items.map(item => {
    if (item.quantity >= BULK_TIER_2.minQuantity) {
      return { ...item, price: item.price * (1 - BULK_TIER_2.discountRate) };
    }
    if (item.quantity >= BULK_TIER_1.minQuantity) {
      return { ...item, price: item.price * (1 - BULK_TIER_1.discountRate) };
    }
    return item;
  });
}

module.exports = { applyBulkPricing };
