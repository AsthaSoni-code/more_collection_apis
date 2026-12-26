const assert = require("node:assert");
const { describe, it } = require("node:test");

const compact = function (items) {
  return items.filter((item) => !!item);
};

describe("compact", () => {
  it("should return all truthy values", () => {
    assert.deepStrictEqual(compact([0, "0", false, 2, "", null, "hi", []]), [
      "0",
      2,
      "hi",
      [],
    ]);
  });

  it("should return empty array if there is no truthy value", () => {
    assert.deepStrictEqual(compact([0, false, undefined]), []);
  });

  it("should return same array in case of all tuthy values", () => {
    assert.deepStrictEqual(compact(["hi", [], 3]), ["hi", [], 3]);
  });

  it("should return one truthy value when array contains only one truthy value", () => {
    assert.deepStrictEqual(compact([9, NaN]), [9]);
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(compact([], []), []);
  });
});
