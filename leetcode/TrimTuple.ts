// Task: TrimTuple
// Write a type `TrimTuple<T>` that removes the **first and last** elements from a tuple T.

// Requirements:
// - Use your existing `Shift<T>` and `Pop<T>` logic
// - If T has fewer than 2 elements, return []

// Example Usage:
// type A = TrimTuple<[1, 2, 3]>;       // [2]
// type B = TrimTuple<[1, 2, 3, 4]>;    // [2, 3]
// type C = TrimTuple<[1]>;            // []
// type D = TrimTuple<[]>;             // []

type Shift<T> = T extends [infer First, ...infer Rest] ? Rest : []; 
type Pop<T> = T extends [...infer Rest, Last] ? Rest : []; 

type TrimTuple<T> = Pop<Shift<T>>;