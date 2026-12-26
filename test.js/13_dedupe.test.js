const assert = require("node:assert");
const { describe, it } = require("node:test");

const { dedupe } = require("../13_dedupe.js");

describe("dedupe", () => {
  it("should return four dedupe elements", () => {
    assert.deepStrictEqual(dedupe([2, 2, 1, 1, 3, 2]), [2, 1, 3, 2]);
  });

  it("should return one element if the same element repeats", () => {
    assert.deepStrictEqual(dedupe([2, 2, 2, 2]), [2]);
  });

  it("should return same array when no element repeats", () => {
    assert.deepStrictEqual(dedupe([1, 3, 1]), [1, 3, 1]);
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(
      dedupe([], (n) => n),
      [],
    );
  });
});
