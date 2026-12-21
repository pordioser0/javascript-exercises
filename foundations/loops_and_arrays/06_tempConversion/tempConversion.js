// Formula: temp °F ≘ (x − 32) * ⁠5/9 °C
const convertToCelsius = function(temp) {
  return (roundToOneDecimal((temp - 32) * 5 / 9));
};

// Formula: temp °C ≘ (x * ⁠9/5⁠ + 32) °F
const convertToFahrenheit = function(temp) {
  return roundToOneDecimal(temp * 9/5 + 32);
};

const roundToOneDecimal = (num) => {
  return parseFloat(num.toFixed(1));
}

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
