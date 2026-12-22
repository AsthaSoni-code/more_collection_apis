const orderBy = (items, selectValue, direction) => {
  const ascending = (left, right) => selectValue(left) - selectValue(right);
  const descending = (left, right) => selectValue(right) - selectValue(left);

  let action;

  if (direction === "asc") action = ascending;
  if (direction === "desc") action = descending;

  const sorted = items.toSorted(action);
  return sorted;
};

module.exports = { orderBy };
