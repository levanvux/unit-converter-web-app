const weightIndexes = {
  milligram: 1,
  gram: 1000,
  kilogram: 1000000,
  ounce: 28349.5231,
  pound: 453592.37,
};

export function convertWeight(value, from, to) {
  return (value * weightIndexes[from]) / weightIndexes[to];
}
