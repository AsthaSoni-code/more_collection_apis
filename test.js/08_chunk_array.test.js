const assert = require("node:assert");
const { describe, it } = require("node:test");

const { chunk } = require("../08_chunk_array.js");

describe("chunk", () => {
  it("should return chunks of two when size is 2", () => {
    assert.deepStrictEqual(chunk([1, 3, 2, 4, 5], 2), [[1, 3], [2, 4], [5]]);
  });

  it("should return chunks of three when size is 3", () => {
    assert.deepStrictEqual(chunk([1, 3, 2, 4, 5, 6], 3), [
      [1, 3, 2],
      [4, 5, 6],
    ]);
  });

  it("should return same array when the number of chunk is 0", () => {
    assert.deepStrictEqual(chunk([1, 2], 0), [1, 2]);
  });

  it("should return same array when number of chunk is equal to array length", () => {
    assert.deepStrictEqual(chunk([1, 3], 2), [[1, 3]]);
  });

  it("should return empty array in case of empty array", () => {
    assert.deepStrictEqual(chunk([], []), []);
  });
});
