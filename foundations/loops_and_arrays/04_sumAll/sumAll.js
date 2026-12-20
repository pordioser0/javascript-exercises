const sumAll = function(intOne, intTwo) {
  let result = 0;

  if (!Number.isInteger(intOne) || !Number.isInteger(intTwo)) {
    return "ERROR";
  } else {
    let index = 1;
    let arrOfInt = [intOne, intTwo];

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

sumAll(2, 4);

// Do not edit below this line
module.exports = sumAll;
