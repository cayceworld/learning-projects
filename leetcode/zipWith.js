// Task: ZipWith
// Given two arrays `a` and `b` and a function `fn`, return a new array
// where each element is the result of calling `fn(a[i], b[i])`.

// If one array is longer, ignore extra elements.

// Example:
console.log(zipWith([1, 2, 3], [2, 3, 4, 9, 8 , 6], (a, b) => a + b)); // [3, 5, 7]
// console.log(zipWith([1, 2, 3], [4], (a, b) => a * b));   // [4]


function zipWith (...args){

    const fn = args[args.length -1]; 
    const arrays = args.slice(0, -1);     
    const result = []; 

    
    let shortestArrLength = Math.min(...arrays.map((array) => array.length)); 
    
    
    for( let i = 0; i < shortestArrLength; i++){
       const oneIterationFnArgsArr = []; 
        
        arrays.forEach((array) => {
            oneIterationFnArgsArr.push(array[i]); 
        })
        
        const returnValue = fn(...oneIterationFnArgsArr); 
        result.push(returnValue); 
    }
    return result; 
} 