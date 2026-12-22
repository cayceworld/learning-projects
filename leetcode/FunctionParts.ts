// Task: FunctionParts
// Write a type `FunctionParts<T>` that extracts both the **argument list** and the **return type** from a function type T,
// and returns them as a tuple: [Args, ReturnType]


type FunctionParts<T> = T extends (...args: infer Args) => infer ReturnType 
   ? [Args, ReturnType] 
   : never; 

// Example Usage:
type A = FunctionParts<(x: number, y: string) => boolean>; // [[number, string], boolean]
type B = FunctionParts<() => void>;                        // [[], void]
type C = FunctionParts<string>;                            // never




const A: A = [[21, 'a'], true]