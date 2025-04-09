// Task: IsString<T>
// Write a conditional type IsString<T> that evaluates to true if T is exactly `string`, and false otherwise.

// Your type here:
type IsString<T> = T extends string ? true : false; 

// Test Cases:
type A = IsString<'hello'>;   // expected: true
type B = IsString<number>;    // expected: false
type C = IsString<string>;    // expected: true
type D = IsString<any>;       // expected: false (be strict)


const A: D = true; 
const B: A = false;  

console.log(B)