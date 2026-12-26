const assert = require("node:assert");
const { describe, it } = require("node:test");

const { takeWhile } = require("../10_take_while.js");

describe("takeWhile", () => {
  it("should return firts two even numbers", () => {
    assert.deepStrictEqual(
      takeWhile([2, 4, 1, 6], (n) => n % 2 === 0),
      [2, 4],
    );
  });

  it("should return initial numbers that are less than 2", () => {
    assert.deepStrictEqual(
      takeWhile([1, 2, 3], (n) => n < 2),
      [1],
    );
  });

  it("should return should return nothing if first element does not match the predicte", () => {
    assert.deepStrictEqual(
      takeWhile([4, 1, 2], (n) => n % 2 !== 0),
      [],
    );
  });

  it("should return same array when the predicate satisfied all element", () => {
    assert.deepStrictEqual(
      takeWhile([1, 3], (n) => n),
      [1, 3],
    );
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(
      takeWhile([], (n) => n),
      [],
    );
  });
});
