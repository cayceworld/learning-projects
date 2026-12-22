// Task: Pop
// Write a type `Pop<T>` that removes the **last element** from a tuple T.

// Requirements:
// - If T is empty, return []
// - Use tuple destructuring with `...infer Rest` and `infer Last`

// Example Usage:
type A = Pop<[1, 2, 3]>;  // [1, 2]
type B = Pop<[1]>;        // []
type C = Pop<[]>;         // []

type Pop<T> = T extends [...infer Rest, infer Last] ? Rest : [];

const A: A = [1,2]; 
const B: B = [];
const C: C = []; 

