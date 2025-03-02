// Task: CheckIfBoolean
// Write a type `CheckIfBoolean<T>` that returns `true` if `T` is exactly `boolean`, otherwise `false`

type CheckIfBoolean<T> = [T] extends [boolean] ? true : false; 

// Example Usage:
type A = CheckIfBoolean<boolean>;     // expected: true
type B = CheckIfBoolean<true>;        // expected: false
type C = CheckIfBoolean<string>;      // expected: false
type D = CheckIfBoolean<boolean | number>; // expected: false


const A: A = true; 
const B: A = number; 