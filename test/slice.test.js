import { expect } from "chai";
import slice from "../src/slice.js";

describe("slice", () => {
  const array = [1, 2, 3, 4];

  it("should slice [1, 2, 3, 4] from index 2 to [3, 4]", () => {
    expect(slice(array, 2)).to.deep.equal([3, 4]);
  });

  it("should not include the element at end", () => {
    expect(slice(array, 1, 3)).to.deep.equal([2, 3]);
  });

  it("should return a full copy when start and end are omitted", () => {
    expect(slice(array)).to.deep.equal([1, 2, 3, 4]);
  });

  it("should use 0 as start when start is undefined", () => {
    expect(slice(array, undefined, 2)).to.deep.equal([1, 2]);
  });

  it("should return [] when start equals end", () => {
    expect(slice(array, 2, 2)).to.deep.equal([]);
  });

  it("should return [] when start is after end", () => {
    expect(slice(array, 3, 1)).to.deep.equal([]);
  });

  it("should return [] for an empty array", () => {
    expect(slice([], 0, 2)).to.deep.equal([]);
  });

  it("should count a negative start from the end", () => {
    expect(slice(array, -2)).to.deep.equal([3, 4]);
  });

  it("should count a negative end from the end", () => {
    expect(slice(array, 0, -1)).to.deep.equal([1, 2, 3]);
    expect(slice(array, -3, -1)).to.deep.equal([2, 3]);
  });

  it("should return [] when start is at or past the length", () => {
    expect(slice(array, 4)).to.deep.equal([]);
    expect(slice(array, 10)).to.deep.equal([]);
  });

  it("should stop at the last element when end is past the length", () => {
    expect(slice(array, 2, 10)).to.deep.equal([3, 4]);
  });

  const results = Array.from({ length: 45 }, (_, i) => i + 1);
  const page = (n, size) => slice(results, (n - 1) * size, n * size);

  it("should return a full first page", () => {
    expect(page(1, 20)).to.deep.equal(results.slice(0, 20));
  });

  it("should return only the remaining results on the last page", () => {
    expect(page(3, 20)).to.deep.equal([41, 42, 43, 44, 45]);
  });

  it("should return [] for a page past the last one", () => {
    expect(page(4, 20)).to.deep.equal([]);
  });

  it("should return a new array, not the input", () => {
    expect(slice(array)).to.not.equal(array);
  });

  it("should return a dense array for a sparse input", () => {
    const result = slice([1, , 3]);
    expect(result).to.have.lengthOf(3);
    expect(1 in result).to.equal(true);
  });

  it("should treat a null start as 0", () => {
    expect(slice(array, null, 2)).to.deep.equal([1, 2]);
  });

  it("should start from 0 when a negative start is beyond the length", () => {
    expect(slice(array, -10)).to.deep.equal([1, 2, 3, 4]);
  });

  it("should return [] when a negative end is beyond the length", () => {
    expect(slice(array, 0, -10)).to.deep.equal([]);
  });

  it("should return [] for null and undefined", () => {
    expect(slice(null)).to.deep.equal([]);
    expect(slice(undefined, 1)).to.deep.equal([]);
  });

  it("should not change the input array", () => {
    const input = [1, 2, 3, 4];
    slice(input, 1, 3);
    expect(input).to.deep.equal([1, 2, 3, 4]);
  });
});
