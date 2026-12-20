const sumAll = function(intOne, intTwo) {
let result = 0;

  if (!Number.isInteger(intOne) || !Number.isInteger(intTwo)) {
    return "ERROR";
  } else {
    let arrOfInt = [intOne, intTwo];

    let tempSum = arrOfInt.reduce((total, item, index) => {
      arrOfInt.splice((index + 1), 0, (item + 1));
      return (total + item);
    }, 0);
    let sum = arrOfInt.reduce((sum, current) => sum + current, 0);
    result = sum;
  }
  console.log(result);
  return result;
};

sumAll(2, 4);













// Do not edit below this line
module.exports = sumAll;
