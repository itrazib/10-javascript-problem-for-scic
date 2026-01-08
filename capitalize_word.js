function capitalizeWord(str) {
    return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' '); 
}
console.log(capitalizeWord("hello world")); // Output: "Hello World"    