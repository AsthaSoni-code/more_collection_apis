const assert = require("node:assert");
const { describe, it } = require("node:test");

const { drop, take } = require("../05_drop_item.js");

describe("drop", () => {
  it("should return vlaues after droping 3 values", () => {
    assert.deepStrictEqual(drop([1, 3, 2, 4, 5], 3), [2, 4, 5]);
  });

  it("should return empty array when count is 0", () => {
    assert.deepStrictEqual(drop([1, 2], 0), []);
  });

  it("should return same array when count is one", () => {
    assert.deepStrictEqual(drop([1], 1), [1]);
  });

  it("should return same array when count is array length", () => {
    assert.deepStrictEqual(drop([1, 1, 3, 1, 2], 5), [1, 1, 3, 1, 2]);
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(drop([], 3), []);
  });
});

describe("take", () => {
  it("should return vlaues after takeing 3 values", () => {
    assert.deepStrictEqual(take([1, 3, 2, 4, 5], 3), [1, 3, 2]);
  });

  it("should return empty array when count is 0", () => {
    assert.deepStrictEqual(take([1, 2], 0), []);
  });

  it("should return same array when count is 1", () => {
    assert.deepStrictEqual(take([1], 1), [1]);
  });

  it("should return same array when count is array length  ", () => {
    assert.deepStrictEqual(take([1, 1, 3, 1, 2], 5), [1, 1, 3, 1, 2]);
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(take([], 3), []);
  });
});
