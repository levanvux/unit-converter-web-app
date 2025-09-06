function convertToCelsius(value, from) {
  switch (from) {
    case "celsius":
      return value;
    case "fahrenheit":
      return (value - 32) * (5 / 9);
    case "kelvin":
      return value - 273.15;
    default:
      throw new Error(`Unsupported unit: ${from}`);
  }
}

function convertFromCelsius(value, to) {
  switch (to) {
    case "celsius":
      return value;
    case "fahrenheit":
      return value * (9 / 5) + 32;
    case "kelvin":
      return value + 273.15;
    default:
      throw new Error(`Unsupported unit: ${to}`);
  }
}

export function convertTemperature(value, from, to) {
  return convertFromCelsius(convertToCelsius(value, from), to);
}
