// Task: GetLast
// Write a type `GetLast<T>` that extracts the **last element type** from a tuple.

// Requirements:
// - Use `infer`
// - If T is an empty tuple, return never


type GetLast<T> = T extends [...infer Rest, infer Last] ? Last : never; 


type A = GetLast<[1, 2, 3]>; // 3
type B = GetLast<['a', 'b']>;    // 'b'
type C = GetLast<[]>;            // never


const A: A = 3; 
