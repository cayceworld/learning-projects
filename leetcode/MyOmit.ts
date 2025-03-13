// Task: MyOmit
// Write a type `MyOmit<T, K>` that removes the keys K from the type T

// Requirements:
// - T is an object type
// - K is a subset of T's keys
// - Return a new type without those keys

// Example Usage:
type User = { id: number; name: string; age: number };

type MyOmit <T, K extends keyof T> = { [P in Exclude<keyof T, K>]: T[P]};


type A = MyOmit<User, 'age'>;
// Result: { id: number; name: string }

const A: A ={ id: 21, name: 'sara'}; 

type B = MyOmit<User, 'id' | 'name'>;
// Result: { age: number }
