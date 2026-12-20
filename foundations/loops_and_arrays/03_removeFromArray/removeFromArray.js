const removeFromArray = function(arr, ...elementsToRemove) {
  
  for (let element of elementsToRemove) {

    while (arr.includes(element)) {
      let index = arr.indexOf(element, 0);

      arr.splice(index, 1);
      console.log(arr);
    }

  };
  return arr;
};

removeFromArray([1, 2, 4, 2, 3, 2], 2, 4);

// Do not edit below this line
module.exports = removeFromArray;



//   for (let element of elementsToRemove) {
//     arr.map((item, index) => {
//       if (item === element) {
//         arr.splice(index, 1);
//       }
//       console.log(arr)
//     });
//   };
//   return arr;
// };

