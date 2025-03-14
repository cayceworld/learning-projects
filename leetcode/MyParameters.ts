// Task: MyParameters
// Recreate the built-in `Parameters<T>` type
// Extract the full argument list as a tuple


type MyParameters <T> = T extends (...args: infer Args) => any ? Args : never; 

// Example:
type A = MyParameters<(x: number, y: string) => void>; // [number, string]
// type B = MyParameters<() => boolean>;                  // []
// type C = MyParameters<string>;                         // never


const A = [21, 'a'];