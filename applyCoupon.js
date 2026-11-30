export function applyCoupon(total, percent) {
  if (!Number.isFinite(total)) {
    throw new TypeError("total must be a finite number");
  }
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new RangeError("percent must be a finite number between 0 and 100");
  }

  return total - total * (percent / 100);
}
