// Task: GetElementType
// Write a type `GetElementType<T>` that extracts the element type of an array.

// Requirements:
// - If T is an array (e.g., number[]), return the type of its elements
// - If T is not an array, return never


type GetElementType<T> = T extends (infer U)[] ? (U extends number ? U : never) : never; 


// Example Usage:
type A = GetElementType<string[]>;   // string
type B = GetElementType<number[]>;   // number
type C = GetElementType<string>;     // never
