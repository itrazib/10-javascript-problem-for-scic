/*Problem 6: Sum of All Numbers in an Array
Write a function that returns the sum of all numbers in an array.

Example:

Input: [1, 2, 3, 4]
Output: 10*/


function sum_array(arr){
    let sum = 0;
    for(let num of arr){
        sum+=num;
    }
    return sum;
}

console.log(sum_array([1,2,3,4]));