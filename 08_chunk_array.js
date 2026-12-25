const chunk = (item, size) => {
  const listOfItems = [...item];
  if (size === 0) return listOfItems;

  const chunkedItems = [];
  for (let i = 0; i < Math.ceil(item.length / size); i++) {
    chunkedItems.push(listOfItems.splice(0, size));
  }
  return chunkedItems;
};

module.exports = { chunk };
