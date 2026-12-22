// Task: Shift
// Write a type `Shift<T>` that removes the **first element** from a tuple T.

// Requirements:
// - If T is empty, return []
// - Use tuple destructuring with [infer First, ...infer Rest]

// Example Usage:
// type A = Shift<[1, 2, 3]>; // [2, 3]
// type B = Shift<[1]>;       // []
// type C = Shift<[]>;        // []


type Shift<T> = T extends [infer First, ...infer Rest] ? Rest : []; 