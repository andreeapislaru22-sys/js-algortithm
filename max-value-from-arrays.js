
const getMax = (arr) => {
let max = arr [0];
for(let counter = 1; counter < arr. length - 1; counter++) {
if(arr[counter] > max) {
max = arr [counter];
}
}
return max
}
const getMaxsFrom = (...arr) => {
console.log('arr :>> ', arr); 
return arr.map ((val) =>{
    return getMax(val);
}) 
}

const result = getMaxsFrom([1, 100, 451], [2, 356, 141], [10, 456, 0], [12719510]);
console.log('result:>>',result);