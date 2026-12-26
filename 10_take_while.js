const takeWhile = function (items, predicate) {
  // const result = [];
  // for (const item of items) {
  //   if (!predicate(item)) return result;
  //   result.push(item);
  // }

  let isAcceptable = true;
  const result = items.reduce((acc, n) => {
    if (!predicate(n)) {
      isAcceptable = false;
    }
    if (isAcceptable) {
      acc.push(n);
    }
    return acc;
  }, []);

  return result;
};

module.exports = { takeWhile };
