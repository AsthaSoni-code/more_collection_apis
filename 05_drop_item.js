const drop = (items, count) => {
  return items.slice(items.length - count);
};

const take = (items, count) => {
  return items.slice(0, count);
};

module.exports = { drop, take };
