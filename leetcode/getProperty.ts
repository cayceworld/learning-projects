// Task: Get Property
// Write a function `getProperty` that:
// - Accepts an object of type T
// - Accepts a key of that object as second arg (key: K)
// - Returns the value at that key
// - Use `extends keyof T` to constrain K

// Example Usage:
const user = { name: "Alice", age: 30 };
const myName = getProperty(user, "name"); // "Alice", type: string
console.log(myName)


function getProperty <T, K extends keyof T> (obj: T, key: K): T[K] {
    return obj[key]; 
};