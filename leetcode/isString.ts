// Task: IsString
// Write a generic type `IsString<T>` that:
// - Resolves to `true` if T is `string`, otherwise `false`

// Then declare:
// type A = IsString<string>;  // true
// type B = IsString<number>;  // false


type isString<T> = T extends string ? true : false; 


