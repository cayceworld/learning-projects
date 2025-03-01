// Task: ExtractReturnIfFunction<T>
// If T is a function, return its return type
// If not, return 'never'



type ExtractReturnIfFunction<T> = T extends (...args: any[]) => any ? ReturnType<T> : never; 

// Example:
type A = ExtractReturnIfFunction<() => number>;  // number
// type B = ExtractReturnIfFunction<string>;        // never
// type C = ExtractReturnIfFunction<Function>;      // any


const A: A = 21; 