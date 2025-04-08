// Task: IsPromise
// Write a type `IsPromise<T>` that returns `true` if T is a Promise<any>, otherwise `false`.

// Requirements:
// - Match Promise with any inner type
// - No need to extract the inner type yet


type IsPromise<T> = T extends Promise<any> ? true : false; 

// Example Usage:
type A = IsPromise<Promise<string>>;  // true
type B = IsPromise<Promise<number>>;  // true
type C = IsPromise<string>;           // false
type D = IsPromise<null>;             // false

const A:A = true ;