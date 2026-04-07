# Enterprise Order Pricing Engine — TDD Practice

A production-grade e-commerce pricing engine built entirely using Test-Driven Development. Demonstrates how TDD is applied in enterprise Node.js applications where business logic is complex, layered, and interconnected.

## What is this?

An order total calculation system that mirrors real-world complexity: bulk quantity discounts, regional tax rates, multiple shipping methods, and promotional discount codes with expiry and eligibility rules.

Every line of production code was written in response to a failing test. No exceptions.

## Tech Stack

- **Runtime:** Node.js
- **Test Framework:** [Jest](https://jestjs.io/)

## Getting Started

```bash
npm install
npm test
```

## Architecture

The system is composed of four independent services and one orchestrating engine:

```
calculateOrderTotal(order)
  ├── bulkPricingService   — adjusts item prices based on quantity thresholds
  ├── discountService      — validates and applies promotional codes
  ├── taxService           — applies region-specific tax rates
  └── shippingService      — calculates shipping cost by method and subtotal
```

Each service is a pure module: no side effects, no shared state. The engine wires them together.

```
src/pricing/
  bulkPricingService.js      + .test.js
  taxService.js              + .test.js
  shippingService.js         + .test.js
  discountService.js         + .test.js
  orderPricingEngine.js      + .test.js   ← integration layer
```

## Business Rules

### Bulk Pricing

| Quantity | Discount |
|----------|----------|
| < 10 | No discount |
| ≥ 10 | 10% off per item |
| ≥ 50 | 20% off per item |

Applied per item independently. Does not mutate the original order.

### Tax Rates by Region

| Region | Rate |
|--------|------|
| CA (California) | 8.5% |
| NY (New York) | 8.0% |
| TX (Texas) | 6.25% |
| UK | 20% (VAT) |
| Unknown | 0% |

Tax is calculated on the discounted subtotal (after promo code is applied).

### Shipping Methods

| Method | Cost | Free Threshold |
|--------|------|----------------|
| standard | $5.99 | Free if subtotal ≥ $50 |
| express | $14.99 | Never free |
| overnight | $29.99 | Never free |
| unknown | — | Throws error |

Shipping cost is calculated on the discounted subtotal.

### Discount Codes

| Code | Discount | Condition |
|------|----------|-----------|
| SAVE10 | 10% off subtotal | None |
| SAVE20 | 20% off subtotal | None |
| NEWUSER | 15% off subtotal | Order ≤ $500 only |
| SUMMER21 | — | Expired |

- Invalid codes throw: `invalid discount code: XYZ`
- Expired codes throw: `discount code expired: SUMMER21`
- Ineligible codes throw: `NEWUSER code is only valid for orders up to $500`
- No code provided → no discount (no error)

Codes use an `expiresAt` timestamp — expiry is enforced automatically at runtime.

### Order Total Calculation

```
subtotal         = sum of (bulk_adjusted_price × quantity) per item
discountAmount   = applyDiscountCode(subtotal, code)
discountedSubtotal = subtotal - discountAmount
tax              = calculateTax(discountedSubtotal, region)
shipping         = calculateShipping(method, discountedSubtotal)
total            = discountedSubtotal + tax + shipping
```

### Example

```js
const order = {
  items: [
    { name: 'Widget', price: 10.00, quantity: 3 },   // $30
    { name: 'Gadget', price: 25.00, quantity: 2 },   // $50
  ],
  region: 'CA',
  shippingMethod: 'standard',
  discountCode: 'SAVE10',
};

calculateOrderTotal(order);
// {
//   subtotal:       80.00,
//   discountAmount:  8.00,   // 10% of 80
//   tax:             6.12,   // 8.5% of 72
//   shipping:        0,      // free (discounted subtotal ≥ $50)
//   total:          78.12
// }
```

## TDD Approach

### Layer-by-layer strategy

Services were built inside-out:

1. **bulkPricingService** — no dependencies, pure transformation
2. **taxService** — no dependencies, pure lookup + calculation
3. **shippingService** — conditional logic, error throwing
4. **discountService** — validation, expiry, eligibility rules
5. **orderPricingEngine** — integration; tested with real services (no mocks)

### Why no mocks in the orchestrator tests?

Each service is already fully tested in isolation. Mocking them in the integration tests would only prove that the orchestrator *calls* the services — not that the full pipeline produces correct results. Using real services in orchestrator tests catches wiring bugs that unit tests can't.

### Commit history

Each service was committed independently after its TDD cycle:
- `feat(bulk-pricing): ...`
- `feat(tax): ...`
- `feat(shipping): ...`
- `feat(discount): ...`
- `feat(orchestrator): ...`

This gives a clean, readable history where each commit represents a working, tested slice of behavior.

## Test Coverage

| Test Suite | Tests |
|------------|-------|
| bulkPricingService | 5 |
| taxService | 6 |
| shippingService | 5 |
| discountService | 7 |
| orderPricingEngine | 9 |
| **Total** | **32** |
