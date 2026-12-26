const assert = require("node:assert");
const { describe, it } = require("node:test");

const { dropWhile } = require("../11_drop_while.js");

describe("dropWhile", () => {
  it("should return firts two even numbers", () => {
    assert.deepStrictEqual(
      dropWhile([2, 4, 1, 6], (n) => n % 2 === 0),
      [1, 6],
    );
  });

  it("should return initial numbers that are less than 2", () => {
    assert.deepStrictEqual(
      dropWhile([1, 2, 3], (n) => n < 2),
      [2, 3],
    );
  });

  it("should return should return nothing if first element does not match the predicte", () => {
    assert.deepStrictEqual(
      dropWhile([4, 1, 2], (n) => n % 2 !== 0),
      [4, 1, 2],
    );
  });

  it("should return same array when the predicate satisfied all element", () => {
    assert.deepStrictEqual(
      dropWhile([1, 3], (n) => n),
      [],
    );
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(
      dropWhile([], (n) => n),
      [],
    );
  });
});
