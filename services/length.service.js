const lengthIndexes = {
  millimeter: 1,
  centimeter: 10,
  meter: 1000,
  kilometer: 1000000,
  inch: 25.4,
  foot: 304.8,
  yard: 914.4,
  mile: 1609344,
};

export function convertLength(value, from, to) {
  return (value * lengthIndexes[from]) / lengthIndexes[to];
}
