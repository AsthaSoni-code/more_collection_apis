const assert = require("node:assert");
const { describe, it } = require("node:test");

const { distinct } = require("../12_distinct.js");

describe("distinct", () => {
  it("should return four distinct elements", () => {
    assert.deepStrictEqual(distinct([2, 4, 1, 2, 6, 4]), [2, 4, 1, 6]);
  });

  it("should return one element if the same element repeats", () => {
    assert.deepStrictEqual(distinct([2, 2, 2, 2]), [2]);
  });

  it("should return same array when no element repeats", () => {
    assert.deepStrictEqual(distinct([1, 3]), [1, 3]);
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(
      distinct([], (n) => n),
      [],
    );
  });
});
