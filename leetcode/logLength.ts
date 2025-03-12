// Task: Log Length
// Write a generic function `logLength` that:
// - Accepts a value that must have a `.length` property (e.g. string, array)
// - Logs its length and returns the value

// Constraint:
// Use a generic type with a constraint to ensure the value has a length

// Example Usage:
logLength("hello");       // logs: 5
logLength([1, 2, 3]);     // logs: 3
logLength({ length: 10 }); // logs: 10


function logLength <T extends {length: number}>(arg: T): T {
    console.log(arg.length); 
    return arg; 
}

