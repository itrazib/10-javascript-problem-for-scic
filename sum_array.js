function sum_array(arr){
    let sum = 0;
    for(let num of arr){
        sum+=num;
    }
    return sum;
}

console.log(sum_array([1,2,3,4]));