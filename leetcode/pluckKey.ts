// Task: Write a function `pluckKey` that:
// - Takes an object of type T
// - Takes a key of that object
// - Returns the value at that key
// - Ensure the key exists on the object (use generic constraint)


function pluckKey <T, K extends keyof T> (arg: T, key: K): T[K]{
    return arg[key];  
};