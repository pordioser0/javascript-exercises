const sumAll = function(argOne, argTwo) {
  let result = 0;

  if (!Number.isInteger(argOne) || !Number.isInteger(argTwo)) {
    return "ERROR";
  } else if (argOne < 0 || argTwo < 0) {
    return "ERROR";
  } else {
    let index = 1;
    let newArr = [argOne, argTwo].sort((a, b) => a - b);
    let intOne = newArr[0];
    let intTwo = newArr[1];
    let arrOfInt = [newArr[0], newArr[1]];

    console.log(arrOfInt);
    for (let i = intOne; i < intTwo; i++) {
      if (i === (intTwo - 1)) {
        break;
      } else {
        arrOfInt.splice(index, 0, (i + 1));
        console.log(arrOfInt);
        index++;
      }
    }
    const sum = arrOfInt.reduce((sum, current) => sum + current, 0);
    result = sum;
  }
  console.log(result);
  return result;
};

sumAll(2, -4)

// Do not edit below this line
module.exports = sumAll;
