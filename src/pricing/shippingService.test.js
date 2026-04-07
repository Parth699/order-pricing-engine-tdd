const { calculateShipping } = require('./shippingService');

describe('shippingService', () => {

  describe('standard shipping', () => {
    test('costs $5.99 when subtotal is below $50', () => {
      expect(calculateShipping('standard', 49.99)).toBe(5.99);
    });

    test('is free when subtotal is $50 or more', () => {
      expect(calculateShipping('standard', 50.00)).toBe(0);
      expect(calculateShipping('standard', 150.00)).toBe(0);
    });
  });

  describe('express shipping', () => {
    test('always costs $14.99 regardless of subtotal', () => {
      expect(calculateShipping('express', 10.00)).toBe(14.99);
      expect(calculateShipping('express', 200.00)).toBe(14.99);
    });
  });

  describe('overnight shipping', () => {
    test('always costs $29.99 regardless of subtotal', () => {
      expect(calculateShipping('overnight', 10.00)).toBe(29.99);
    });
  });

  test('throws for an unknown shipping method', () => {
    expect(() => calculateShipping('drone', 50.00))
      .toThrow('unknown shipping method: drone');
  });

});
