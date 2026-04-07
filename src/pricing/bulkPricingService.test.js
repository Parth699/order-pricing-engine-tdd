const { applyBulkPricing } = require('./bulkPricingService');

describe('bulkPricingService', () => {

  test('does not apply discount when quantity is below 10', () => {
    const items = [{ name: 'Widget', price: 10.00, quantity: 5 }];
    const result = applyBulkPricing(items);
    expect(result[0].price).toBe(10.00);
  });

  test('applies 10% discount when quantity is 10 or more', () => {
    const items = [{ name: 'Widget', price: 10.00, quantity: 10 }];
    const result = applyBulkPricing(items);
    expect(result[0].price).toBe(9.00);
  });

  test('applies 20% discount when quantity is 50 or more', () => {
    const items = [{ name: 'Widget', price: 10.00, quantity: 50 }];
    const result = applyBulkPricing(items);
    expect(result[0].price).toBe(8.00);
  });

  test('applies bulk pricing independently to each item', () => {
    const items = [
      { name: 'Widget', price: 10.00, quantity: 5  },  // no discount
      { name: 'Gadget', price: 20.00, quantity: 10 },  // 10% off → 18.00
      { name: 'Donut',  price: 5.00,  quantity: 50 },  // 20% off → 4.00
    ];
    const result = applyBulkPricing(items);
    expect(result[0].price).toBe(10.00);
    expect(result[1].price).toBe(18.00);
    expect(result[2].price).toBe(4.00);
  });

  test('does not mutate the original items array', () => {
    const items = [{ name: 'Widget', price: 10.00, quantity: 10 }];
    applyBulkPricing(items);
    expect(items[0].price).toBe(10.00);
  });

});
