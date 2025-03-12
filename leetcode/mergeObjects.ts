// Task: Merge Two Objects
// Write a function `mergeObjects` that:
// - Takes two arguments: objA of type T and objB of type U
// - Returns a new object that combines both
// - The return type should be an intersection: T & U

// Example Usage:
const result = mergeObjects({name: "Alice"}, {age: 30});
console.log(result.name, result.age)


function mergeObjects<T, U> (objA: T, objB: U):T & U {
    return {...objA, ...objB} 
}