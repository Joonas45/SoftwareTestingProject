import { expect } from "chai";
import chunk from "../src/chunk.js";

describe("chunk", () => {
  it("should split ['a', 'b', 'c', 'd'] into groups of 2", () => {
    expect(chunk(["a", "b", "c", "d"], 2)).to.deep.equal([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("should put the remaining elements in the final chunk", () => {
    expect(chunk(["a", "b", "c", "d"], 3)).to.deep.equal([["a", "b", "c"], ["d"]]);
  });

  it("should use a size of 1 by default", () => {
    expect(chunk([1, 2, 3])).to.deep.equal([[1], [2], [3]]);
  });

  it("should return one chunk when size equals the array length", () => {
    expect(chunk([1, 2, 3], 3)).to.deep.equal([[1, 2, 3]]);
  });

  it("should return one chunk of the remaining elements when size is larger than the array", () => {
    expect(chunk([1, 2, 3], 10)).to.deep.equal([[1, 2, 3]]);
  });

  it("should keep falsy values as elements of the chunks", () => {
    expect(chunk([0, null, undefined, "", false], 2)).to.deep.equal([
      [0, null],
      [undefined, ""],
      [false],
    ]);
  });

  it("should return [] for an empty array (no elements, no groups)", () => {
    expect(chunk([], 2)).to.deep.equal([]);
  });

  const products = (count) => Array.from({ length: count }, (_, i) => ({ id: i + 1 }));

  it("should give 2 pages for 40 products with 20 per page", () => {
    const pages = chunk(products(40), 20);
    expect(pages).to.have.lengthOf(2);
    expect(pages[1]).to.deep.equal(products(40).slice(20));
  });

  it("should give 3 pages for 41 products, the last with one product", () => {
    const pages = chunk(products(41), 20);
    expect(pages).to.have.lengthOf(3);
    expect(pages[2]).to.deep.equal([{ id: 41 }]);
  });

  it("should give 10 full pages for 200 products", () => {
    const pages = chunk(products(200), 20);
    expect(pages).to.have.lengthOf(10);
    expect(pages[9]).to.deep.equal(products(200).slice(180));
  });

  it("should give 11 pages for 201 products, the last with one product", () => {
    const pages = chunk(products(201), 20);
    expect(pages).to.have.lengthOf(11);
    expect(pages[10]).to.deep.equal([{ id: 201 }]);
  });

  it("should keep every product exactly once and in order", () => {
    const list = products(45);
    expect(chunk(list, 20).flat()).to.deep.equal(list);
  });

  it("should split a large category of 10 000 products into 500 full pages", () => {
    const list = products(10000);
    const pages = chunk(list, 20);
    expect(pages).to.have.lengthOf(500);
    for (let i = 0; i < pages.length; i++) {
      expect(pages[i]).to.deep.equal(list.slice(i * 20, (i + 1) * 20));
    }
  });

  it("should return [] for null and undefined", () => {
    expect(chunk(null, 2)).to.deep.equal([]);
    expect(chunk(undefined, 2)).to.deep.equal([]);
  });

  it("should return [] for a size of 0 or a negative size", () => {
    expect(chunk([1, 2, 3], 0)).to.deep.equal([]);
    expect(chunk([1, 2, 3], -2)).to.deep.equal([]);
  });

  it("should return [] for a size of NaN", () => {
    expect(chunk([1, 2, 3], NaN)).to.deep.equal([]);
  });

  it("should drop the decimals of a decimal size", () => {
    expect(chunk([1, 2, 3, 4, 5], 2.7)).to.deep.equal([[1, 2], [3, 4], [5]]);
  });

  it("should accept a numeric string as size", () => {
    expect(chunk([1, 2, 3, 4], "2")).to.deep.equal([
      [1, 2],
      [3, 4],
    ]);
  });

  it("should not change the input array", () => {
    const input = [1, 2, 3, 4, 5];
    chunk(input, 2);
    expect(input).to.deep.equal([1, 2, 3, 4, 5]);
  });

  it("should return chunks that are new arrays", () => {
    const input = [1, 2, 3];
    const result = chunk(input, 3);
    expect(result[0]).to.not.equal(input);
  });
});
