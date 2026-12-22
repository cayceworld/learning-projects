// Task: Union Type Check
// Write a type `IsStringUnion<T>` that returns:
// - true if **every** type in the union is a string
// - false otherwise

type IsStringUnion<T> = T extends string ? true : false;

// Example Usages:
type A = IsStringUnion<'hello' | 'world'>; // expected: true
type B = IsStringUnion<'hi' | number>;     // expected: false
type C = IsStringUnion<string>;            // expected: true
type D = IsStringUnion<string | boolean>;  // expected: false

type IsStringUnion<T> = T extends string ? true : false;
type B = IsStringUnion<'hi' | number>;  
const B: B = true; 
