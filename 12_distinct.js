const distinct = function (items) {
  const result = items.reduce((acc, n) => {
    if (!acc.includes(n)) {
      acc.push(n);
    }
    return acc;
  }, []);

  return result;
};

module.exports = { distinct };
