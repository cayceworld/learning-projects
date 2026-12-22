// Task: Transform a Generic Array
// Write a function that:

// - Accepts an array of any type using generics
// - Applies a transformation to each element (e.g. wraps it in a string)
// - Returns a new array with the transformed values

// Your goal:
// 1. Use a generic type parameter to accept any array
// 2. Apply transformation logic inside the function
// 3. Ensure the return value is a new array (not modified in-place)
// 4. Call it with strings, numbers, and objects


function convertToString<T>(array: T[]): string[] {
    return array.map((element) => `${JSON.stringify(element)}`)
}

console.log(convertToString([1, 2, 4, 5, 6]))
console.log(convertToString([true, false, true]))
console.log(convertToString([{name: 'Vlad', age: 26}, {name: 'Vladosik', age: 24}]))