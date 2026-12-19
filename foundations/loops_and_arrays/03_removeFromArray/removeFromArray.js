const removeFromArray = function(arr, ...elementToRemove) {
  let arrCopy = arr.slice();
  let elementToRemoveArrCopy = elementToRemove.slice();

  for (let element of elementToRemoveArrCopy) {
    arrCopy.map((item, index) => {
      if (item === element) {
        arrCopy.splice(index, 1)
      }
      console.log(arrCopy);
    });
  };

};

let practiceArr = [1, 2, 3, 4, 5, 2];
removeFromArray((practiceArr), 2, 4);

//   arrCopy.map((item, index) => {
//     if (item === elementToRemove) {
//       arrCopy.splice(index, 1)
//     }
//     console.log(arrCopy);
//   });

// Do not edit below this line
module.exports = removeFromArray;
