// Task: IsNumber
// Write a utility type IsNumber<T> that:

// - Returns `true` if `T` is exactly `number`
// - Returns `false` for all other types
// - Does not distribute over unions

type IsNumber<T> = [T] extends [number] ? true : false;

// Example Usage:
type A = IsNumber<number>;        // expected: true
type B = IsNumber<string>;        // expected: false
type C = IsNumber<number | string>; // expected: false


const A: A = true; 