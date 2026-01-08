/*Problem 1: Reverse a String
Write a function that takes a string and returns it reversed.

Example:

Input: "hello"
Output: "olleh" */


function reverseString(str) {
    // split [ 'h', 'e', 'l', 'l', 'o' ]
    return str.split('').reverse().join('');
}
console.log(reverseString("hello")); // Output: "olleh"


