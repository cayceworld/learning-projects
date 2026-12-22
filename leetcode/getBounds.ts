// Task: First and Last
// Write a function `getBounds` that:
// - Takes an array as input
// - Returns a pair: first and last item of that array
// - Use generics to handle any input type
// - Keep type safety

// Example Usage:
const result = getBounds(["a", "b", "c"]);
console.log(result); // ["a", "c"]


function getBounds <T extends any[]> (array: T):[T[0], T[number]]{
    return [array[0], array[array.length -1]];
}; 