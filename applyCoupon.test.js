import { applyCoupon } from "./applyCoupon.js";

describe("applyCoupon", () => {
  test("applies a 10% discount", () => {
    expect(applyCoupon(100_000, 10)).toBe(91_000);
  });

  test("accepts 0%", () => {
    expect(applyCoupon(100_000, 0)).toBe(100_000);
  });

  test("accepts 100%", () => {
    expect(applyCoupon(100_000, 100)).toBe(0);
  });

  test.each([101, -1, NaN, "10"])("rejects percent %s", (percent) => {
    expect(() => applyCoupon(100_000, percent)).toThrow(RangeError);
  });

  test.each(["ikki", NaN])("rejects total %s", (total) => {
    expect(() => applyCoupon(total, 10)).toThrow(TypeError);
  });
});
