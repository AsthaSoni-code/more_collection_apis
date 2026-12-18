const assert = require("node:assert");
const { describe, it } = require("node:test");

const { orderBy } = require("../02_sort_array.js");

describe("orderBy", () => {
  it("should return descending order", () => {
    assert.deepStrictEqual(
      orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"),
      ["elephant", "ant", "cat"],
    );
  });

  it("should return ascending order", () => {
    assert.deepStrictEqual(
      orderBy(["ant", "elephant", "cats", ""], (word) => word.length, "asc"),
      ["", "ant", "cats", "elephant"],
    );
  });

  it("should return same array in case of single element", () => {
    assert.deepStrictEqual(
      orderBy(["cats"], (word) => word.length, "desc"),
      ["cats"],
    );
  });

  it("should return descending order", () => {
    assert.deepStrictEqual(
      orderBy(["hello", "hi"], (word) => word.length, "desc"),
      ["hello", "hi"],
    );
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(
      orderBy([], (word) => word.length, "desc"),
      [],
    );
  });
});
