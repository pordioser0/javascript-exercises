const sumAll = function(argOne, argTwo) {
  let firstInt = 0;
  let lastInt = 0;
  let numOfInt;
  let sum;

  if (!Number.isInteger(argOne) && !Number.isInteger(argTwo)) {
    return "ERROR"
  } else {
    if (argOne > argTwo) {
      firstInt = argTwo;
      lastInt = argOne;
    } else {
      firstInt = argOne;
      lastInt = argTwo;
    }
    numOfInt = lastInt;
    sum = (numOfInt * (firstInt + lastInt)) / 2;
  };
  console.log(sum);
  return sum;
};

sumAll(2, 4)

// Do not edit below this line
module.exports = sumAll;
