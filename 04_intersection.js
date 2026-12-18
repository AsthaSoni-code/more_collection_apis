const intersection = (firstItems, secondItems) => {
  const commonElements = [];

  const result = secondItems.map((item) => {
    if (firstItems.includes(item)) {
      commonElements.push(item);
    }
  });

  return commonElements;
};

module.exports = { intersection };

// [1, 2, 3, 1, 1] [ 1,1,2]
