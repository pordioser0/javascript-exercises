const removeFromArray = function(arr, elementToRemove) {
  let arrCopy = arr.slice()

  if (Array.isArray(elementToRemove)) {
    let elementToRemoveArrCopy = elementToRemove.slice();

    for (let element of elementToRemoveArrCopy) {
      arrCopy.map((item, index) => {
        if (item === element) {
          arrCopy.splice(index, 1)
        }
        console.log(arrCopy);
      });
    };
  } else {
    
  }

};

// let practiceArr = [1, 2, 3, 4, 5, 2];
// let elementsToRemoveArr = [2, 4]
// removeFromArray((practiceArr), elementsToRemoveArr);

//   arrCopy.map((item, index) => {
//     if (item === elementToRemove) {
//       arrCopy.splice(index, 1)
//     }
//     console.log(arrCopy);
//   });

// Do not edit below this line
module.exports = removeFromArray;
