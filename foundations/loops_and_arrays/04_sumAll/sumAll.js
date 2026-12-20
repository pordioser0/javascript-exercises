const sumAll = function (integerA, integerB) {
  let result = 0;

  if (!Number.isInteger(integerA)
    || !Number.isInteger(integerB)
    || integerA <= 0
    || integerB <= 0) {
    return "ERROR"
  } else {
    let arrayOfIntegers = [integerA, integerB].sort((a, b) => a - b);
    let startElement = Math.min(...arrayOfIntegers);
    let endElement = Number(arrayOfIntegers.splice(1));
    let acc = 0;

    for (let i = startElement; i < endElement; i++) {
      arrayOfIntegers.push(arrayOfIntegers[acc] + 1);
      acc++
    }

    const sumOfIntegers = arrayOfIntegers.reduce((sum, item) => sum + item, 0);
    result = sumOfIntegers;
  }
  console.log(result);
  return result;
};

sumAll(2, 4)

// Do not edit below this line
module.exports = sumAll;
