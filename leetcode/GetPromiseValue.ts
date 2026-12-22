// Task: GetPromiseValue
// Write a type `GetPromiseValue<T>` that extracts the value type from a Promise.

// Requirements:
// - Use `infer`
// - If T is a Promise<U>, return U
// - Otherwise, return never


type GetPromiseValue<T> = T extends Promise<infer U> ? U : never; 


// Example Usage:
type A = GetPromiseValue<Promise<string>>;  // string
type B = GetPromiseValue<Promise<number>>;  // number
type C = GetPromiseValue<string>;           // never


const A: A = 'string'; 