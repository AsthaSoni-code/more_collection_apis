const assert = require("node:assert");
const { describe, it } = require("node:test");

const { pick } = require("../07_pick_object.js");

describe("pick", () => {
  it("should return only name and score not city", () => {
    assert.deepStrictEqual(
      pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]),
      { name: "Asha", score: 0 },
    );
  });

  it("should return nothing in case of empty object", () => {
    assert.deepStrictEqual(
      pick({ name: "Asha", score: 0, team: "Blue" }, []),
      {},
    );
  });

  it("should return empty object when the key name is not in object", () => {
    assert.deepStrictEqual(
      pick({ name: "Asha", score: 0, team: "Blue" }, ["city"]),
      {},
    );
  });

  it("should return name ", () => {
    assert.deepStrictEqual(
      pick({ name: "Asha", score: 0, team: "Blue" }, ["name"]),
      { name: "Asha" },
    );
  });

  it("should return empty object in case of empty object", () => {
    assert.deepStrictEqual(pick({}, []), {});
  });
});
