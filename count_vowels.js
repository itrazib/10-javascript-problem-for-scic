function countVowels(str) {
    return str
    .toLowerCase()
    .split('')
    .filter(char => "aeiou".includes(char))
    .length;
}

console.log(countVowels("Programming")); // Output: 3