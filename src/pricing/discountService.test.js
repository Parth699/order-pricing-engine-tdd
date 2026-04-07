const { applyDiscountCode } = require('./discountService');

describe('discountService', () => {

  test('applies 10% off for SAVE10', () => {
    expect(applyDiscountCode(100.00, 'SAVE10')).toBeCloseTo(10.00);
  });

  test('applies 20% off for SAVE20', () => {
    expect(applyDiscountCode(100.00, 'SAVE20')).toBeCloseTo(20.00);
  });

  describe('NEWUSER code', () => {
    test('applies 15% off when subtotal is $500 or below', () => {
      expect(applyDiscountCode(200.00, 'NEWUSER')).toBeCloseTo(30.00);
      expect(applyDiscountCode(500.00, 'NEWUSER')).toBeCloseTo(75.00);
    });

    test('is not valid when subtotal exceeds $500', () => {
      expect(() => applyDiscountCode(500.01, 'NEWUSER'))
        .toThrow('NEWUSER code is only valid for orders up to $500');
    });
  });

  test('throws for an expired discount code', () => {
    expect(() => applyDiscountCode(100.00, 'SUMMER21'))
      .toThrow('discount code expired: SUMMER21');
  });

  test('throws for an unknown discount code', () => {
    expect(() => applyDiscountCode(100.00, 'FAKE99'))
      .toThrow('invalid discount code: FAKE99');
  });

  test('returns 0 discount when no code is provided', () => {
    expect(applyDiscountCode(100.00, null)).toBe(0);
  });

});
