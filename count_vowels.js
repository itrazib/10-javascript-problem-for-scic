/*Problem 2: Count Vowels in a String
Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

Example:

Input: "programming"
Output: 3*/

function countVowels(str) {
    return str
    .toLowerCase()
    .split('')
    .filter(char => "aeiou".includes(char))
    .length;
}

console.log(countVowels("Programming")); // Output: 3