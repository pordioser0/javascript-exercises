const reverseString = function(str) {
  let strTurnedArray = str.split("")
    .reverse()
    .join("");
    
    return strTurnedArray
};

// Do not edit below this line
module.exports = reverseString;
