import assert from "node:assert/strict";
import test from "node:test";
import { checkout } from "../src/checkout.js";

const cart = (unitCents, quantity = 1) => [{ unitCents, quantity }];

test("charges standard shipping below the threshold", () => {
  assert.deepEqual(checkout(cart(2200, 2)), {
    subtotal: 4400, discount: 0, shipping: 499, total: 4899,
  });
});

test("ships for free at the threshold", () => {
  assert.equal(checkout(cart(5000)).shipping, 0);
});

test("discounts merchandise and rounds the discount to a cent", () => {
  assert.deepEqual(checkout(cart(1995), "WELCOME10"), {
    subtotal: 1995, discount: 200, shipping: 499, total: 2294,
  });
});

test("a valid discount preserves earned free shipping", () => {
  assert.deepEqual(checkout(cart(2600, 2), "SAVE20"), {
    subtotal: 5200, discount: 1040, shipping: 0, total: 4160,
  });
});

test("ignores unknown codes", () => {
  assert.deepEqual(checkout(cart(6000), "unknown"), checkout(cart(6000)));
});
