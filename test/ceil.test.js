import { expect } from "chai";
import ceil from "../src/ceil.js";

describe("ceil", () => {
  describe("Planned test cases", () => {
    it("ceil_t1: should use 0 as the default precision", () => {
      expect(ceil(4.006)).to.equal(5);
    });

    it("ceil_t2: should round up to two decimals", () => {
      expect(ceil(4.006, 2)).to.equal(4.01);
    });

    it("ceil_t3: should round left of the decimal point with a negative precision", () => {
      expect(ceil(6040, -2)).to.equal(6100);
    });

    it("ceil_t4: should not change a number that is already within the precision", () => {
      expect(ceil(5, 2)).to.equal(5);
    });

    it("ceil_t5: should return NaN for NaN", () => {
      expect(ceil(NaN, 3)).to.be.NaN;
    });

    it("ceil_t6: should return NaN for text", () => {
      expect(ceil("kissa", 2)).to.be.NaN;
    });

    it("ceil_t7: should round negative numbers up", () => {
      expect(ceil(-1.2)).to.equal(-1);
    });
  });

  describe("AI generated test cases", () => {
    it("should round 4.006 up to 5", () => {
      expect(ceil(4.006)).to.equal(5);
    });

    it("should round 6.004 up to 6.01 with precision 2", () => {
      expect(ceil(6.004, 2)).to.equal(6.01);
    });

    it("should round 6040 up to 6100 with precision -2", () => {
      expect(ceil(6040, -2)).to.equal(6100);
    });

    it("should give the same result for an omitted, 0 or undefined precision", () => {
      expect(ceil(4.1)).to.equal(5);
      expect(ceil(4.1, 0)).to.equal(5);
      expect(ceil(4.1, undefined)).to.equal(5);
    });

    it("should return a whole number unchanged (smallest integer >= the number)", () => {
      expect(ceil(4)).to.equal(4);
      expect(ceil(0)).to.equal(0);
    });

    it("should round up only when there is a remainder", () => {
      expect(ceil(12.341, 2)).to.equal(12.35);
      expect(ceil(12.34, 2)).to.equal(12.34);
    });

    it("should leave a price with fewer decimals unchanged", () => {
      expect(ceil(4.9, 2)).to.equal(4.9);
      expect(ceil(12.5, 2)).to.equal(12.5);
      expect(ceil(4, 2)).to.equal(4);
    });

    it("should round to one and three decimals", () => {
      expect(ceil(4.21, 1)).to.equal(4.3);
      expect(ceil(4.0001, 3)).to.equal(4.001);
    });

    it("should handle 1.005, a classic floating-point edge case", () => {
      expect(ceil(1.005, 2)).to.equal(1.01);
    });

    it("should round a tiny value up to the smallest unit", () => {
      expect(ceil(1e-7, 2)).to.equal(0.01);
    });

    it("should round up floating-point noise in a sum (0.1 + 0.2 is slightly over 0.3)", () => {
      expect(ceil(0.1 + 0.2, 2)).to.equal(0.31);
    });

    it("should round up to tens and thousands", () => {
      expect(ceil(6041, -1)).to.equal(6050);
      expect(ceil(6040, -3)).to.equal(7000);
    });

    it("should leave an exact multiple unchanged", () => {
      expect(ceil(6040, -1)).to.equal(6040);
    });

    it("should round a number smaller than the unit up to one unit", () => {
      expect(ceil(5, -1)).to.equal(10);
    });

    it("should round -4.1 up to -4", () => {
      expect(ceil(-4.1)).to.equal(-4);
    });

    it("should round negative numbers up with a precision", () => {
      expect(ceil(-4.006, 2)).to.equal(-4);
      expect(ceil(-6140, -2)).to.equal(-6100);
    });

    it("should return a value of type number", () => {
      [ceil(4.006), ceil(6.004, 2), ceil(6040, -2)].forEach((result) => {
        expect(typeof result).to.equal("number");
      });
    });

    it("should treat a null precision like the default", () => {
      expect(ceil(4.1, null)).to.equal(5);
    });

    it("should accept a numeric string", () => {
      expect(ceil("4.006", 2)).to.equal(4.01);
    });

    it("should return NaN for text and comma decimals", () => {
      expect(ceil("abc", 2)).to.be.NaN;
      expect(ceil("4,90", 2)).to.be.NaN;
    });

    it("should return NaN for NaN", () => {
      expect(ceil(NaN)).to.be.NaN;
      expect(ceil(NaN, 2)).to.be.NaN;
    });

    it("should return Infinity unchanged without precision", () => {
      expect(ceil(Infinity)).to.equal(Infinity);
      expect(ceil(-Infinity)).to.equal(-Infinity);
    });

    it("should return Infinity unchanged with a precision", () => {
      expect(ceil(Infinity, 2)).to.equal(Infinity);
      expect(ceil(-Infinity, 2)).to.equal(-Infinity);
    });
  });
});
