const pick = (object, keyName) => {
  const getValues = keyName.reduce((acc, element) => {
    if (element in object) {
      acc[element] = object[element];
    }
    return acc;
  }, {});

  console.log(getValues);

  return getValues;
};

// console.log(
//   pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]),
// );

module.exports = { pick };
