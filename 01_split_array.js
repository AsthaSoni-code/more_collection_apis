const partitionBy = (items, selectKey) => {
  const partition = [];
  let part = [];
  if (items.length === 0) return partition;
  let initial = selectKey(items[0]);

  for (const item of items) {
    if (selectKey(item) === initial) {
      part.push(item);
    } else {
      partition.push(part);
      part = [];
      part.push(item);
      initial = selectKey(item);
    }
  }
  partition.push(part);

  return partition;
};

console.log(partitionBy([1, 6, 3, 2, 4, 5, 6, 8], (n) => n % 2));

module.exports = {
  partitionBy,
};
