function secondLargestNumber(arr) {
    let firstLargest = -Infinity;
    let secondLargest = -Infinity;
    for(let i = 0; i < arr.length; i++) {
        // if arr[i] is greater than firstLargest then update secondLargest and firstLargest
        if(arr[i] > firstLargest) {
            secondLargest = firstLargest;
            firstLargest = arr[i];
        } else if(arr[i] > secondLargest && arr[i] !== firstLargest) {
            // if arr[i] is greater than secondLargest and not equal to firstLargest then update secondLargest
            secondLargest = arr[i];
        }
    }
    return secondLargest;
}
const array = [4, 9, 0, 2, 8 ,7 ,1, 9];
console.log(secondLargestNumber(array));