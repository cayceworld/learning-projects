// Task: Safe Head
// Write a function `safeHead` that:
// - Takes an array of type T (your choice: element or whole array)
// - If array is empty, return `undefined`
// - Otherwise return the first item
// - The return type must be: T[0] | undefined

// Example Usage:
const result = safeHead([99, 42, 7]);
console.log(result); // 99

const empty = safeHead([]);
console.log(empty); // undefined


function safeHead <T extends any[]>(array: T): T[0]|undefined {
    if(array.length !== 0 ) return array[0];
    else return undefined; 
};