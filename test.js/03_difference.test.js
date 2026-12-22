const assert = require("node:assert");
const { describe, it } = require("node:test");

const { difference } = require("../03_difference.js");

describe("difference", () => {
  it("should return [1,2,4]", () => {
    assert.deepStrictEqual(difference([1, 3, 2, 4, 5], [3, 5]), [1, 2, 4]);
  });

  it("should return same array when no element is excluded", () => {
    assert.deepStrictEqual(difference([1, 2], []), [1, 2]);
  });

  it("should return empty array when all element is excluded", () => {
    assert.deepStrictEqual(difference([1, 3], [1, 3]), []);
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(difference([], []), []);
  });
});
