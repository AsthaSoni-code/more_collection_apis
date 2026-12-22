const assert = require("node:assert");
const { describe, it } = require("node:test");

const { intersection } = require("../04_intersection.js");

describe("intersection", () => {
  it("should return [3,5] comman part", () => {
    assert.deepStrictEqual(intersection([1, 3, 2, 4, 5], [3, 7, 5]), [3, 5]);
  });

  it("should return same array when both arrays are same", () => {
    assert.deepStrictEqual(intersection([1, 2], [1, 2]), [1, 2]);
  });

  it("should return empty array when one array is empty", () => {
    assert.deepStrictEqual(intersection([1, 2], []), []);
  });

  it("should return [1,2]", () => {
    assert.deepStrictEqual(intersection([1, 1, 3, 1, 2], [1, 2]), [1, 2]);
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(intersection([], []), []);
  });
});
