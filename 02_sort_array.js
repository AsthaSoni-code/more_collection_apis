const orderBy = (items, selectValue, direction) => {
  if (direction === "asc") {
    for (let i = 0; i < items.length; i++) {
      if (
        direction === "asc" &&
        selectValue(items[i]) > selectValue(items[i + 1])
      ) {
        return ([items[i], items[i + 1]] = [items[i + 1], items[i]]);
      }
      if (
        direction === "desc" &&
        selectValue(items[i]) < selectValue(items[i + 1])
      ) {
        return ([items[i], items[i + 1]] = [items[i + 1], items[i]]);
      }
    }
  }
};
