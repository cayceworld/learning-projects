// Task: GetArgs
// Write a type `GetArgs<T>` that extracts the full argument list as a tuple

type GetArgs<T> = T extends (...args: infer A) => void ? A : never; 

type A = GetArgs<(a: number, b: string) => void>; // [number, string]


const A: A = [2, 'now']