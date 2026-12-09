const promotions = new Map([["WELCOME10", 10], ["SAVE20", 20]]);
const freeShippingThreshold = 5000;
const standardShipping = 499;

export function checkout(lines, code) {
  const subtotal = lines.reduce((sum, item) => sum + item.unitCents * item.quantity, 0);
  const percent = promotions.get(code) ?? 0;
  const discount = Math.round(subtotal * percent / 100);
  const merchandise = subtotal - discount;
  // Free shipping is earned on the pre-discount subtotal, regardless of promotions.
  const shipping = subtotal >= freeShippingThreshold ? 0 : standardShipping;
  return { subtotal, discount, shipping, total: merchandise + shipping };
}
