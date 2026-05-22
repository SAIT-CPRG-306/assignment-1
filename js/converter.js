// Unit conversion logic for CPRG-306 Assignment 1.
//
// Each entry maps a "from-to" unit pair to an arrow function that converts a
// single numeric value.
const conversions = {
  "lb-kg": (v) => v * 0.45359237,
  "kg-lb": (v) => v / 0.45359237,
  "mi-km": (v) => v * 1.609344,
  "km-mi": (v) => v / 1.609344,
  "c-f": (v) => v * 9 / 5 + 32,
  "f-c": (v) => (v - 32) * 5 / 9,
};

// Higher-order function: takes the unit to convert FROM and the unit to
// convert TO, and returns a conversion function written in arrow notation.
//
// The returned function accepts either a single number or an array of
// numbers, and returns the converted value or array of converted values.
function createConverter(fromUnit, toUnit) {
  const convert = conversions[`${fromUnit}-${toUnit}`];

  if (!convert) {
    throw new Error(`Unsupported conversion: ${fromUnit} → ${toUnit}`);
  }

  return (value) =>
    Array.isArray(value) ? value.map(convert) : convert(value);
}
