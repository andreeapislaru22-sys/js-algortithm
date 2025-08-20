
const arr = [4, 134, 31, 2323, 6,1000, 34000, 8, 24, 57, 100];

const swap = (x, y, array) => {
    const buffer = array[x];

    array[x] = arr[y];
    array[y] = buffer;
}

const bubbleSort = (arr) => {
    for(let i = 0; i < arr.length; i++){
        for(let j = 0; j < arr.length - i; j++) {
            if(arr[j] > arr[j+1]) {
                swap(j, j+1, arr);
            }
        }
    }

    return arr;
}

const sortedArr = bubbleSort(arr);
console.log('sortedArr :>> ', sortedArr);