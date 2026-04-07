const { calculateOrderTotal } = require('./orderPricingEngine');

describe('orderPricingEngine', () => {

  const standardOrder = {
    items: [
      { name: 'Widget', price: 10.00, quantity: 3 },
      { name: 'Gadget', price: 25.00, quantity: 2 },
    ],
    region: 'CA',
    shippingMethod: 'standard',
    discountCode: null,
  };

  test('calculates subtotal as sum of (price x quantity) for all items', () => {
    const result = calculateOrderTotal(standardOrder);
    // (10 * 3) + (25 * 2) = 30 + 50 = 80
    expect(result.subtotal).toBeCloseTo(80.00);
  });

  test('calculates tax on the subtotal', () => {
    const result = calculateOrderTotal(standardOrder);
    // CA tax: 80 * 8.5% = 6.80
    expect(result.tax).toBeCloseTo(6.80);
  });

  test('adds free standard shipping when subtotal is $50 or more', () => {
    const result = calculateOrderTotal(standardOrder);
    expect(result.shipping).toBe(0);
  });

  test('adds shipping cost when subtotal is below $50', () => {
    const smallOrder = {
      ...standardOrder,
      items: [{ name: 'Widget', price: 10.00, quantity: 2 }],
    };
    const result = calculateOrderTotal(smallOrder);
    expect(result.shipping).toBe(5.99);
  });

  test('applies bulk pricing discount before all other calculations', () => {
    const bulkOrder = {
      ...standardOrder,
      items: [{ name: 'Widget', price: 10.00, quantity: 10 }], // 10% off → $9
    };
    const result = calculateOrderTotal(bulkOrder);
    // subtotal after bulk: 9 * 10 = 90
    expect(result.subtotal).toBeCloseTo(90.00);
  });

  test('applies a discount code and returns the discount amount', () => {
    const orderWithCode = { ...standardOrder, discountCode: 'SAVE10' };
    const result = calculateOrderTotal(orderWithCode);
    // 10% of 80 = 8.00
    expect(result.discountAmount).toBeCloseTo(8.00);
  });

  test('calculates the correct final total combining all components', () => {
    const orderWithCode = { ...standardOrder, discountCode: 'SAVE10' };
    const result = calculateOrderTotal(orderWithCode);
    // subtotal=80, discount=8, taxable=72, tax=72*8.5%=6.12, shipping=0
    // total = 72 + 6.12 + 0 = 78.12
    expect(result.total).toBeCloseTo(78.12);
  });

  test('propagates errors from discountService for invalid codes', () => {
    const orderWithBadCode = { ...standardOrder, discountCode: 'FAKE99' };
    expect(() => calculateOrderTotal(orderWithBadCode))
      .toThrow('invalid discount code: FAKE99');
  });

  test('propagates errors from shippingService for unknown methods', () => {
    const orderWithBadShipping = { ...standardOrder, shippingMethod: 'drone' };
    expect(() => calculateOrderTotal(orderWithBadShipping))
      .toThrow('unknown shipping method: drone');
  });

});
