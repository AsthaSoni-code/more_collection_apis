const dropWhile = function (items, predicate) {
  let isAcceptable = true;
  const result = items.reduce((acc, n) => {
    if (!predicate(n)) {
      isAcceptable = false;
    }
    if (!isAcceptable) {
      acc.push(n);
    }
    return acc;
  }, []);

  return result;
};

module.exports = { dropWhile };
