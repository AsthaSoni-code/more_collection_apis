const assert = require("node:assert");
const { describe, it } = require("node:test");

const { partitionBy } = require("../01_split_array.js");

describe("partitionBy", () => {
  it("should return three partition", () => {
    assert.deepStrictEqual(
      partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
      [[1, 3], [2, 4], [5]],
    );
  });

  it("should return five partition groups", () => {
    assert.deepStrictEqual(
      partitionBy([1, 2, 3, 4, 5], (n) => n % 2),
      [[1], [2], [3], [4], [5]],
    );
  });

  it("should return one partition group in case of single element", () => {
    assert.deepStrictEqual(
      partitionBy([1], (n) => n % 2),
      [[1]],
    );
  });

  it("should return one partition group in case of single element", () => {
    assert.deepStrictEqual(
      partitionBy([0], (n) => n % 2),
      [[0]],
    );
  });

  it("should return no group in case of empty array", () => {
    assert.deepStrictEqual(
      partitionBy([], (n) => n % 2),
      [],
    );
  });
});
