// Task: mapBooleans
// Write a generic function `mapBooleans` that:
// - Accepts an array of strings
// - Returns an object where each string becomes a key
// - Each key maps to a boolean value `true`
// - Use `Record<T, boolean>` and `T extends string`

// Example usage:
const flags = mapBooleans(["debug", "verbose"]);
console.log(flags); // { debug: true, verbose: true }


function mapBooleans <T extends string> (array: T[]): Record<T, boolean> {
    const result = {} as Record<T, boolean>; 
    array.forEach((element) => result[element] = true); 
    return result; 
}