import { expect } from "chai";
import toNumber from "../src/toNumber.js";

describe("toNumber", () => {
  it("should convert 3.2 to 3.2", () => {
    expect(toNumber(3.2)).to.equal(3.2);
  });

  it("should convert Number.MIN_VALUE to 5e-324", () => {
    expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324);
  });

  it("should convert Infinity to Infinity", () => {
    expect(toNumber(Infinity)).to.equal(Infinity);
  });

  it("should convert the string '3.2' to 3.2", () => {
    expect(toNumber("3.2")).to.equal(3.2);
  });

  it("should return other numbers unchanged", () => {
    expect(toNumber(0)).to.equal(0);
    expect(toNumber(42)).to.equal(42);
    expect(toNumber(-12.5)).to.equal(-12.5);
    expect(toNumber(-Infinity)).to.equal(-Infinity);
  });

  it("should convert other numeric strings (S2 price, S3 price filter)", () => {
    expect(toNumber("4.90")).to.equal(4.9);
    expect(toNumber("12.34")).to.equal(12.34);
    expect(toNumber("42")).to.equal(42);
    expect(toNumber("-3.5")).to.equal(-3.5);
  });

  it("should always return a value of type number", () => {
    const inputs = [3.2, "3.2", "abc", null, undefined, true, {}, [], Symbol("x")];
    inputs.forEach((input) => {
      expect(typeof toNumber(input)).to.equal("number");
    });
  });

  it("should remove leading and trailing whitespace", () => {
    expect(toNumber("  42  ")).to.equal(42);
    expect(toNumber("\n\t7.5 ")).to.equal(7.5);
  });

  it("should convert binary strings", () => {
    expect(toNumber("0b101")).to.equal(5);
  });

  it("should convert octal strings", () => {
    expect(toNumber("0o17")).to.equal(15);
  });

  it("should return NaN for signed hexadecimal strings", () => {
    expect(toNumber("-0x1A")).to.be.NaN;
    expect(toNumber("+0x1A")).to.be.NaN;
  });

  it("should return NaN for text", () => {
    expect(toNumber("abc")).to.be.NaN;
  });

  it("should return NaN for a number followed by text", () => {
    expect(toNumber("4abc")).to.be.NaN;
    expect(toNumber("12 €")).to.be.NaN;
  });

  it("should return NaN for a comma as decimal separator", () => {
    expect(toNumber("4,90")).to.be.NaN;
  });

  it("should return NaN for a string with two decimal points", () => {
    expect(toNumber("1.2.3")).to.be.NaN;
  });

  it("should convert exponent notation and unsigned hexadecimal", () => {
    expect(toNumber("1e3")).to.equal(1000);
    expect(toNumber("0x1A")).to.equal(26);
  });

  it("should convert an empty or whitespace-only string to 0", () => {
    expect(toNumber("")).to.equal(0);
    expect(toNumber("   ")).to.equal(0);
  });

  it("should return NaN for NaN and keep the sign of -0", () => {
    expect(toNumber(NaN)).to.be.NaN;
    expect(Object.is(toNumber(-0), -0)).to.equal(true);
  });

  it("should convert booleans to 1 and 0", () => {
    expect(toNumber(true)).to.equal(1);
    expect(toNumber(false)).to.equal(0);
  });

  it("should convert null to 0 and undefined to NaN", () => {
    expect(toNumber(null)).to.equal(0);
    expect(toNumber(undefined)).to.be.NaN;
  });

  it("should return NaN for a symbol", () => {
    expect(toNumber(Symbol("price"))).to.be.NaN;
  });

  it("should use the valueOf method of an object", () => {
    expect(toNumber({ valueOf: () => 7 })).to.equal(7);
  });

  it("should convert a Date to its timestamp", () => {
    expect(toNumber(new Date(0))).to.equal(0);
  });

  it("should convert arrays through their string form", () => {
    expect(toNumber([])).to.equal(0);
    expect(toNumber([5])).to.equal(5);
    expect(toNumber([1, 2])).to.be.NaN;
  });

  it("should return NaN for a plain object", () => {
    expect(toNumber({})).to.be.NaN;
  });
});
