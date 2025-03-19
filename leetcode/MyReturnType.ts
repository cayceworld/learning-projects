// Task: MyReturnType
// Recreate the built-in `ReturnType<T>` type


type MyReturnType<T> = T extends (...arg: any[]) => infer ReturnT ? ReturnT : never; 


// Example:
type A = ReturnType<() => string>; // string
type B = MyReturnType<() => number[]>; // number[]
type C = MyReturnType<string>; // never


const A:A = 'a';