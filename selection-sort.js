const arr = [4, 134, 31, 2323, 6,1000, 34000, 8, 1, 24, 57, 100];

const swap = (x, y, array) => {
    const buffer = array[x];

    array[x] = arr[y];
    array[y] = buffer;
}

const selectionSort = (arr) => {
    for(let i = 0; i < arr.length - 1; i++){
        let min = i;

        for(let j = i + 1; j < arr.length; j++) {
            if(arr[j] < arr[min]){
                min = j;
            }
        }

        swap(i, min, arr);
    }

    return arr;
}

const sortedArr = selectionSort(arr);
console.log('sortedArr :>> ', sortedArr);