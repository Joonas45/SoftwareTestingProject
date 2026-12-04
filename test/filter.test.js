import { expect } from "chai";
import filter from "../src/filter.js";

describe("filter", () => {
  it("should return only the active user", () => {
    const users = [
      { user: "barney", active: true },
      { user: "fred", active: false },
    ];
    expect(filter(users, ({ active }) => active)).to.deep.equal([
      { user: "barney", active: true },
    ]);
  });

  it("should keep the numbers that match", () => {
    expect(filter([1, 2, 3, 4], (n) => n > 2)).to.deep.equal([3, 4]);
  });

  it("should return all elements when every element matches", () => {
    expect(filter([1, 2, 3], () => true)).to.deep.equal([1, 2, 3]);
  });

  it("should keep falsy elements when the predicate is truthy for them", () => {
    expect(filter([0, null, "", false], () => true)).to.deep.equal([0, null, "", false]);
  });

  it("should treat truthy and falsy predicate results as true and false", () => {
    expect(filter([1, 2, 3, 4], (n) => n % 2)).to.deep.equal([1, 3]);
    expect(filter(["a", "b"], (s) => (s === "a" ? "yes" : ""))).to.deep.equal(["a"]);
  });

  it("should return [] when no element matches", () => {
    expect(filter([1, 2, 3], (n) => n > 5)).to.deep.equal([]);
  });

  it("should return [] for an empty array", () => {
    expect(filter([], () => true)).to.deep.equal([]);
  });

  it("should call the predicate with value, index and array", () => {
    const input = ["a", "b"];
    const calls = [];
    filter(input, (value, index, array) => {
      calls.push([value, index, array]);
      return true;
    });
    expect(calls).to.deep.equal([
      ["a", 0, input],
      ["b", 1, input],
    ]);
  });

  it("should call the predicate once per element", () => {
    let count = 0;
    filter([1, 2, 3, 4], () => {
      count++;
      return false;
    });
    expect(count).to.equal(4);
  });

  it("should return a new array, not the input", () => {
    const input = [1, 2, 3];
    expect(filter(input, () => true)).to.not.equal(input);
  });

  const products = [
    { id: 1, name: "Rye bread", price: 3.5, category: "Bakery" },
    { id: 2, name: "Blueberry jam", price: 4.9, category: "Preserves" },
    { id: 3, name: "Mämmi", price: 6.2, category: "Seasonal" },
  ];

  it("should remove one item from the cart by id", () => {
    expect(filter(products, (p) => p.id !== 2).map((p) => p.id)).to.deep.equal([1, 3]);
  });

  it("should leave an empty cart after removing the only item", () => {
    expect(filter([products[0]], (p) => p.id !== 1)).to.deep.equal([]);
  });

  it("should filter products by a price range", () => {
    const inRange = filter(products, (p) => p.price >= 4 && p.price <= 6.5);
    expect(inRange.map((p) => p.id)).to.deep.equal([2, 3]);
  });

  it("should filter products by category", () => {
    expect(filter(products, (p) => p.category === "Seasonal")).to.deep.equal([products[2]]);
  });

  it("should return [] when a filter combination matches nothing", () => {
    expect(filter(products, (p) => p.category === "Bakery" && p.price > 10)).to.deep.equal([]);
  });

  it("should keep the original order of the elements", () => {
    expect(filter([5, 1, 4, 2], (n) => n > 1)).to.deep.equal([5, 4, 2]);
  });

  it("should return [] for null and undefined", () => {
    expect(filter(null, () => true)).to.deep.equal([]);
    expect(filter(undefined, () => true)).to.deep.equal([]);
  });

  it("should not change the input array", () => {
    const input = [1, 2, 3, 4];
    filter(input, (n) => n > 2);
    expect(input).to.deep.equal([1, 2, 3, 4]);
  });
});
