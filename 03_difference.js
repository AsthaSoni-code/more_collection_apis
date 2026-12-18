const difference = (items, excludedItems) => {
  const remaining = [...items];

  const result = excludedItems.map((item) => {
    if (remaining.includes(item)) {
      remaining.splice(remaining.indexOf(item), 1);
    }
  });

  return remaining;
};

module.exports = { difference };
