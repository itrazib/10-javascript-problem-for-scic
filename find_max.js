/*Problem 4: Find the Maximum Number
Write a function that takes an array of numbers and returns the largest number.

Example:

Input: [5, 1, 9, 3]
Output: 9*/

function find_Max(arr) {
    let max = arr[0];
    // using for loop
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(find_Max([3, 5, 7, 2, 8])); // Output: 8