const { calculateTax } = require('./taxService');

describe('taxService', () => {

  test('applies 8.5% tax for California (CA)', () => {
    expect(calculateTax(100.00, 'CA')).toBeCloseTo(8.50);
  });

  test('applies 8% tax for New York (NY)', () => {
    expect(calculateTax(100.00, 'NY')).toBeCloseTo(8.00);
  });

  test('applies 6.25% tax for Texas (TX)', () => {
    expect(calculateTax(100.00, 'TX')).toBeCloseTo(6.25);
  });

  test('applies 20% VAT for United Kingdom (UK)', () => {
    expect(calculateTax(100.00, 'UK')).toBeCloseTo(20.00);
  });

  test('applies 0% tax for unknown regions', () => {
    expect(calculateTax(100.00, 'MARS')).toBe(0);
  });

  test('calculates tax proportionally on any subtotal', () => {
    expect(calculateTax(250.00, 'CA')).toBeCloseTo(21.25);
  });

});
