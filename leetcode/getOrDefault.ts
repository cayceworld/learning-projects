// Task: Get with Default
// Write a function `getOrDefault` that:
// - Takes an object of type T
// - Takes a key of that object (K extends keyof T)
// - Takes a default value of type T[K]
// - Returns obj[key] if it exists and is not undefined
// - Otherwise returns the default

// Example Usage:
const user = { name: "Alice" };
getOrDefault(user, "name", "Unknown") 
getOrDefault({}, "name", "Unknown")  


function getOrDefault <T, K extends keyof T> (obj: T, key: K, def: T[K]):T[K]{
    if( obj[key] !== undefined) return obj[key];
    return def; 
}