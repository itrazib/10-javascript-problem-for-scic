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