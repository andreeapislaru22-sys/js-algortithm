const number = 892;
const getSumfDigits = (number) => {
  return number
    .toString()
    .split("")
    .reduce((sum, digit) => {
      return sum + parseInt(digit);
    }, 0);
};
const getSumOfDigitsHardWay = (number) => {
  let sum = 0;
  while (number > 0) {
    sum += number % 10;
    number = Math.floor(number / 10);
    
  }
  return sum;
};
const result = getSumfDigits(number);
console.log(" result :>> ", result);
const result1 = getSumOfDigitsHardWay(number);
console.log("result :>>", result1);
